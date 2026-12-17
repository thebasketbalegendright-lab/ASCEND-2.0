// @vitest-environment jsdom
import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { HighlightClip } from '../lib/highlightClips';

const mocks = vi.hoisted(() => ({
  listHighlightClips: vi.fn(),
  removeHighlightClip: vi.fn(),
  uploadHighlightClip: vi.fn(),
  validateHighlightFile: vi.fn(),
  trackEvent: vi.fn(),
}));

vi.mock('../lib/highlightClips', () => ({
  MAX_HIGHLIGHT_CLIPS: 3,
  listHighlightClips: mocks.listHighlightClips,
  removeHighlightClip: mocks.removeHighlightClip,
  uploadHighlightClip: mocks.uploadHighlightClip,
  validateHighlightFile: mocks.validateHighlightFile,
}));
vi.mock('../lib/analytics', () => ({ trackEvent: mocks.trackEvent }));

import { useHighlightClips } from './useHighlightClips';

const oldClip: HighlightClip = {
  id: 'slot-1',
  name: 'old.mp4',
  url: 'old-url',
  storagePath: 'highlightClips/player/slot-1/clip',
  size: 10,
  contentType: 'video/mp4',
  uploadId: 'old-upload',
  status: 'ready',
};
const newClip: HighlightClip = { ...oldClip, name: 'new.mp4', url: 'new-url', uploadId: 'new-upload' };
const video = new File(['video'], 'new.mp4', { type: 'video/mp4' });

