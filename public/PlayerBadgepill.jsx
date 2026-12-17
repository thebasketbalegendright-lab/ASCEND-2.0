import React from 'react';
import { ShieldAlert, Flame, Lock, ShieldCheck } from 'lucide-react';

export default function PlayerBadgePill({ badgeId, tier = 'Gold' }) {
  const badgeMap = {
    lockdown: {
      label: 'Lockdown',
      icon: <ShieldAlert className="w-3.5 h-3.5 text-cyan-400" />,
      style: 'bg-cyan-950/80 text-cyan-300 border-cyan-500/40 shadow-cyan-950/50',
    },
    on_fire: {
      label: 'On Fire',
      icon: <Flame className="w-3.5 h-3.5 text-orange-400 animate-pulse" />,
      style: 'bg-orange-950/80 text-orange-300 border-orange-500/40 shadow-orange-950/50',
    },
    strong_handle: {
      label: 'Strong Handle',
      icon: <Lock className="w-3.5 h-3.5 text-emerald-400" />,
      style: 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40 shadow-emerald-950/50',
    },
  };

  const badge = badgeMap[badgeId] || {
    label: badgeId,
    icon: <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />,
    style: 'bg-slate-900 text-slate-300 border-slate-700',
  };

  return (
    <div
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] font-mono tracking-wider font-semibold backdrop-blur-md shadow-md ${badge.style}`}
    >
      {badge.icon}
      <span>{badge.label.toUpperCase()}</span>
      <span className="text-[9px] opacity-60 ml-0.5">[{tier}]</span>
    </div>
  );
}