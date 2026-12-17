import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  deleteObject: vi.fn(),
  doc: vi.fn((...segments: unknown[]) => ({ kind: 'doc', segments })),
  getDownloadURL: vi.fn(),
  ref: vi.fn((_storage: unknown, path: string) => ({ path })),
  runTransaction: vi.fn(),
  serverTimestamp: vi.fn(() => ({ kind: 'server-timestamp' })),
  store: new Map<string, Record<string, unknown>>(),
  uploadBytesResumable: vi.fn(),
  auth: { currentUser: { uid: 'player-123' } as { uid: string } | null },
}));

vi.mock('firebase/firestore', () => ({
  collection: vi.fn(),
  doc: mocks.doc,
  getDocs: vi.fn(),
  orderBy: vi.fn(),
  query: vi.fn(),
  runTransaction: mocks.runTransaction,
  serverTimestamp: mocks.serverTimestamp,
}));

vi.mock('firebase/storage', () => ({
  deleteObject: mocks.deleteObject,
  getDownloadURL: mocks.getDownloadURL,
  ref: mocks.ref,
  uploadBytesResumable: mocks.uploadBytesResumable,
}));

vi.mock('./firebase', () => ({
  auth: mocks.auth,
  db: { kind: 'db' },
  storage: { kind: 'storage' },
}));

import {
  MAX_HIGHLIGHT_BYTES,
  type HighlightClip,
  removeHighlightClip,
  uploadHighlightClip,
  validateHighlightFile,
} from './highlightClips';

type UploadTask = {
  snapshot: { ref: { path: string } };
  on: (
    event: string,
    progress: (snapshot: { bytesTransferred: number; totalBytes: number }) => void,
    error: (error: unknown) => void,
    complete: () => void,
  ) => void;
};

function file(name: string, type: string, size: number): File {
  return { name, type, size } as File;
}

function prepareSuccessfulUpload(progress = { bytesTransferred: 1, totalBytes: 1 }) {
  const task: UploadTask = {
    snapshot: { ref: { path: 'uploaded-ref' } },
    on: vi.fn((_event, onProgress, _onError, onComplete) => {
      onProgress(progress);
      void onComplete();
    }),
  };
  mocks.uploadBytesResumable.mockReturnValue(task);
  mocks.getDownloadURL.mockResolvedValue('https://cdn.example/highlight.mp4');
  mocks.deleteObject.mockResolvedValue(undefined);
  return task;
}

describe('highlight clip validation', () => {
  it.each([
    [file('notes.txt', 'text/plain', 10), 'Choose an MP4, WebM, or MOV video.'],
    [file('empty.mp4', 'video/mp4', 0), 'This video file is empty.'],
    [file('huge.mp4', 'video/mp4', MAX_HIGHLIGHT_BYTES + 1), 'Clips must be 100 MB or smaller.'],
  ])('rejects invalid uploads', (invalidFile, message) => {
    expect(() => validateHighlightFile(invalidFile)).toThrow(message);
    expect(mocks.uploadBytesResumable).not.toHaveBeenCalled();
  });
});

