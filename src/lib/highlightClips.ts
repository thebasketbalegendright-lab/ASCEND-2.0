import {
  collection,
  doc,
  getDocs,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
} from 'firebase/firestore';
import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytesResumable,
} from 'firebase/storage';
import { auth, db, storage } from './firebase';

export const MAX_HIGHLIGHT_CLIPS = 3;
export const MAX_HIGHLIGHT_BYTES = 100 * 1024 * 1024;
export const SUPPORTED_HIGHLIGHT_TYPES = ['video/mp4', 'video/webm', 'video/quicktime'];
const HIGHLIGHT_SLOT_IDS = ['slot-1', 'slot-2', 'slot-3'] as const;

export type HighlightClip = {
  id: string;
  name: string;
  url: string;
  storagePath: string;
  size: number;
  contentType: string;
  uploadId: string;
  status: 'ready';
  createdAt?: { toMillis?: () => number } | null;
};

type PendingHighlightClip = Omit<HighlightClip, 'url' | 'status'> & {
  status: 'uploading';
  previous?: HighlightClip;
};

function requireOwnerUid() {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Sign in with your player account to manage highlight clips.');
  return uid;
}

export function validateHighlightFile(file: File) {
  if (!SUPPORTED_HIGHLIGHT_TYPES.includes(file.type)) {
    throw new Error('Choose an MP4, WebM, or MOV video.');
  }
  if (file.size > MAX_HIGHLIGHT_BYTES) {
    throw new Error('Clips must be 100 MB or smaller.');
  }
  if (file.size === 0) throw new Error('This video file is empty.');
}

export async function listHighlightClips(): Promise<HighlightClip[]> {
  const uid = requireOwnerUid();
  const snapshot = await getDocs(query(collection(db, 'users', uid, 'highlightClips'), orderBy('createdAt', 'desc')));
  const clips = await Promise.all(snapshot.docs.map(async (item) => {
    const data = { id: item.id, ...item.data() } as HighlightClip | PendingHighlightClip;
    if (data.status === 'uploading') {
      return recoverPendingClip(uid, data);
    }
    return data;
  }));
  return clips.filter((clip): clip is HighlightClip => clip !== null);
}

export function uploadHighlightClip(
  file: File,
  onProgress: (percent: number) => void,
  replace?: HighlightClip,
) {
  validateHighlightFile(file);
  const uid = requireOwnerUid();
  const uploadId = crypto.randomUUID();

  const promise = new Promise<HighlightClip>((resolve, reject) => {
    void (async () => {
      let clipId = replace?.id;
      let reservationCreated = false;

      try {
        clipId = await runTransaction(db, async (transaction) => {
          if (!clipId) {
            for (const slotId of HIGHLIGHT_SLOT_IDS) {
              const slotRef = doc(db, 'users', uid, 'highlightClips', slotId);
              const slot = await transaction.get(slotRef);
              if (!slot.exists()) {
                const storagePath = `highlightClips/${uid}/${slotId}/clip`;
                transaction.set(slotRef, {
                  id: slotId,
                  ownerId: uid,
                  status: 'uploading',
                  uploadId,
                  name: file.name,
                  storagePath,
                  size: file.size,
                  contentType: file.type,
                  ...(replace ? { previous: replace } : {}),
                  createdAt: serverTimestamp(),
                });
                return slotId;
              }
            }
            throw new Error('Remove or replace a clip before adding another.');
          }

          const slotRef = doc(db, 'users', uid, 'highlightClips', clipId);
          const slot = await transaction.get(slotRef);
          if (!slot.exists() || slot.data().status !== 'ready' || slot.data().uploadId !== replace?.uploadId) {
            throw new Error('This clip changed in another tab. Refresh your highlights and try again.');
          }
          transaction.set(slotRef, {
            id: clipId,
            ownerId: uid,
            status: 'uploading',
            uploadId,
            name: file.name,
            storagePath: `highlightClips/${uid}/${clipId}/clip`,
            size: file.size,
            contentType: file.type,
            ...(replace ? { previous: replace } : {}),
            createdAt: serverTimestamp(),
          });
          return clipId;
        });
        reservationCreated = true;

        if (!HIGHLIGHT_SLOT_IDS.includes(clipId as (typeof HIGHLIGHT_SLOT_IDS)[number])) {
          throw new Error('This clip must be re-uploaded before it can be replaced.');
        }

        const storagePath = `highlightClips/${uid}/${clipId}/clip`;
        const storageRef = ref(storage, storagePath);
        const task = uploadBytesResumable(storageRef, file, {
          contentType: file.type,
          customMetadata: { uploadId },
        });

        task.on(
          'state_changed',
          (snapshot) => onProgress(Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100)),
          async (error) => {
            if (reservationCreated) {
              await releaseReservation(uid, clipId!, uploadId, replace);
            }
            reject(error);
          },
          async () => {
            try {
              const clip = await finalizePendingClip(uid, {
                id: clipId!,
                name: file.name,
                storagePath,
                size: file.size,
                contentType: file.type,
                uploadId,
                status: 'uploading',
              });
              resolve(clip);
            } catch (error) {
              reject(Object.assign(
                new Error('The video transfer finished, but your reel could not confirm the saved clip. Refresh your highlights to recover it.'),
                { code: 'highlight/finalize-failed', cause: error },
              ));
            }
          },
        );
      } catch (error) {
        if (reservationCreated && clipId) {
          await releaseReservation(uid, clipId, uploadId, replace);
        }
        reject(error);
      }
    })();
  });

  return { promise };
}

