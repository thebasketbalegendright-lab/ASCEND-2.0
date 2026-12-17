import { useCallback, useEffect, useRef, useState } from 'react';
import {
  type HighlightClip,
  listHighlightClips,
  MAX_HIGHLIGHT_CLIPS,
  removeHighlightClip,
  uploadHighlightClip,
  validateHighlightFile,
} from '../lib/highlightClips';
import { trackEvent } from '../lib/analytics';

type ClipOperation = 'load' | 'upload' | 'remove';

export function getHighlightClipErrorMessage(error: unknown, operation: ClipOperation) {
  if (error instanceof Error && error.message) {
    const code = (error as Error & { code?: string }).code;
    if (code === 'storage/unauthorized' || code === 'permission-denied') {
      return 'Your player account does not have permission to change this reel. Sign in again and retry.';
    }
    if (code === 'storage/retry-limit-exceeded' || code === 'storage/canceled') {
      return 'The video transfer stopped before it finished. Check your connection and try the upload again.';
    }
    if (code === 'unavailable' || code === 'storage/unknown') {
      return 'The highlight service is temporarily unavailable. Your current reel is unchanged; please try again.';
    }
    if (code === 'highlight/finalize-failed') {
      return error.message;
    }
    return error.message;
  }

  if (operation === 'load') return 'Could not load your highlight reel. Refresh the page and try again.';
  if (operation === 'remove') return 'The clip could not be removed. Your reel is unchanged; please try again.';
  return 'The clip could not be uploaded. Your current reel is unchanged; please try again.';
}

export function useHighlightClips(ownerId: string | null) {
  const [highlightClips, setHighlightClips] = useState<HighlightClip[]>([]);
  const [loadedOwnerId, setLoadedOwnerId] = useState<string | null>(null);
  const [clipsLoading, setClipsLoading] = useState(Boolean(ownerId));
  const [clipBusyId, setClipBusyId] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [clipError, setClipError] = useState('');
  const currentOwnerId = useRef(ownerId);
  currentOwnerId.current = ownerId;

  const refreshClips = useCallback(async () => {
    const requestedOwnerId = ownerId;
    if (!requestedOwnerId) return [];
    const clips = await listHighlightClips();
    if (currentOwnerId.current === requestedOwnerId) {
      setHighlightClips(clips);
      setLoadedOwnerId(requestedOwnerId);
    }
    return clips;
  }, [ownerId]);

  useEffect(() => {
    setClipBusyId(null);
    setUploadProgress(null);
    setClipError('');

    if (!ownerId) {
      setHighlightClips([]);
      setLoadedOwnerId(null);
      setClipsLoading(false);
      return;
    }

    let active = true;
    setClipsLoading(true);
    listHighlightClips()
      .then((clips) => {
        if (active && currentOwnerId.current === ownerId) {
          setHighlightClips(clips);
          setLoadedOwnerId(ownerId);
        }
      })
      .catch((error) => {
        if (active) setClipError(getHighlightClipErrorMessage(error, 'load'));
      })
      .finally(() => {
        if (active) setClipsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [ownerId]);

  const handleClipUpload = useCallback(async (file: File, replace?: HighlightClip) => {
    const requestedOwnerId = ownerId;
    setClipError('');
    try {
      validateHighlightFile(file);
      if (!replace && highlightClips.length >= MAX_HIGHLIGHT_CLIPS) {
        throw new Error('Remove or replace a clip before adding another.');
      }
      setClipBusyId(replace?.id || 'new');
      setUploadProgress(0);
      const { promise } = uploadHighlightClip(file, setUploadProgress, replace);
      const savedClip = await promise;
      if (currentOwnerId.current === requestedOwnerId) {
        setHighlightClips((current) => replace
          ? current.map((clip) => clip.id === replace.id ? savedClip : clip)
          : [savedClip, ...current]);
        setLoadedOwnerId(requestedOwnerId);
      }
      trackEvent('highlight_clip_saved', {
        action: replace ? 'replaced' : 'uploaded',
        file_type: file.type,
        size_mb: Math.round((file.size / (1024 * 1024)) * 10) / 10,
      });
      try {
        await refreshClips();
      } catch {
        if (currentOwnerId.current === requestedOwnerId) {
          setClipError('Your clip was saved, but the latest reel could not be reloaded. Refresh the page to sync the display.');
        }
      }
    } catch (error) {
      if (currentOwnerId.current === requestedOwnerId) {
        setClipError(getHighlightClipErrorMessage(error, 'upload'));
      }
    } finally {
      if (currentOwnerId.current === requestedOwnerId) {
        setClipBusyId(null);
        setUploadProgress(null);
      }
    }
  }, [highlightClips.length, ownerId, refreshClips]);

  const handleClipRemove = useCallback(async (clip: HighlightClip) => {
    if (!window.confirm(`Remove “${clip.name}” from your highlight reel?`)) return;
    const requestedOwnerId = ownerId;
    setClipError('');
    setClipBusyId(clip.id);
    try {
      await removeHighlightClip(clip);
      if (currentOwnerId.current === requestedOwnerId) {
        setHighlightClips((current) => current.filter((item) => item.id !== clip.id));
        setLoadedOwnerId(requestedOwnerId);
      }
      trackEvent('highlight_clip_removed', { location: 'player_profile' });
      try {
        await refreshClips();
      } catch {
        if (currentOwnerId.current === requestedOwnerId) {
          setClipError('The clip was removed, but the latest reel could not be reloaded. Refresh the page to sync the display.');
        }
      }
    } catch (error) {
      if (currentOwnerId.current === requestedOwnerId) {
        setClipError(getHighlightClipErrorMessage(error, 'remove'));
      }
    } finally {
      if (currentOwnerId.current === requestedOwnerId) {
        setClipBusyId(null);
      }
    }
  }, [ownerId, refreshClips]);

  return {
    highlightClips: loadedOwnerId === ownerId ? highlightClips : [],
    clipsLoading,
    clipBusyId,
    uploadProgress,
    clipError,
    handleClipUpload,
    handleClipRemove,
  };
}