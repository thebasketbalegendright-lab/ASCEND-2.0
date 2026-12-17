import { useEffect, useState } from 'react';
import { fetchProfileHandle, subscribeToStreamEmotes } from '@/lib/supabase/network';

const EMOTE_ICONS = {
  lockdown: '🛡️',
  swish: '🏀',
  hype: '🔥',
};

export function LiveStreamOverlay({ nodeHubId }) {
  const [activeEmote, setActiveEmote] = useState(null);
  const [connectionStatus, setConnectionStatus] = useState('connecting');

  useEffect(() => {
    let dismissTimer;
    let active = true;
    const unsubscribe = subscribeToStreamEmotes(
      nodeHubId,
      (emote) => {
        window.clearTimeout(dismissTimer);
        setActiveEmote({ ...emote, handle: 'A fan' });
        void fetchProfileHandle(emote.sender_id).then((handle) => {
          if (active && handle) setActiveEmote((current) => current?.id === emote.id ? { ...current, handle } : current);
        });
        dismissTimer = window.setTimeout(() => setActiveEmote(null), 4_000);
      },
      setConnectionStatus,
    );

    return () => {
      active = false;
      window.clearTimeout(dismissTimer);
      unsubscribe();
    };
  }, [nodeHubId]);

  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      <span className="sr-only" role="status">Stream emotes: {connectionStatus}</span>
      {activeEmote && (
        <div key={activeEmote.id} role="status" aria-live="polite" className="absolute right-4 top-4 animate-bounce rounded-lg border border-cyan-400 bg-slate-900/90 px-4 py-2 text-cyan-300 shadow-lg">
          <span aria-hidden="true">{EMOTE_ICONS[activeEmote.emote_type] ?? '✨'}</span>{' '}
          <span className="font-bold">{activeEmote.handle}</span> dropped {activeEmote.emote_type}
          <span className="ml-2 text-pink-300">-{activeEmote.ap_spent} AP</span>
        </div>
      )}
    </div>
  );
}