async function finalizePendingClip(uid: string, pending: PendingHighlightClip): Promise<HighlightClip> {
  const url = await getDownloadURL(ref(storage, pending.storagePath));
  const clip: HighlightClip = {
    id: pending.id,
    name: pending.name,
    url,
    storagePath: pending.storagePath,
    size: pending.size,
    contentType: pending.contentType,
    uploadId: pending.uploadId,
    status: 'ready',
    createdAt: pending.createdAt,
  };
  await runTransaction(db, async (transaction) => {
    const slotRef = doc(db, 'users', uid, 'highlightClips', pending.id);
    const slot = await transaction.get(slotRef);
    if (!slot.exists() || slot.data().status !== 'uploading' || slot.data().uploadId !== pending.uploadId) {
      throw new Error('This upload was superseded by another tab.');
    }
    transaction.set(slotRef, {
      ...clip,
      ownerId: uid,
      createdAt: serverTimestamp(),
    });
  });
  return clip;
}

async function recoverPendingClip(
  uid: string,
  pending: PendingHighlightClip,
): Promise<HighlightClip | null> {
  try {
    return await finalizePendingClip(uid, pending);
  } catch (error) {
    const code = (error as { code?: string }).code;
    const createdAt = pending.createdAt?.toMillis?.();
    if (
      code === 'storage/object-not-found'
      && typeof createdAt === 'number'
      && Date.now() - createdAt >= 60 * 60 * 1000
    ) {
      await releaseReservation(uid, pending.id, pending.uploadId, pending.previous);
    }
    return null;
  }
}

async function releaseReservation(
  uid: string,
  clipId: string,
  uploadId: string,
  previous?: HighlightClip,
) {
  await runTransaction(db, async (transaction) => {
    const slotRef = doc(db, 'users', uid, 'highlightClips', clipId);
    const slot = await transaction.get(slotRef);
    if (slot.exists() && slot.data().status === 'uploading' && slot.data().uploadId === uploadId) {
      if (previous) {
        transaction.set(slotRef, {
          ...previous,
          ownerId: uid,
          createdAt: previous.createdAt ?? serverTimestamp(),
        });
      } else {
        transaction.delete(slotRef);
      }
    }
  }).catch(() => undefined);
}

export async function removeHighlightClip(clip: HighlightClip) {
  const uid = requireOwnerUid();
  await deleteObject(ref(storage, clip.storagePath)).catch((error: { code?: string }) => {
    if (error.code !== 'storage/object-not-found') throw error;
  });
  await runTransaction(db, async (transaction) => {
    const slotRef = doc(db, 'users', uid, 'highlightClips', clip.id);
    const slot = await transaction.get(slotRef);
    if (!slot.exists()) return;
    if (slot.data().status !== 'ready' || slot.data().uploadId !== clip.uploadId) {
      throw new Error('This clip changed in another tab. Refresh your highlights and try again.');
    }
    transaction.delete(slotRef);
  });
}