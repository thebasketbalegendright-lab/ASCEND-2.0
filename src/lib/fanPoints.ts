import { doc, runTransaction } from 'firebase/firestore';
import { db } from './firebase';

export interface FanPointAward {
  awardKey: string;
  points?: number;
}

export interface FanPointAwardResult {
  awarded: boolean;
  fanPoints: number;
}

export type FanObjectiveAction = 'hypes' | 'voiceMinutes' | 'broadcastsWatched' | 'communityPosts';
export type FanObjectivePeriod = 'daily' | 'weekly';

export interface FanObjectiveClaimResult {
  claimed: boolean;
  fanPoints: number;
}

function getLocalDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getFanObjectivePeriodKey(period: FanObjectivePeriod, date = new Date()) {
  if (period === 'daily') return `daily:${getLocalDateKey(date)}`;
  const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const daysSinceMonday = (monday.getDay() + 6) % 7;
  monday.setDate(monday.getDate() - daysSinceMonday);
  return `weekly:${getLocalDateKey(monday)}`;
}

export function getFanObjectiveProgressKey(action: FanObjectiveAction, period: FanObjectivePeriod, date = new Date()) {
  return `${getFanObjectivePeriodKey(period, date)}:${action}`;
}

export async function recordFanBroadcastWatched(uid: string, broadcastId: string): Promise<number> {
  if (!uid) throw new Error('Missing fan user id.');
  if (!broadcastId) throw new Error('Missing broadcast id.');

  const userRef = doc(db, 'users', uid);
  const periodKey = getFanObjectivePeriodKey('weekly');
  const progressKey = `${periodKey}:broadcastsWatched`;
  return runTransaction(db, async (transaction) => {
    const userSnap = await transaction.get(userRef);
    const profile = userSnap.exists() ? userSnap.data() : {};
    const watched = profile.fanObjectiveBroadcasts && typeof profile.fanObjectiveBroadcasts === 'object'
      ? profile.fanObjectiveBroadcasts as Record<string, unknown>
      : {};
    const watchedThisPeriod = Array.isArray(watched[periodKey])
      ? (watched[periodKey] as unknown[]).filter((value): value is string => typeof value === 'string')
      : [];
    if (watchedThisPeriod.includes(broadcastId)) {
      const progress = profile.fanObjectiveProgress && typeof profile.fanObjectiveProgress === 'object'
        ? profile.fanObjectiveProgress as Record<string, unknown>
        : {};
      return typeof progress[progressKey] === 'number' ? progress[progressKey] as number : watchedThisPeriod.length;
    }

    const progress = profile.fanObjectiveProgress && typeof profile.fanObjectiveProgress === 'object'
      ? profile.fanObjectiveProgress as Record<string, unknown>
      : {};
    const nextCount = (typeof progress[progressKey] === 'number' ? progress[progressKey] as number : 0) + 1;
    const nextProfile = {
      fanObjectiveProgress: { ...progress, [progressKey]: nextCount },
      fanObjectiveBroadcasts: { ...watched, [periodKey]: [...watchedThisPeriod, broadcastId] },
    };
    if (userSnap.exists()) transaction.update(userRef, nextProfile);
    else transaction.set(userRef, nextProfile);
    return nextCount;
  });
}

export async function recordFanObjectiveProgress(
  uid: string,
  action: FanObjectiveAction,
  period: FanObjectivePeriod,
  amount = 1,
): Promise<number> {
  if (!uid) throw new Error('Missing fan user id.');
  if (!Number.isFinite(amount) || amount <= 0) throw new Error('Objective progress must be positive.');

  const userRef = doc(db, 'users', uid);
  return runTransaction(db, async (transaction) => {
    const userSnap = await transaction.get(userRef);
    const profile = userSnap.exists() ? userSnap.data() : {};
    const currentProgress = profile.fanObjectiveProgress && typeof profile.fanObjectiveProgress === 'object'
      ? profile.fanObjectiveProgress as Record<string, unknown>
      : {};
    const progressKey = getFanObjectiveProgressKey(action, period);
    const currentValue = typeof currentProgress[progressKey] === 'number' ? currentProgress[progressKey] as number : 0;
    const nextValue = currentValue + amount;
    const nextProgress = { ...currentProgress, [progressKey]: nextValue };

    if (userSnap.exists()) transaction.update(userRef, { fanObjectiveProgress: nextProgress });
    else transaction.set(userRef, { fanObjectiveProgress: nextProgress });
    return nextValue;
  });
}