describe('highlight clip persistence', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.store.clear();
    mocks.auth.currentUser = { uid: 'player-123' };
    mocks.runTransaction.mockImplementation(async (_db, callback) => {
      const transaction = {
        get: vi.fn().mockImplementation(async (reference) => {
          const key = reference.segments.at(-1) as string;
          return {
            exists: () => mocks.store.has(key),
            data: () => mocks.store.get(key),
          };
        }),
        set: vi.fn().mockImplementation((reference, data) => {
          mocks.store.set(reference.segments.at(-1) as string, data);
        }),
        delete: vi.fn().mockImplementation((reference) => {
          mocks.store.delete(reference.segments.at(-1) as string);
        }),
      };
      return callback(transaction);
    });
  });

  it('reports progress and stores the successful upload metadata', async () => {
    prepareSuccessfulUpload({ bytesTransferred: 49, totalBytes: 100 });
    const onProgress = vi.fn();
    const video = file('winning shot.mp4', 'video/mp4', 2048);

    const { promise } = uploadHighlightClip(video, onProgress);
    const clip = await promise;

    expect(onProgress).toHaveBeenCalledWith(49);
    expect(clip).toEqual({
      id: expect.any(String),
      name: video.name,
      url: 'https://cdn.example/highlight.mp4',
      storagePath: expect.stringMatching(/^highlightClips\/player-123\/slot-[1-3]\/clip$/),
      size: 2048,
      contentType: 'video/mp4',
      uploadId: expect.any(String),
      status: 'ready',
    });
    expect(mocks.uploadBytesResumable).toHaveBeenCalledWith(
      expect.objectContaining({ path: clip.storagePath }),
      video,
      { contentType: video.type, customMetadata: { uploadId: clip.uploadId } },
    );
    expect(mocks.store.get(clip.id)).toEqual({
      ...clip,
      ownerId: 'player-123',
      createdAt: { kind: 'server-timestamp' },
    });
  });

  it('rejects a new upload when all three server slots are occupied', async () => {
    ['slot-1', 'slot-2', 'slot-3'].forEach((id) => {
      mocks.store.set(id, { status: 'ready' });
    });

    const { promise } = uploadHighlightClip(file('fourth.mp4', 'video/mp4', 20), vi.fn());

    await expect(promise).rejects.toThrow('Remove or replace a clip before adding another.');
    expect(mocks.uploadBytesResumable).not.toHaveBeenCalled();
  });

  it('replaces a clip at the same canonical slot path', async () => {
    prepareSuccessfulUpload();
    const oldClip: HighlightClip = {
      id: 'slot-1',
      name: 'old.mp4',
      url: 'old-url',
      storagePath: 'highlightClips/player-123/slot-1/clip',
      size: 10,
      contentType: 'video/mp4',
      uploadId: 'old-upload',
      status: 'ready',
    };
    mocks.store.set(oldClip.id, { ...oldClip, ownerId: 'player-123' });

    const { promise } = uploadHighlightClip(file('new.mp4', 'video/mp4', 20), vi.fn(), oldClip);
    const newClip = await promise;

    expect(newClip.id).toBe(oldClip.id);
    expect(newClip.storagePath).toBe(oldClip.storagePath);
    expect(mocks.deleteObject).not.toHaveBeenCalled();
  });

  it('does not take over an active reservation', async () => {
    ['slot-1', 'slot-2', 'slot-3'].forEach((id) => {
      mocks.store.set(id, { status: 'uploading', uploadId: `active-${id}` });
    });

    const { promise } = uploadHighlightClip(file('retry.mp4', 'video/mp4', 20), vi.fn());

    await expect(promise).rejects.toThrow('Remove or replace a clip before adding another.');
    expect(mocks.uploadBytesResumable).not.toHaveBeenCalled();
  });

  it('retains its lease when finalizing metadata fails after Storage commits', async () => {
    prepareSuccessfulUpload();
    const writeError = new Error('Firestore unavailable');
    const transactionImplementation = mocks.runTransaction.getMockImplementation()!;
    mocks.runTransaction
      .mockImplementationOnce(transactionImplementation)
      .mockRejectedValueOnce(writeError)
      .mockImplementation(transactionImplementation);

    const { promise } = uploadHighlightClip(file('clip.webm', 'video/webm', 20), vi.fn());

    await expect(promise).rejects.toMatchObject({
      code: 'highlight/finalize-failed',
      cause: writeError,
      message: expect.stringContaining('transfer finished'),
    });
    expect(mocks.store.get('slot-1')).toEqual(
      expect.objectContaining({ status: 'uploading', uploadId: expect.any(String) }),
    );
    expect(mocks.deleteObject).not.toHaveBeenCalled();
  });

  it('removes the Storage object before deleting Firestore metadata', async () => {
    mocks.deleteObject.mockResolvedValue(undefined);
    const clip: HighlightClip = {
      id: 'slot-2',
      name: 'clip.mov',
      url: 'url',
      storagePath: 'highlightClips/player-123/slot-2/clip',
      size: 100,
      contentType: 'video/quicktime',
      uploadId: 'remove-upload',
      status: 'ready',
    };
    mocks.store.set(clip.id, { ...clip, ownerId: 'player-123' });

    await removeHighlightClip(clip);

    expect(mocks.deleteObject).toHaveBeenCalledWith(expect.objectContaining({ path: clip.storagePath }));
    expect(mocks.store.has(clip.id)).toBe(false);
    expect(mocks.deleteObject.mock.invocationCallOrder[0]).toBeLessThan(mocks.runTransaction.mock.invocationCallOrder[0]);
  });
});