describe('useHighlightClips', () => {
  beforeEach(() => {
    Object.values(mocks).forEach((mock) => mock.mockReset());
    mocks.listHighlightClips.mockResolvedValue([oldClip]);
    mocks.validateHighlightFile.mockReturnValue(undefined);
    vi.spyOn(window, 'confirm').mockReturnValue(true);
  });

  it('shows invalid file feedback without disabling controls or changing the reel', async () => {
    mocks.validateHighlightFile.mockImplementation(() => {
      throw new Error('Choose an MP4, WebM, or MOV video.');
    });
    const { result } = renderHook(() => useHighlightClips('player-a'));
    await waitFor(() => expect(result.current.clipsLoading).toBe(false));

    await act(() => result.current.handleClipUpload(video));

    expect(result.current.clipError).toBe('Choose an MP4, WebM, or MOV video.');
    expect(result.current.clipBusyId).toBeNull();
    expect(result.current.uploadProgress).toBeNull();
    expect(result.current.highlightClips).toEqual([oldClip]);
  });

  it('reports transfer progress, then restores controls and preserves the existing clip after failure', async () => {
    let rejectUpload!: (error: Error & { code?: string }) => void;
    mocks.uploadHighlightClip.mockImplementation((_file, onProgress) => ({
      promise: new Promise((_resolve, reject) => {
        rejectUpload = reject;
        onProgress(42);
      }),
    }));
    const { result } = renderHook(() => useHighlightClips('player-a'));
    await waitFor(() => expect(result.current.clipsLoading).toBe(false));

    let uploadPromise!: Promise<void>;
    act(() => {
      uploadPromise = result.current.handleClipUpload(video, oldClip);
    });
    await waitFor(() => expect(result.current.uploadProgress).toBe(42));
    expect(result.current.clipBusyId).toBe(oldClip.id);

    await act(async () => {
      const error = Object.assign(new Error('transfer failed'), { code: 'storage/retry-limit-exceeded' });
      rejectUpload(error);
      await uploadPromise;
    });

    expect(result.current.clipError).toContain('transfer stopped');
    expect(result.current.highlightClips).toEqual([oldClip]);
    expect(result.current.clipBusyId).toBeNull();
    expect(result.current.uploadProgress).toBeNull();
  });

  it('preserves the displayed clip and gives recovery guidance when metadata finalization fails', async () => {
    mocks.uploadHighlightClip.mockImplementation(() => ({
      promise: Promise.reject(Object.assign(
        new Error('The video transfer finished, but your reel could not confirm the saved clip. Refresh your highlights to recover it.'),
        { code: 'highlight/finalize-failed' },
      )),
    }));
    const { result } = renderHook(() => useHighlightClips('player-a'));
    await waitFor(() => expect(result.current.clipsLoading).toBe(false));

    await act(() => result.current.handleClipUpload(video, oldClip));

    expect(result.current.clipError).toContain('transfer finished');
    expect(result.current.clipError).toContain('Refresh');
    expect(result.current.highlightClips).toEqual([oldClip]);
    expect(result.current.clipBusyId).toBeNull();
  });

  it('refreshes the displayed reel after replacement and removal', async () => {
    mocks.uploadHighlightClip.mockReturnValue({ promise: Promise.resolve(newClip) });
    mocks.listHighlightClips
      .mockResolvedValueOnce([oldClip])
      .mockResolvedValueOnce([newClip])
      .mockResolvedValueOnce([]);
    mocks.removeHighlightClip.mockResolvedValue(undefined);
    const { result } = renderHook(() => useHighlightClips('player-a'));
    await waitFor(() => expect(result.current.clipsLoading).toBe(false));

    await act(() => result.current.handleClipUpload(video, oldClip));
    expect(result.current.highlightClips).toEqual([newClip]);

    await act(() => result.current.handleClipRemove(newClip));
    expect(result.current.highlightClips).toEqual([]);
    expect(mocks.listHighlightClips).toHaveBeenCalledTimes(3);
  });

  it('hides the previous player reel immediately when the signed-in ascender changes', async () => {
    let resolvePlayerB!: (clips: HighlightClip[]) => void;
    mocks.listHighlightClips
      .mockResolvedValueOnce([oldClip])
      .mockImplementationOnce(() => new Promise((resolve) => {
        resolvePlayerB = resolve;
      }));
    const playerBClip = { ...newClip, id: 'slot-2', name: 'player-b.mp4' };
    const { result, rerender } = renderHook(
      ({ ownerId }) => useHighlightClips(ownerId),
      { initialProps: { ownerId: 'player-a' as string | null } },
    );
    await waitFor(() => expect(result.current.highlightClips).toEqual([oldClip]));

    rerender({ ownerId: 'player-b' });

    expect(result.current.highlightClips).toEqual([]);
    expect(result.current.clipBusyId).toBeNull();
    await act(async () => {
      resolvePlayerB([playerBClip]);
    });
    expect(result.current.highlightClips).toEqual([playerBClip]);
  });

  it('keeps the successful replacement visible when the follow-up refresh fails', async () => {
    mocks.uploadHighlightClip.mockReturnValue({ promise: Promise.resolve(newClip) });
    mocks.listHighlightClips
      .mockResolvedValueOnce([oldClip])
      .mockRejectedValueOnce(new Error('reload failed'));
    const { result } = renderHook(() => useHighlightClips('player-a'));
    await waitFor(() => expect(result.current.clipsLoading).toBe(false));

    await act(() => result.current.handleClipUpload(video, oldClip));

    expect(result.current.highlightClips).toEqual([newClip]);
    expect(result.current.clipError).toContain('clip was saved');
    expect(result.current.clipError).toContain('Refresh the page');
  });

  it('keeps a successful removal reflected when the follow-up refresh fails', async () => {
    mocks.removeHighlightClip.mockResolvedValue(undefined);
    mocks.listHighlightClips
      .mockResolvedValueOnce([oldClip])
      .mockRejectedValueOnce(new Error('reload failed'));
    const { result } = renderHook(() => useHighlightClips('player-a'));
    await waitFor(() => expect(result.current.clipsLoading).toBe(false));

    await act(() => result.current.handleClipRemove(oldClip));

    expect(result.current.highlightClips).toEqual([]);
    expect(result.current.clipError).toContain('clip was removed');
    expect(result.current.clipError).toContain('Refresh the page');
  });
});