export async function claimFanObjectiveReward(
  uid: string,
  objectiveId: string,
  action: FanObjectiveAction,
  period: FanObjectivePeriod,
  target: number,
  points: number,
): Promise<FanObjectiveClaimResult> {
  if (!uid) throw new Error('Missing fan user id.');
  if (!objectiveId) throw new Error('Missing objective id.');
  if (!Number.isFinite(target) || target <= 0) throw new Error('Objective target must be positive.');
  if (!Number.isFinite(points) || points <= 0) throw new Error('Fan point award must be positive.');

  const userRef = doc(db, 'users', uid);
  const periodKey = getFanObjectivePeriodKey(period);
  const progressKey = `${periodKey}:${action}`;
  const claimKey = `${periodKey}:${objectiveId}`;

  return runTransaction(db, async (transaction) => {
    const userSnap = await transaction.get(userRef);
    const profile = userSnap.exists() ? userSnap.data() : {};
    const currentPoints = typeof profile.fanPoints === 'number' ? profile.fanPoints : 0;
    const claims = Array.isArray(profile.fanObjectiveClaims)
      ? profile.fanObjectiveClaims.filter((key): key is string => typeof key === 'string')
      : [];
    if (claims.includes(claimKey)) return { claimed: false, fanPoints: currentPoints };

    const progress = profile.fanObjectiveProgress && typeof profile.fanObjectiveProgress === 'object'
      ? profile.fanObjectiveProgress as Record<string, unknown>
      : {};
    const currentProgress = typeof progress[progressKey] === 'number' ? progress[progressKey] as number : 0;
    if (currentProgress < target) throw new Error('This objective is not complete yet.');

    const awardKeys = Array.isArray(profile.fanPointAwardKeys)
      ? profile.fanPointAwardKeys.filter((key): key is string => typeof key === 'string')
      : [];
    const nextPoints = currentPoints + points;
    const nextProfile = {
      fanPoints: nextPoints,
      fanObjectiveClaims: [...claims, claimKey],
      fanPointAwardKeys: [...awardKeys, `objective:${claimKey}`],
      fanPointsUpdatedAt: new Date().toISOString(),
    };

    if (userSnap.exists()) transaction.update(userRef, nextProfile);
    else transaction.set(userRef, nextProfile);
    return { claimed: true, fanPoints: nextPoints };
  });
}

/**
 * Adds points to an authenticated fan's profile exactly once for an award key.
 * The key is stored alongside the balance so repeated scans/retries cannot
 * accidentally award the same action twice.
 */
export async function awardFanPoints(
  uid: string,
  { awardKey, points = 10 }: FanPointAward,
): Promise<FanPointAwardResult> {
  if (!uid) throw new Error('Missing fan user id.');
  if (!awardKey) throw new Error('Missing fan point award key.');
  if (!Number.isFinite(points) || points <= 0) throw new Error('Fan point award must be positive.');

  const userRef = doc(db, 'users', uid);

  return runTransaction(db, async (transaction) => {
    const userSnap = await transaction.get(userRef);
    const profile = userSnap.exists() ? userSnap.data() : {};
    const awardedKeys = Array.isArray(profile.fanPointAwardKeys)
      ? profile.fanPointAwardKeys.filter((key): key is string => typeof key === 'string')
      : [];
    const currentPoints = typeof profile.fanPoints === 'number' ? profile.fanPoints : 0;

    if (awardedKeys.includes(awardKey)) {
      return { awarded: false, fanPoints: currentPoints };
    }

    const nextPoints = currentPoints + points;
    const nextProfile = {
      fanPoints: nextPoints,
      fanPointAwardKeys: [...awardedKeys, awardKey],
      fanPointsUpdatedAt: new Date().toISOString(),
    };

    if (userSnap.exists()) {
      transaction.update(userRef, nextProfile);
    } else {
      transaction.set(userRef, nextProfile);
    }

    return { awarded: true, fanPoints: nextPoints };
  });
}

export function checkInAwardKey(arenaId: string, date = new Date()): string {
  return `checkin:${arenaId}:${date.toISOString().slice(0, 10)}`;
}