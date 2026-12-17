import { useState } from 'react';
import { Box } from 'lucide-react';
import { UBAChallengeHub } from './UBAChallengeHub';
import AscendActiveObjectives from './AscendActiveObjectives';
import type { MeritRewardClaim } from '@/lib/protectedFunctions';

type TrainingModule = {
  name: string;
  ap: number;
};

export type PlayerArchetype =
  | '2-Way Perimeter Lockdown'
  | '3-Level Shot Creator'
  | 'Floor General / Playmaker'
  | 'Slashing Point-Forward'
  | 'Stretch Rim Protector';

type MeritChallenge = {
  id: string;
  title: string;
  description: string;
  reward: number;
  cadence: string;
};

const MERIT_CHALLENGES: MeritChallenge[] = [
  {
    id: 'merit_objective_sportsmanship_endorsements',
    title: 'Sportsmanship & Endorsements',
    description: 'Build a positive verified track record and earn teammate endorsements.',
    reward: 5,
    cadence: 'ONGOING',
  },
  {
    id: 'merit_objective_community_court_check_in',
    title: 'Community Court Check-In',
    description: 'Check in at an official community court session.',
    reward: 5,
    cadence: 'DAILY',
  },
  {
    id: 'merit_objective_verified_game_completion',
    title: 'Verified Game Completion',
    description: 'Complete a game with peer-verified stats.',
    reward: 10,
    cadence: 'PER GAME',
  },
];

type AscendChallengesProps = {
  ascendPoints: number;
  meritScore: number;
  meritRating: string;
  archetypes: readonly PlayerArchetype[];
  playerArchetype: PlayerArchetype;
  trainingModules: TrainingModule[];
  completedModules: number;
  claimedMeritRewards: string[];
  onArchetypeChange: (archetype: PlayerArchetype) => void;
  onCompleteTrainingModule: (moduleName: string, ap: number) => void;
  onClaimObjectiveReward: (points: number) => void;
  onClaimMeritReward: (rewardId: string, optimisticPoints: number, currentMeritScore: number) => Promise<MeritRewardClaim>;
};

