import { db } from './firebase';
import {
  collection,
  doc,
  setDoc,
  getDocs,
  Unsubscribe,
} from 'firebase/firestore';
import { awardFanPoints, checkInAwardKey } from './fanPoints';
import { trackEvent } from './analytics';
import { createCourtCheckIn, subscribeToNodeCheckIns } from './supabase/courtLobby';

export interface Arena {
  id: string;
  name: string;
  location: string;
  qrCode: string;
}

export interface CheckIn {
  id: string;
  playerId: string;
  playerName?: string;
  arenaId: string;
  arenaName?: string;
  meritPoints: number;
  timestamp?: { seconds: number; nanoseconds: number } | null;
}

export const ARENAS: Arena[] = [
  { id: 'centura-dome', name: 'Centura Dome', location: 'South Florida', qrCode: 'UBA_ARENA_CENTURA_DOME' },
  { id: 'miami-sportsplex', name: 'Miami-Dade Sportsplex', location: 'Miami', qrCode: 'UBA_ARENA_MIAMI_SPORTSPLEX' },
  { id: 'northside-courts', name: 'Northside Courts', location: 'North District', qrCode: 'UBA_ARENA_NORTHSIDE_COURTS' },
];

const PENDING_CHECKIN_KEY = 'uba_pending_checkin';

/** Seeds default arena/node documents into Firestore if the collection is empty. Safe to call repeatedly. */
export async function seedDatabaseIfEmpty(): Promise<void> {
  try {
    const arenasSnap = await getDocs(collection(db, 'arenas'));
    if (arenasSnap.empty) {
      await Promise.all(ARENAS.map((arena) => setDoc(doc(db, 'arenas', arena.id), arena)));
    }
  } catch (error) {
    console.error('Arena seeding skipped (Firestore unavailable):', error);
  }
}

/** Writes a real-time check-in record to the flat `checkins` collection. */
export async function submitCheckIn(params: {
  playerId: string;
  playerName?: string;
  arenaId: string;
  arenaName?: string;
  meritPoints?: number;
  role?: 'fan' | 'player';
}): Promise<CheckIn> {
  const { playerId, playerName = '', arenaId, arenaName = '', meritPoints = 10, role = 'player' } = params;
  await createCourtCheckIn({
    nodeId: arenaId,
    role,
  });
  const payload = {
    playerId,
    playerName,
    arenaId,
    arenaName,
    meritPoints,
    timestamp: null,
  };
  trackEvent('court_checkin_completed', {
    arena: arenaId,
    merit_points: meritPoints,
  });
  return { id: `${arenaId}:${playerId}`, ...payload };
}

/** Real-time listener for a single player's check-in history. Sorted newest-first client-side. */
export function subscribeToPlayerCheckIns(
  playerId: string,
  callback: (checkIns: CheckIn[]) => void
): Unsubscribe {
  return subscribeToNodeCheckIns((records) => {
    callback(records.filter((record) => record.user_id === playerId).map((record) => ({
      id: record.id,
      playerId: record.user_id,
      arenaId: record.node_id,
      arenaName: ARENAS.find((arena) => arena.id === record.node_id)?.name ?? record.node_id,
      meritPoints: 10,
      timestamp: { seconds: Math.floor(new Date(record.created_at).getTime() / 1000), nanoseconds: 0 },
    })));
  }, (status) => {
    if (status === 'unavailable') callback([]);
  });
}

/** Resolves a scanned QR payload (arena qrCode) to a known arena id. */
export function resolveArenaFromScan(decodedText: string): Arena | null {
  const trimmed = decodedText.trim();
  return ARENAS.find((arena) => arena.qrCode === trimmed || arena.id === trimmed) || null;
}

/** Stores an arena check-in request that should be processed automatically once the user authenticates. */
export function setPendingCheckIn(arenaId: string) {
  sessionStorage.setItem(PENDING_CHECKIN_KEY, arenaId);
}

export function getPendingCheckIn(): string | null {
  return sessionStorage.getItem(PENDING_CHECKIN_KEY);
}

export function clearPendingCheckIn() {
  sessionStorage.removeItem(PENDING_CHECKIN_KEY);
}

/** Processes any pending check-in captured before login, then clears it. Safe no-op if none exists. */
export async function consumePendingCheckIn(
  playerId: string,
  playerName?: string,
  userRole?: 'ascender' | 'ascendite',
): Promise<CheckIn | null> {
  const arenaId = getPendingCheckIn();
  if (!arenaId) return null;
  const arena = ARENAS.find((a) => a.id === arenaId);
  clearPendingCheckIn();
  try {
    const checkIn = await submitCheckIn({
      playerId,
      playerName,
      arenaId,
      arenaName: arena?.name,
      role: userRole === 'ascendite' ? 'fan' : 'player',
    });
    if (userRole === 'ascendite') {
      await awardFanPoints(playerId, { awardKey: checkInAwardKey(arenaId) });
    }
    return checkIn;
  } catch (error) {
    console.error('Failed to process pending check-in:', error);
    return null;
  }
}
