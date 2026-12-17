import React from 'react';

const RANK_TIERS = [
  { name: 'Unranked', minAp: 0, minMerit: 0, accent: 'from-slate-500 to-slate-400' },
  { name: 'Bronze', minAp: 250, minMerit: 100, accent: 'from-amber-700 to-amber-500' },
  { name: 'Silver', minAp: 1000, minMerit: 350, accent: 'from-slate-300 to-cyan-200' },
  { name: 'Gold', minAp: 3000, minMerit: 750, accent: 'from-yellow-400 to-amber-300' },
  { name: 'Platinum', minAp: 7500, minMerit: 1500, accent: 'from-cyan-400 to-blue-500' },
  { name: 'Legend', minAp: 15000, minMerit: 3000, accent: 'from-cyan-300 via-blue-500 to-indigo-500' },
];

export default function AscendRankCard({ profile, objectives = [] }) {
  const { ascend_points = 0, merit_score = 0, rank_tier = 'Unranked' } = profile || {};

  const currentIdx = Math.max(0, RANK_TIERS.findIndex((t) => t.name === rank_tier));
  const currentTier = RANK_TIERS[currentIdx];
  const nextTier = RANK_TIERS[currentIdx + 1] || null;

  const apProgress = nextTier
    ? Math.min(100, Math.round(((ascend_points - currentTier.minAp) / (nextTier.minAp - currentTier.minAp)) * 100))
    : 100;

  const meritProgress = nextTier
    ? Math.min(100, Math.round(((merit_score - currentTier.minMerit) / (nextTier.minMerit - currentTier.minMerit)) * 100))
    : 100;

  return (
    <div className="rounded-2xl border border-cyan-500/30 bg-[#080d17] p-6 text-white shadow-[0_0_30px_rgba(6,182,212,0.12)]">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
            Unranked → Legend Progression
          </p>
          <h2 className={`mt-1 bg-gradient-to-r ${currentTier.accent} bg-clip-text text-3xl font-extrabold text-transparent`}>
            {rank_tier.toUpperCase()}
          </h2>
        </div>

        <div className="flex gap-3 text-right">
          <div className="rounded-xl border border-cyan-500/20 bg-slate-900/80 px-3.5 py-2">
            <span className="block text-[11px] uppercase tracking-wider text-slate-400">Ascend Points</span>
            <span className="text-lg font-bold text-cyan-300">{ascend_points.toLocaleString()} AP</span>
          </div>
          <div className="rounded-xl border border-blue-500/20 bg-slate-900/80 px-3.5 py-2">
            <span className="block text-[11px] uppercase tracking-wider text-slate-400">Merit Score</span>
            <span className="text-lg font-bold text-blue-400">{merit_score.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Dual Gate Progress Bars */}
      {nextTier ? (
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div>
            <div className="mb-1 flex justify-between text-xs text-slate-300">
              <span>AP to {nextTier.name}</span>
              <span className="text-cyan-400">{ascend_points.toLocaleString()} / {nextTier.minAp.toLocaleString()}</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
              <div className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all" style={{ width: `${apProgress}%` }} />
            </div>
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs text-slate-300">
              <span>Merit Gate for {nextTier.name}</span>
              <span className="text-blue-400">{merit_score.toLocaleString()} / {nextTier.minMerit.toLocaleString()}</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
              <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-400 transition-all" style={{ width: `${meritProgress}%` }} />
            </div>
          </div>
        </div>
      ) : (
        <p className="mt-4 text-xs font-medium text-cyan-300">
          Max tier unlocked — holding Legend status on the Ascend Leaderboard.
        </p>
      )}

      {/* Active Objectives List */}
      <div className="mt-6 space-y-2.5">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Active Tier Objectives
        </h3>
        {objectives.map((obj) => {
          const pct = Math.min(100, Math.round((obj.current_progress / obj.target_count) * 100));
          return (
            <div
              key={obj.id}
              className="flex items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-900/60 p-3.5"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="truncate text-sm font-semibold text-white">{obj.title}</span>
                  {obj.completed && (
                    <span className="rounded-full bg-cyan-500/20 px-2 py-0.5 text-[10px] font-bold text-cyan-300">
                      DONE
                    </span>
                  )}
                </div>
                <p className="mt-0.5 truncate text-xs text-slate-400">{obj.description}</p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full bg-cyan-400 transition-all" style={{ width: `${pct}%` }} />
                </div>
              </div>

              <div className="shrink-0 text-right text-xs">
                <span className="block font-bold text-cyan-300">+{obj.ap_reward} AP</span>
                <span className="block text-blue-400">+{obj.merit_reward} Merit</span>
                <span className="mt-0.5 block text-[11px] text-slate-500">
                  {obj.current_progress}/{obj.target_count}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}