export default function AscendChallenges({
  ascendPoints,
  meritScore,
  meritRating,
  archetypes,
  playerArchetype,
  trainingModules,
  completedModules,
  claimedMeritRewards,
  onArchetypeChange,
  onCompleteTrainingModule,
  onClaimObjectiveReward,
  onClaimMeritReward,
}: AscendChallengesProps) {
  const [activeChallengeTab, setActiveChallengeTab] = useState<'ap' | 'merit'>('ap');
  const [claimingMeritRewardId, setClaimingMeritRewardId] = useState<string | null>(null);
  const [meritClaimError, setMeritClaimError] = useState('');
  const [meritClaimNotice, setMeritClaimNotice] = useState('');

  const claimMeritReward = async (rewardId: string, points: number) => {
    if (claimedMeritRewards.includes(rewardId) || claimingMeritRewardId) return;
    setClaimingMeritRewardId(rewardId);
    setMeritClaimError('');
    setMeritClaimNotice('');
    try {
      const result = await onClaimMeritReward(rewardId, points, meritScore);
      if (result.leaderboardSyncPending) {
        setMeritClaimNotice('Merit claimed. Leaderboard sync is pending.');
      }
    } catch (error) {
      console.error('Unable to claim Merit reward:', error);
      setMeritClaimError(error instanceof Error ? error.message : 'Unable to claim Merit. Please try again.');
    } finally {
      setClaimingMeritRewardId(null);
    }
  };

  const trainingRewardId = (name: string) =>
    `merit_training_${name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '')}`;

  const renderMeritClaimButton = (rewardId: string, points: number) => {
    const claimed = claimedMeritRewards.includes(rewardId);
    const claiming = claimingMeritRewardId === rewardId;
    return (
      <button
        type="button"
        disabled={claimed || claimingMeritRewardId !== null}
        onClick={() => void claimMeritReward(rewardId, points)}
        className={`mt-4 w-full rounded-xl py-2.5 text-xs font-black uppercase tracking-wider transition ${
          claimed
            ? 'cursor-not-allowed border border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
            : 'bg-gradient-to-r from-cyan-300 to-teal-300 text-[#080d17] hover:brightness-110 disabled:cursor-wait disabled:opacity-60'
        }`}
      >
        {claimed ? 'CLAIMED' : claiming ? 'CLAIMING...' : `CLAIM (+${points} MERIT)`}
      </button>
    );
  };

  return (
    <div className="animate-fade-in space-y-5">
      <div className="flex items-center gap-3">
        <Box className="h-7 w-7 text-cyan-300" />
        <h2 className="text-3xl font-black text-cyan-300" style={{ fontFamily: "'Orbitron', sans-serif" }}>
          ASCEND CHALLENGES
        </h2>
      </div>

      <div role="tablist" aria-label="Ascend challenge category" className="grid grid-cols-2 gap-2 rounded-2xl border border-cyan-500/20 bg-[#080d17] p-2">
        <button
          id="ascend-ap-tab"
          type="button"
          role="tab"
          aria-selected={activeChallengeTab === 'ap'}
          aria-controls="ascend-ap-panel"
          onClick={() => setActiveChallengeTab('ap')}
          className={`rounded-xl px-4 py-3 text-xs font-black uppercase tracking-widest transition ${
            activeChallengeTab === 'ap'
              ? 'bg-cyan-300 text-[#080d17] shadow-[0_0_16px_rgba(34,211,238,0.25)]'
              : 'text-slate-400 hover:bg-slate-900 hover:text-cyan-200'
          }`}
        >
          ASCEND POINTS (AP)
        </button>
        <button
          id="ascend-merit-tab"
          type="button"
          role="tab"
          aria-selected={activeChallengeTab === 'merit'}
          aria-controls="ascend-merit-panel"
          onClick={() => setActiveChallengeTab('merit')}
          className={`rounded-xl px-4 py-3 text-xs font-black uppercase tracking-widest transition ${
            activeChallengeTab === 'merit'
              ? 'bg-cyan-300 text-[#080d17] shadow-[0_0_16px_rgba(34,211,238,0.25)]'
              : 'text-slate-400 hover:bg-slate-900 hover:text-cyan-200'
          }`}
        >
          MERIT
        </button>
      </div>

      {activeChallengeTab === 'ap' ? (
        <div id="ascend-ap-panel" role="tabpanel" aria-labelledby="ascend-ap-tab" className="space-y-5">
          <div className="rounded-2xl border border-cyan-500/30 bg-[#080d17] p-6">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">Current Ascend Points</p>
            <div className="flex items-baseline gap-3">
              <span className="text-5xl font-black text-cyan-300" style={{ textShadow: '0 0 20px #00d4ff66' }}>{ascendPoints}</span>
              <span className="text-xl font-black text-slate-400">AP</span>
            </div>
            <p className="mt-2 text-[10px] text-slate-500">Complete drills below to earn Ascend Points and rise through the tiers.</p>
          </div>

          <div className="rounded-2xl border border-cyan-500/20 bg-[#080d17] p-5">
            <p className="mb-3 text-xs font-black uppercase tracking-widest text-white">Your Archetype</p>
            <div className="flex flex-wrap gap-2">
              {archetypes.map((archetype) => (
                <button
                  key={archetype}
                  type="button"
                  aria-pressed={playerArchetype === archetype}
                  onClick={() => onArchetypeChange(archetype)}
                  className={`rounded-xl border px-4 py-2 text-xs font-black uppercase tracking-wider transition ${
                    playerArchetype === archetype
                      ? 'border-cyan-300/60 bg-cyan-300/10 text-cyan-200 shadow-[0_0_12px_rgba(34,211,238,0.12)]'
                      : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-cyan-500/40 hover:text-cyan-200'
                  }`}
                >
                  {archetype}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-cyan-500/20 bg-[#080d17] p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="text-sm font-black uppercase tracking-widest text-white">{playerArchetype} Training Modules</p>
              <span className="rounded-full border border-cyan-500/30 bg-cyan-950/50 px-2 py-1 text-[9px] font-bold text-cyan-200">AP DRILLS</span>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {trainingModules.map((module) => (
                <article key={module.name} className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-bold text-white">{module.name}</span>
                    <span className="whitespace-nowrap text-xs font-black text-cyan-300">+{module.ap} AP</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onCompleteTrainingModule(module.name, module.ap)}
                    className="mt-3 w-full rounded-xl bg-gradient-to-r from-cyan-300 to-teal-300 py-2.5 text-xs font-black uppercase tracking-wider text-[#080d17] transition hover:brightness-110"
                  >
                    Complete (+{module.ap} AP)
                  </button>
                </article>
              ))}
            </div>
          </div>

          <UBAChallengeHub
            ascendPoints={ascendPoints}
            archetypeModulesCompleted={completedModules}
            onClaimReward={onClaimObjectiveReward}
          />
          <AscendActiveObjectives />
        </div>
      ) : (
        <div id="ascend-merit-panel" role="tabpanel" aria-labelledby="ascend-merit-tab" className="space-y-5">
          <section aria-label="Current Merit Score" className="rounded-2xl border border-cyan-400/40 bg-[#080d17] p-6 shadow-[0_0_24px_rgba(34,211,238,0.08)]">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-cyan-300">Current Merit Score</p>
                <p className="mt-2 text-5xl font-black text-white" data-testid="merit-score">{meritScore.toLocaleString()}</p>
              </div>
              <div className="rounded-xl border border-cyan-500/20 bg-slate-950/80 px-4 py-3">
                <p className="text-[9px] font-bold uppercase tracking-widest text-slate-500">Merit Rating</p>
                <p className="mt-1 text-sm font-black uppercase tracking-wider text-cyan-200">{meritRating || 'UNRANKED'}</p>
              </div>
            </div>
            <p className="mt-3 text-[10px] text-slate-500">Merit is updated from your profile stats and verified activity.</p>
          </section>

          <section className="rounded-2xl border border-cyan-500/20 bg-[#080d17] p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="text-sm font-black uppercase tracking-widest text-white">{playerArchetype} Merit Training</p>
              <span className="rounded-full border border-cyan-500/30 bg-cyan-950/50 px-2 py-1 text-[9px] font-bold text-cyan-200">VERIFIED DRILLS</span>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {trainingModules.map((module) => (
                <article key={module.name} className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-bold text-white">{module.name}</span>
                    <span className="whitespace-nowrap text-xs font-black text-cyan-300">+5 Merit</span>
                  </div>
                  {renderMeritClaimButton(trainingRewardId(module.name), 5)}
                </article>
              ))}
            </div>
          </section>

          {meritClaimError && <p role="alert" className="rounded-xl border border-rose-400/30 bg-rose-400/5 p-3 text-xs text-rose-200">{meritClaimError}</p>}
          {meritClaimNotice && <p role="status" className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-3 text-xs text-cyan-200">{meritClaimNotice}</p>}

          <section className="rounded-2xl border border-cyan-500/20 bg-[#080d17] p-5">
            <div className="mb-1">
              <p className="text-sm font-black uppercase tracking-widest text-white">Merit Objectives</p>
              <p className="mt-1 text-[10px] text-slate-500">Rewards are reflected after the related activity is verified.</p>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {MERIT_CHALLENGES.map((challenge) => (
                <article key={challenge.id} className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xs font-black uppercase tracking-wider text-white">{challenge.title}</h3>
                    <span className="shrink-0 rounded-full border border-cyan-500/30 bg-cyan-950/50 px-2 py-1 text-[8px] font-bold text-cyan-200">{challenge.cadence}</span>
                  </div>
                  <p className="mt-3 min-h-10 text-[10px] leading-relaxed text-slate-400">{challenge.description}</p>
                  <p className="mt-4 text-xs font-black text-cyan-300">+{challenge.reward} MERIT</p>
                  {renderMeritClaimButton(challenge.id, challenge.reward)}
                </article>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
