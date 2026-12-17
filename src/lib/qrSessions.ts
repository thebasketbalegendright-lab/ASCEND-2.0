import { db } from './firebase';
import { doc, setDoc, onSnapshot, deleteDoc, serverTimestamp, Unsubscribe } from 'firebase/firestore';

export const QR_SESSION_TTL_MS = 35000; // 35s auto-expiry, within the requested 30-40s window
const PENDING_QR_APPROVAL_KEY = 'uba_pending_qr_approval';

export interface QrSessionData {
  status: 'pending' | 'approved' | 'expired';
  createdAtMs: number;
  uid?: string;
  email?: string;
  fullName?: string;
  role?: 'ascender' | 'ascendite';
}

export function generateSessionId(): string {
  return `qr_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

/** Keeps the QR session while the scanning device completes authentication. */
export function setPendingQrApproval(sessionId: string): void {
  sessionStorage.setItem(PENDING_QR_APPROVAL_KEY, sessionId);
}

export function getPendingQrApproval(): string | null {
  return sessionStorage.getItem(PENDING_QR_APPROVAL_KEY);
}

export function clearPendingQrApproval(): void {
  sessionStorage.removeItem(PENDING_QR_APPROVAL_KEY);
}

/** Desktop side: opens a new pending QR sign-in session. */
export async function createQrSession(sessionId: string): Promise<void> {
  await setDoc(doc(db, 'qr_sessions', sessionId), {
    status: 'pending',
    createdAt: serverTimestamp(),
    createdAtMs: Date.now(),
  });
}

/** Desktop side: live listener for a QR session's approval state. */
export function subscribeToQrSession(
  sessionId: string,
  callback: (data: QrSessionData | null) => void
): Unsubscribe {
  return onSnapshot(
    doc(db, 'qr_sessions', sessionId),
    (snap) => callback(snap.exists() ? (snap.data() as QrSessionData) : null),
    (error) => {
      console.error('QR session listener error:', error);
      callback(null);
    }
  );
}

/** Mobile side: marks a session approved for the currently authenticated profile. */
export async function approveQrSession(
  sessionId: string,
  profile: { uid: string; email: string; fullName: string; role: 'ascender' | 'ascendite' }
): Promise<void> {
  await setDoc(
    doc(db, 'qr_sessions', sessionId),
    {
      status: 'approved',
      approvedAt: serverTimestamp(),
      uid: profile.uid,
      email: profile.email,
      fullName: profile.fullName,
      role: profile.role,
    },
    { merge: true }
  );
}

/** Cleans up a session doc (expired or consumed). Best-effort; ignores missing docs. */
export async function deleteQrSession(sessionId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'qr_sessions', sessionId));
  } catch (error) {
    console.error('QR session cleanup failed:', error);
  }
}
