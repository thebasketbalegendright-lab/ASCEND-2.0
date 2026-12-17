import { useCallback, useEffect, useMemo, useState } from 'react';
import { Check, Crosshair, LockKeyhole, Shield, Target, Trophy, Zap } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { trackEvent } from '@/lib/analytics';
import {
  claimChallenge,
  fetchChallenges,
  fetchUserChallengeProgress,
  subscribeToUserChallengeProgress,
  updateChallengeProgress,
  type NetworkChallenge,
  type UserChallengeProgress,
} from '@/lib/supabase/network';

interface UBAChallengeHubProps {
  ascendPoints: number;
  archetypeModulesCompleted: number;
  onClaimReward: (points: number) => void;
}

type LocalChallengeState = {
  progress: Record<string, number>;
  claims: string[];
};

const LOCAL_CHALLENGE_STORAGE_PREFIX = 'uba_local_challenges:';
const LOCAL_BETA_CHALLENGES: NetworkChallenge[] = [
  {
    id: 'beta-position-performance',
    challenge_key: 'position_performance',
    title: 'Dome Run Performance',
    description: 'Log a qualifying performance in a Dome Run.',
    target_value: 1,
    reward_ap: 10,
    is_weekly: false,
  },
  {
    id: 'beta-position-training',
    challenge_key: 'position_training',
    title: 'Archetype Training Specialist',
    description: 'Complete two archetype training modules this week.',
    target_value: 2,
    reward_ap: 10,
    is_weekly: true,
  },
  {
    id: 'beta-node-supporter',
    challenge_key: 'node_supporter',
    title: 'Node Supporter',
    description: 'Check in at Centura Dome and log a session.',
    target_value: 1,
    reward_ap: 10,
    is_weekly: false,
  },
];

function getCurrentPeriod(isWeekly: boolean): string {
  const date = new Date();
  if (isWeekly) date.setUTCDate(date.getUTCDate() - ((date.getUTCDay() + 6) % 7));
  return date.toISOString().slice(0, 10);
}

function getLocalChallengeState(userId: string): LocalChallengeState {
  try {
    const savedState = JSON.parse(
      localStorage.getItem(`${LOCAL_CHALLENGE_STORAGE_PREFIX}${userId}`) || '{}',
    ) as Partial<LocalChallengeState>;
    return {
      progress: savedState.progress && typeof savedState.progress === 'object' ? savedState.progress : {},
      claims: Array.isArray(savedState.claims)
        ? savedState.claims.filter((claim): claim is string => typeof claim === 'string')
        : [],
    };
  } catch {
    return { progress: {}, claims: [] };
  }
}

function localProgressFor(challenges: NetworkChallenge[], userId: string) {
  const savedState = getLocalChallengeState(userId);
  return Object.fromEntries(challenges.map((challenge) => {
    const periodStart = getCurrentPeriod(challenge.is_weekly);
    const progressKey = `${periodStart}:${challenge.challenge_key}`;
    const progress = savedState.progress[progressKey] ?? 0;
    return [challenge.id, {
      challenge_id: challenge.id,
      period_start: periodStart,
      progress,
      completed: progress >= challenge.target_value,
      claimed_at: savedState.claims.includes(progressKey) ? 'local' : null,
    } satisfies UserChallengeProgress];
  }));
}

function saveLocalProgress(userId: string, challenge: NetworkChallenge, value: number) {
  const savedState = getLocalChallengeState(userId);
  const progressKey = `${getCurrentPeriod(challenge.is_weekly)}:${challenge.challenge_key}`;
  savedState.progress[progressKey] = Math.max(savedState.progress[progressKey] ?? 0, value);
  localStorage.setItem(`${LOCAL_CHALLENGE_STORAGE_PREFIX}${userId}`, JSON.stringify(savedState));
  return localProgressFor(LOCAL_BETA_CHALLENGES, userId);
}

function iconForChallenge(key: string) {
  if (key === 'position_performance') return Shield;
  if (key === 'position_training') return Crosshair;
  return Target;
}

