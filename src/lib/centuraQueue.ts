import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  type Unsubscribe,
} from 'firebase/firestore';
import { auth, db } from './firebase';

export const CENTURA_RUN_IDS = [
  'request-1v1',
  'request-2v2',
  'request-3v3',
  'request-5v5',
] as const;

export type CenturaRunId = (typeof CENTURA_RUN_IDS)[number];

export interface CenturaQueueState {
  count: number;
  joined: boolean;
}

function requireAuthenticatedUid(): string {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Sign in with your player account to join a run queue.');
  return uid;
}

function membershipRef(runId: CenturaRunId, uid: string) {
  return doc(db, 'centuraQueues', runId, 'members', uid);
}

export async function joinCenturaQueue(runId: CenturaRunId): Promise<void> {
  const uid = requireAuthenticatedUid();
  await setDoc(membershipRef(runId, uid), {
    playerId: uid,
    joinedAt: serverTimestamp(),
  });
}

export async function leaveCenturaQueue(runId: CenturaRunId): Promise<void> {
  const uid = requireAuthenticatedUid();
  await deleteDoc(membershipRef(runId, uid));
}

export function subscribeToCenturaQueue(
  runId: CenturaRunId,
  callback: (state: CenturaQueueState) => void,
  onError?: (error: Error) => void,
): Unsubscribe {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    callback({ count: 0, joined: false });
    return () => undefined;
  }

  return onSnapshot(
    collection(db, 'centuraQueues', runId, 'members'),
    (snapshot) => {
      callback({
        count: snapshot.size,
        joined: snapshot.docs.some((member) => member.id === uid),
      });
    },
    (error) => {
      callback({ count: 0, joined: false });
      onError?.(error);
    },
  );
}