import React, { useState, useEffect } from 'react';
import { Flame, Ghost, Skull, Zap, MessageSquare } from 'lucide-react';

export default function EmoteOverlay({ activePlayerId, onEmoteTrigger }) {
  const [activeEmotes, setActiveEmotes] = useState([]);

  // Available Emotes including the upcoming Oct 31st Halloween drops
  const emoteOptions = [
    { id: 'ghost', name: 'Phantom Ghost', icon: <Ghost className="w-6 h-6 text-cyan-400" />, cost: '10 Hype' },
    { id: 'pumpkin', name: 'Spooky Board', icon: <Skull className="w-6 h-6 text-orange-400" />, cost: '15 Hype' },
    { id: 'flame', name: '3-Point Fire', icon: <Flame className="w-6 h-6 text-red-500" />, cost: '10 Hype' },
    { id: 'hype', name: 'Command Zap', icon: <Zap className="w-6 h-6 text-emerald-400" />, cost: '5 Hype' },
  ];

  const handleSendEmote = (emote) => {
    // Trigger callback to send hype data to Supabase/Stream Feed
    onEmoteTrigger({
      playerId: activePlayerId,
      emoteId: emote.id,
      timestamp: new Date().toISOString(),
    });

    // Temporary local visual pop effect
    setActiveEmotes((prev) => [...prev, { ...emote, uniqueId: Math.random() }]);
    setTimeout(() => {
      setActiveEmotes((prev) => prev.slice(1));
    }, 3000);
  };

  return (
    <div className="relative w-full max-w-md p-4 rounded-xl bg-slate-950/60 backdrop-blur-md border border-cyan-500/30 text-white shadow-2xl">
      <div className="flex items-center justify-between mb-3 border-b border-cyan-500/20 pb-2">
        <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 flex items-center gap-1">
          <MessageSquare className="w-4 h-4" /> Live Stream Hype Deck
        </span>
        <span className="text-[10px] bg-orange-500/20 text-orange-300 px-2 py-0.5 rounded border border-orange-500/30 font-mono">
          Oct 31 Emotes Active 🎃
        </span>
      </div>

      {/* Emote Trigger Buttons */}
      <div className="grid grid-cols-2 gap-2">
        {emoteOptions.map((emote) => (
          <button
            key={emote.id}
            onClick={() => handleSendEmote(emote)}
            className="flex items-center gap-3 p-3 rounded-lg bg-slate-900/80 hover:bg-cyan-950/40 border border-slate-800 hover:border-cyan-500/50 transition-all group cursor-pointer"
          >
            <div className="p-2 rounded bg-slate-800/80 group-hover:scale-110 transition-transform">
              {emote.icon}
            </div>
            <div className="text-left">
              <div className="text-xs font-semibold text-slate-200">{emote.name}</div>
              <div className="text-[10px] font-mono text-slate-400">{emote.cost}</div>
            </div>
          </button>
        ))}
      </div>

      {/* Floating Animation Feed for Sent Emotes */}
      <div className="absolute right-4 bottom-20 pointer-events-none flex flex-col gap-2 items-end">
        {activeEmotes.map((item) => (
          <div
            key={item.uniqueId}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-400/50 text-cyan-300 text-xs animate-bounce shadow-lg shadow-cyan-950/50"
          >
            {item.icon}
            <span className="font-mono">+{item.name} Dropped!</span>
          </div>
        ))}
      </div>
    </div>
  );
}