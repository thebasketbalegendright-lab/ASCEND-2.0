import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export interface ActiveViewer {
  key: string;
  handle: string;
  avatarUrl?: string;
  role: 'fan' | 'player' | 'guest';
  joinedAt: string;
}

interface UseStreamPresenceOptions {
  streamId?: string;
  user?: {
    id: string;
    handle: string;
    avatarUrl?: string;
    role?: 'fan' | 'player';
  };
  isHost?: boolean;
}

function getGuestKey() {
  let id = sessionStorage.getItem('uba_guest_viewer_id');
  if (!id) {
    id = crypto.randomUUID();
    sessionStorage.setItem('uba_guest_viewer_id', id);
  }
  return id;
}

export function useStreamPresence({
  streamId,
  user,
  isHost = false,
}: UseStreamPresenceOptions) {
  const [viewers, setViewers] = useState<ActiveViewer[]>([]);

  useEffect(() => {
    if (!streamId) return;

    let presenceKey = user?.id;
    if (!presenceKey) {
      try {
        presenceKey = getGuestKey();
      } catch {
        presenceKey = crypto.randomUUID();
      }
    }
    const channel = supabase.channel(`uba-stream:${streamId}`, {
      config: { presence: { key: presenceKey } },
    });

    channel
      .on('presence', { event: 'sync' }, () => {
        const state = channel.presenceState<Omit<ActiveViewer, 'key'>>();
        const list: ActiveViewer[] = Object.entries(state).flatMap(
          ([key, metas]) => {
            const latest = metas[metas.length - 1];
            if (!latest) return [];
            return [{ key, ...latest }];
          }
        );
        setViewers(list.sort((a, b) => a.joinedAt.localeCompare(b.joinedAt)));
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED' && !isHost) {
          await channel.track({
            handle: user?.handle || `Guest_${presenceKey.slice(0, 4)}`,
            avatarUrl: user?.avatarUrl,
            role: user?.role ?? 'guest',
            joinedAt: new Date().toISOString(),
          });
        }
      });

    return () => {
      channel.untrack();
      supabase.removeChannel(channel);
    };
  }, [streamId, user?.id, user?.handle, user?.avatarUrl, user?.role, isHost]);

  return {
    viewerCount: viewers.length,
    viewers,
  };
}