export function UBAChallengeHub({
  ascendPoints,
  archetypeModulesCompleted,
  onClaimReward,
}: UBAChallengeHubProps) {
  const { user } = useAuth();
  const [challenges, setChallenges] = useState<NetworkChallenge[]>([]);
  const [progressByChallenge, setProgressByChallenge] = useState<Record<string, UserChallengeProgress>>({});
  const [loading, setLoading] = useState(true);
  const [busyChallengeId, setBusyChallengeId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [usingLocalObjectives, setUsingLocalObjectives] = useState(false);

  const showLocalObjectives = useCallback((reason?: unknown) => {
    if (reason) console.error('Live objectives unavailable; using local beta objectives:', reason);
    setUsingLocalObjectives(true);
    setChallenges(LOCAL_BETA_CHALLENGES);
    setProgressByChallenge(localProgressFor(LOCAL_BETA_CHALLENGES, user?.id || 'guest'));
    setError('');
  }, [user?.id]);

  const loadChallenges = useCallback(async () => {
    setLoading(true);
    if (!user?.id) {
      setChallenges([]);
      setProgressByChallenge({});
      setError('Sign in to load your live challenges.');
      setLoading(false);
      return;
    }
    try {
      const [challengeRows, userProgress] = await Promise.all([
        fetchChallenges(),
        fetchUserChallengeProgress(),
      ]);
      if (!challengeRows.length) {
        showLocalObjectives();
        return;
      }
      const currentProgress = userProgress.filter((entry) => {
        const challenge = challengeRows.find((item) => item.id === entry.challenge_id);
        return challenge && entry.period_start === getCurrentPeriod(challenge.is_weekly);
      });
      setUsingLocalObjectives(false);
      setChallenges(challengeRows);
      setProgressByChallenge(Object.fromEntries(currentProgress.map((entry) => [entry.challenge_id, entry])));
      setError('');
    } catch (loadError) {
      showLocalObjectives(loadError);
    } finally {
      setLoading(false);
    }
  }, [user?.id, showLocalObjectives]);

  useEffect(() => {
    void loadChallenges();
    if (!user?.id) return;
    return subscribeToUserChallengeProgress(
      () => void loadChallenges(),
      (subscriptionError) => showLocalObjectives(subscriptionError),
    );
  }, [loadChallenges, user?.id, showLocalObjectives]);

  const trainingChallenge = useMemo(
    () => challenges.find((challenge) => challenge.challenge_key === 'position_training'),
    [challenges],
  );

  useEffect(() => {
    if (!trainingChallenge || archetypeModulesCompleted < 1) return;
    const existing = progressByChallenge[trainingChallenge.id];
    if ((existing?.progress ?? 0) >= archetypeModulesCompleted) return;

    if (usingLocalObjectives && user?.id) {
      setProgressByChallenge(saveLocalProgress(user.id, trainingChallenge, archetypeModulesCompleted));
      return;
    }

    void updateChallengeProgress(trainingChallenge.id, archetypeModulesCompleted)
      .then(() => loadChallenges())
      .catch((saveError: unknown) => {
        showLocalObjectives(saveError);
        if (user?.id) {
          setProgressByChallenge(saveLocalProgress(user.id, trainingChallenge, archetypeModulesCompleted));
        }
      });
  }, [
    trainingChallenge,
    archetypeModulesCompleted,
    progressByChallenge,
    usingLocalObjectives,
    user?.id,
    loadChallenges,
    showLocalObjectives,
  ]);

  const saveProgress = async (challenge: NetworkChallenge, nextProgress: number) => {
    setBusyChallengeId(challenge.id);
    setError('');
    try {
      if (usingLocalObjectives && user?.id) {
        setProgressByChallenge(saveLocalProgress(user.id, challenge, nextProgress));
        return;
      }
      await updateChallengeProgress(challenge.id, nextProgress);
      await loadChallenges();
    } catch (saveError) {
      showLocalObjectives(saveError);
      if (user?.id) setProgressByChallenge(saveLocalProgress(user.id, challenge, nextProgress));
    } finally {
      setBusyChallengeId(null);
    }
  };

  const handleClaim = async (challenge: NetworkChallenge) => {
    setBusyChallengeId(challenge.id);
    setError('');
    try {
      if (usingLocalObjectives && user?.id) {
        const savedState = getLocalChallengeState(user.id);
        const claimKey = `${getCurrentPeriod(challenge.is_weekly)}:${challenge.challenge_key}`;
        if (!savedState.claims.includes(claimKey)) {
          savedState.claims.push(claimKey);
          localStorage.setItem(
            `${LOCAL_CHALLENGE_STORAGE_PREFIX}${user.id}`,
            JSON.stringify(savedState),
          );
          setProgressByChallenge(localProgressFor(LOCAL_BETA_CHALLENGES, user.id));
          onClaimReward(challenge.reward_ap);
          trackEvent('objective_reward_claimed', {
            objective: challenge.challenge_key,
            reward_ap: challenge.reward_ap,
          });
        }
        return;
      }
      const reward = await claimChallenge(challenge.id);
      onClaimReward(reward);
      trackEvent('objective_reward_claimed', {
        objective: challenge.challenge_key,
        reward_ap: reward,
      });
      await loadChallenges();
    } catch (claimError) {
      showLocalObjectives(claimError);
    } finally {
      setBusyChallengeId(null);
    }
  };

  const completedCount = challenges.filter((challenge) => {
    const challengeProgress = progressByChallenge[challenge.id]?.progress ?? 0;
    return challengeProgress >= challenge.target_value;
  }).length;

  return (
    <div className="space-y-4 font-mono text-white">
      <div className="overflow-hidden rounded-2xl border border-cyan-400/25 bg-zinc-950 shadow-[0_0_24px_rgba(34,211,238,0.06)]">
        <div className="flex flex-col gap-3 border-b border-cyan-400/15 bg-gradient-to-r from-cyan-500/10 to-transparent p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="h-4 w-4 text-cyan-300" />
            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.22em] text-cyan-500">Ascend Objectives</p>
              <h3 className="text-sm font-black uppercase tracking-wider text-white">Daily & Weekly Objectives</h3>
            </div>
          </div>
          <div className="min-w-36 rounded-lg border border-cyan-400/30 bg-black/50 px-3 py-2">
            <div className="mb-1.5 flex items-center justify-between text-[9px] font-black uppercase tracking-wider">
              <span className="text-zinc-500">Completed</span>
              <span className="text-cyan-300">{completedCount}/{challenges.length || 3}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-zinc-900">
              <div
                className="h-full rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,.7)] transition-all duration-500"
                style={{ width: `${challenges.length ? (completedCount / challenges.length) * 100 : 0}%` }}
              />
            </div>
          </div>
        </div>

        {error && <p role="alert" className="border-b border-rose-400/20 px-4 py-3 text-xs text-rose-300">{error}</p>}
        {usingLocalObjectives && (
          <p role="status" className="border-b border-cyan-400/15 px-4 py-3 text-xs text-cyan-200/70">
            Showing local beta objectives. Progress and claims are saved on this device.
          </p>
        )}
        {loading ? (
          <p className="p-6 text-center text-xs text-zinc-400">Loading live challenges…</p>
        ) : (
          <div className="grid gap-3 p-4 lg:grid-cols-3">
            {challenges.map((challenge) => {
              const savedProgress = progressByChallenge[challenge.id];
              const progress = Math.min(savedProgress?.progress ?? 0, challenge.target_value);
              const complete = progress >= challenge.target_value;
              const claimed = Boolean(savedProgress?.claimed_at);
              const Icon = iconForChallenge(challenge.challenge_key);
              return (
                <article
                  key={challenge.id}
                  className={`flex min-h-64 flex-col rounded-xl border p-4 transition ${
                    complete
                      ? 'border-cyan-300/55 bg-cyan-400/[0.07] shadow-[0_0_18px_rgba(34,211,238,.09)]'
                      : 'border-white/10 bg-black/50'
                  }`}
                >
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div className={`flex h-9 w-9 items-center justify-center rounded-lg border ${complete ? 'border-cyan-300/60 bg-cyan-300/15 text-cyan-200' : 'border-zinc-800 bg-zinc-900 text-zinc-600'}`}>
                      {complete ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                    </div>
                    <span className="rounded border border-cyan-400/25 bg-cyan-400/10 px-2 py-1 text-[9px] font-black text-cyan-300">
                      +{challenge.reward_ap} AP · {challenge.is_weekly ? 'WEEKLY' : 'DAILY'}
                    </span>
                  </div>
                  <h4 className="text-xs font-black uppercase tracking-wide text-white">{challenge.title}</h4>
                  <p className="mt-2 flex-1 text-[10px] leading-5 text-zinc-500">{challenge.description}</p>

                  {!complete && challenge.challenge_key === 'position_performance' && (
                    <button
                      type="button"
                      disabled={busyChallengeId === challenge.id}
                      onClick={() => void saveProgress(challenge, challenge.target_value)}
                      className="mb-3 w-full rounded-lg border border-zinc-700 bg-zinc-900 py-2 text-[8px] font-black uppercase tracking-widest text-zinc-400 transition hover:border-cyan-400/40 hover:text-cyan-300 disabled:opacity-50"
                    >
                      Log Performance
                    </button>
                  )}
                  {!complete && challenge.challenge_key === 'node_supporter' && (
                    <button
                      type="button"
                      disabled={busyChallengeId === challenge.id}
                      onClick={() => void saveProgress(challenge, challenge.target_value)}
                      className="mb-3 w-full rounded-lg border border-zinc-700 bg-zinc-900 py-2 text-[8px] font-black uppercase tracking-widest text-zinc-400 transition hover:border-cyan-400/40 hover:text-cyan-300 disabled:opacity-50"
                    >
                      Log Node Session
                    </button>
                  )}

                  <div className="mb-3">
                    <div className="mb-1.5 flex justify-between text-[8px] font-black uppercase tracking-wider">
                      <span className="text-zinc-600">Progress</span>
                      <span className={complete ? 'text-cyan-300' : 'text-zinc-500'}>{progress}/{challenge.target_value}</span>
                    </div>
                    <div className="h-1 overflow-hidden rounded-full bg-zinc-900">
                      <div className="h-full rounded-full bg-cyan-300 transition-all" style={{ width: `${(progress / challenge.target_value) * 100}%` }} />
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={!complete || claimed || busyChallengeId === challenge.id}
                    onClick={() => void handleClaim(challenge)}
                    className={`flex w-full items-center justify-center gap-2 rounded-lg py-2.5 text-[9px] font-black uppercase tracking-widest transition ${
                      complete && !claimed
                        ? 'bg-cyan-300 text-black shadow-[0_0_18px_rgba(34,211,238,.4)] hover:bg-cyan-200'
                        : claimed
                          ? 'border border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                          : 'cursor-not-allowed border border-white/5 bg-zinc-900 text-zinc-700'
                    }`}
                  >
                    {claimed ? <Check className="h-3.5 w-3.5" /> : complete ? <Zap className="h-3.5 w-3.5" /> : <LockKeyhole className="h-3.5 w-3.5" />}
                    {claimed ? 'Reward Claimed' : 'Claim Reward'}
                  </button>
                </article>
              );
            })}
            {!challenges.length && <p className="text-xs text-zinc-400">No challenges are configured yet.</p>}
          </div>
        )}
        <div className="border-t border-white/5 px-4 py-3 text-right text-[9px] font-bold uppercase tracking-widest text-zinc-600">
          Current balance: <span className="text-cyan-300">{ascendPoints} AP</span>
        </div>
      </div>
    </div>
  );
}
