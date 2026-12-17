import { useMemo } from 'react';
import { useAuth } from '@/contexts/AuthContext';

const RANK_TIERS = [
  { name: 'Unranked', minAp: 0, minMerit: 0 },
  { name: 'Bronze', minAp: 250, minMerit: 100 },
  { name: 'Silver', minAp: 1_000, minMerit: 350 },
  { name: 'Gold', minAp: 3_000, minMerit: 750 },
  { name: 'Platinum', minAp: 7_500, minMerit: 1_500 },
  { name: 'Legend', minAp: 15_000, minMerit: 3_000 },
] as const;

const RANK_ACCENTS: Record<string, string> = {
  Unranked: 'from-slate-400 to-slate-300',
  Bronze: 'from-amber-700 to-amber-400',
  Silver: 'from-slate-300 to-cyan-200',
  Gold: 'from-yellow-400 to-amber-300',
  Platinum: 'from-cyan-300 to-blue-500',
  Legend: 'from-cyan-300 via-blue-400 to-indigo-400',
};

function clampProgress(progress: number, target: number) {
  if (target <= 0) return 0;
  return Math.min(100, Math.max(0, Math.round((progress / target) * 100)));
}

type AscendRankCardProps = {
  ascendPoints: number;
  meritScore: number;
};

export default function AscendRankCard({ ascendPoints, meritScore }: AscendRankCardProps) {
  const { user } = useAuth();
  const rankTier = useMemo(() => [...RANK_TIERS].reverse().find(
    (tier) => ascendPoints >= tier.minAp && meritScore >= tier.minMerit,
  )?.name ?? 'Unranked', [ascendPoints, meritScore]);
  const currentTierIndex = Math.max(0, RANK_TIERS.findIndex((tier) => tier.name === rankTier));
  const currentTier = RANK_TIERS[currentTierIndex];
  const nextTier = RANK_TIERS[currentTierIndex + 1];
  const apProgress = nextTier
    ? clampProgress(ascendPoints - currentTier.minAp, nextTier.minAp - currentTier.minAp)
    : 100;
  const meritProgress = nextTier
    ? clampProgress(meritScore - currentTier.minMerit, nextTier.minMerit - currentTier.minMerit)
    : 100;

  return (
    <section className="rounded-2xl border border-cyan-500/30 bg-[#080d17] p-4 text-white shadow-[0_0_30px_rgba(6,182,212,0.12)] sm:p-6">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-cyan-400">Unranked → Legend Progression</p>
          <div className="mt-1 flex items-center gap-2">
            <p className="text-sm font-bold text-white">
              @{(user?.username || user?.fullName || 'PLAYER').replace(/^@/, '')}
            </p>
          </div>
          <h2 className={`mt-1 bg-gradient-to-r ${RANK_ACCENTS[rankTier] || RANK_ACCENTS.Unranked} bg-clip-text text-3xl font-black uppercase text-transparent`}>
            {rankTier}
          </h2>
        </div>
        <div className="flex gap-2 sm:gap-3">
          <div className="rounded-xl border border-cyan-500/20 bg-slate-900/80 px-3 py-2">
            <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-400">Ascend Points</span>
            <span className="text-base font-black text-cyan-300">{ascendPoints.toLocaleString()} AP</span>
          </div>
          <div className="rounded-xl border border-blue-500/20 bg-slate-900/80 px-3 py-2">
            <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-400">Merit Score</span>
            <span className="text-base font-black text-blue-300">{meritScore.toLocaleString()}</span>
          </div>
        </div>
      </header>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {([
          { label: `AP to ${nextTier?.name || 'Legend'}`, value: ascendPoints, target: nextTier?.minAp ?? currentTier.minAp, progress: apProgress, color: 'from-cyan-400 to-blue-500', text: 'text-cyan-300' },
          { label: `Merit to ${nextTier?.name || 'Legend'}`, value: meritScore, target: nextTier?.minMerit ?? currentTier.minMerit, progress: meritProgress, color: 'from-blue-500 to-indigo-400', text: 'text-blue-300' },
        ]).map((bar) => (
          <div key={bar.label}>
            <div className="mb-1 flex justify-between gap-2 text-[10px] text-slate-300">
              <span>{bar.label}</span>
              <span className={bar.text}>{bar.value.toLocaleString()} / {bar.target.toLocaleString()}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-800">
              <div className={`h-full bg-gradient-to-r ${bar.color} transition-all`} style={{ width: `${bar.progress}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5" aria-label="Rank tier thresholds">
        {RANK_TIERS.map((tier) => (
          <span key={tier.name} className={`rounded-full border px-2.5 py-1 text-[8px] font-black uppercase tracking-wider ${tier.name === rankTier ? 'border-cyan-300/60 bg-cyan-400/10 text-cyan-200' : 'border-slate-800 text-slate-600'}`}>
            {tier.name} · {tier.minAp.toLocaleString()} AP / {tier.minMerit.toLocaleString()} Merit
          </span>
        ))}
      </div>
    </section>
  );
}
