import { getFunctions, httpsCallable, type FunctionsError } from 'firebase/functions';
import { app, auth } from './firebase';

const functions = getFunctions(app, 'us-east1');

export function protectedFlowError(error: unknown, fallback: string): Error {
  const candidate = error as Partial<FunctionsError> & { message?: string };
  const code = candidate.code?.replace('functions/', '');
  const messages: Record<string, string> = {
    unauthenticated: 'Sign in again to continue.',
    'failed-precondition': candidate.message || 'Complete account setup before continuing.',
    'permission-denied': 'This action could not be verified. Refresh the app and try again.',
    'resource-exhausted': candidate.message || 'Too many attempts. Wait a moment and try again.',
    unavailable: 'The account service is temporarily unavailable. Try again shortly.',
  };
  return new Error((code && messages[code]) || candidate.message || fallback);
}

async function callProtected<TInput, TOutput>(name: string, data: TInput): Promise<TOutput> {
  if (!auth.currentUser) throw new Error('Sign in again to continue.');
  try {
    const callable = httpsCallable<TInput, TOutput>(functions, name);
    return (await callable(data)).data;
  } catch (error) {
    throw protectedFlowError(error, 'The verified action could not be completed.');
  }
}

export function completeProtectedRegistration(deviceId: string): Promise<{ ok: true }> {
  return callProtected('completeRegistration', { deviceId });
}

export function ensureSupabaseProfile(): Promise<{ profileId: string }> {
  return callProtected('ensureSupabaseProfile', {});
}

export function postCommunityMessage(input: {
  kind: 'post' | 'comment';
  postId?: string;
  title?: string;
  courtTag?: string;
  body: string;
}): Promise<{ id: string }> {
  return callProtected('postCommunityMessage', input);
}

export function recomputeMeritScore(): Promise<{ meritScore: number; verifiedAp: number }> {
  return callProtected('recomputeMeritScore', {});
}

export type MeritRewardClaim = {
  meritScore: number;
  meritRating: string;
  claimedMeritRewards: string[];
  alreadyClaimed: boolean;
  leaderboardSyncPending: boolean;
};

export function claimMeritReward(rewardId: string): Promise<MeritRewardClaim> {
  return callProtected('claimMeritReward', { rewardId });
}