import { createContext, useContext, useEffect, useRef, useState, ReactNode } from 'react';
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  User as FirebaseUser,
} from 'firebase/auth';
import { trackEvent } from '@/lib/analytics';
import { doc, getDoc, runTransaction, setDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { seedDatabaseIfEmpty } from '../lib/checkins';
import { emailForSignIn } from '../lib/authIdentifier';
import {
  claimMeritReward as claimMeritRewardProtected,
  completeProtectedRegistration,
  type MeritRewardClaim,
} from '../lib/protectedFunctions';
import { getDeviceFingerprint } from '../lib/deviceFingerprint';
import { meritRatingForScore } from '@/lib/meritRating';
import { syncFirebaseUserToSupabase } from '../lib/supabase/sessionBridge';

const QR_SESSION_STORAGE_KEY = 'uba_qr_session_uid';

/** Firestore's setDoc/updateDoc reject any field whose value is `undefined`
 *  (e.g. optional fan-vs-player fields like position/node/ascenderId that only
 *  apply to some roles). Strip them out before writing so signup/update never
 *  throws "Unsupported field value: undefined". */
function stripUndefined<T extends Record<string, unknown>>(obj: T): Partial<T> {
  const clean: Partial<T> = {};
  for (const key in obj) {
    if (obj[key] !== undefined) clean[key] = obj[key];
  }
  return clean;
}

type PublicPlayerProfileSource = {
  fullName?: string;
  position?: string;
  node?: string;
  team?: string;
  archetype?: string;
  status?: string;
};

function publicPlayerProfile(uid: string, profile: PublicPlayerProfileSource) {
  return stripUndefined({
    playerId: uid,
    displayName: profile.fullName,
    position: profile.position,
    node: profile.node,
    team: profile.team,
    archetype: profile.archetype,
    status: profile.status,
  });
}

export type UserRole = 'ascender' | 'ascendite';
export type UserType = 'player' | 'fan';
export type UserDivision = 'male' | 'female' | 'open';
export type Gender = 'male' | 'female';

export interface User {
  id: string;
  uid?: string;
  email: string;
  fullName: string;
  role: UserRole;
  userType?: UserType;
  gender?: Gender;
  division?: UserDivision;
  age?: number;
  eligibilityVerified?: boolean;
  supabaseUserId?: string;
  supabaseProfileSynced?: boolean;
  ascenderId?: string;
  handle?: string;
  username?: string;
  position?: string;
  node?: string;
  heightFeet?: number;
  heightInches?: number;
  weight?: number;
  wingspan?: string;
  archetype?: string;
  meritScore?: number;
  meritRating?: string;
  claimedMeritRewards?: string[];
  fanPoints?: number;
  fanPointAwardKeys?: string[];
  favoritePlaystyle?: string;
  homeRegion?: string;
  fanBadge?: string;
}

function isUserRole(role: unknown): role is UserRole {
  return role === 'ascender' || role === 'ascendite';
}

function isGoogleProviderUser(firebaseUser: FirebaseUser): boolean {
  return firebaseUser.providerData.some((provider) => provider.providerId === 'google.com');
}

function userTypeForRole(role: UserRole): UserType {
  return role === 'ascender' ? 'player' : 'fan';
}

async function ensureTrustedDevice(firebaseUser: FirebaseUser) {
  const existingSync = trustedDeviceSyncs.get(firebaseUser.uid);
  if (existingSync) return existingSync;

  const sync = (async () => {
    const token = await firebaseUser.getIdTokenResult();
    const existingDeviceId = typeof token.claims.deviceId === 'string' && token.claims.deviceId.length >= 8
      ? token.claims.deviceId
      : null;
    const hasTrustedDevice = existingDeviceId !== null;
    if (hasTrustedDevice && token.claims.role === 'authenticated') return;
    await completeProtectedRegistration(existingDeviceId ?? getDeviceFingerprint());
    await firebaseUser.getIdToken(true);
  })();
  trustedDeviceSyncs.set(firebaseUser.uid, sync);
  try {
    await sync;
  } finally {
    if (trustedDeviceSyncs.get(firebaseUser.uid) === sync) {
      trustedDeviceSyncs.delete(firebaseUser.uid);
    }
  }
}

const trustedDeviceSyncs = new Map<string, Promise<void>>();

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (identifier: string, password: string, role: UserRole) => Promise<User>;
  loginWithGoogle: (role: UserRole) => Promise<User>;
  signup: (userData: Omit<User, 'id'> & { password: string; age?: number }) => Promise<User>;
  logout: () => Promise<void>;
  updateUser: (updates: Partial<Pick<User, 'fullName' | 'email' | 'gender' | 'userType' | 'age' | 'division' | 'eligibilityVerified' | 'handle' | 'username' | 'heightFeet' | 'heightInches' | 'weight' | 'wingspan' | 'archetype' | 'position' | 'node' | 'favoritePlaystyle' | 'homeRegion' | 'fanBadge'>>) => Promise<void>;
  claimMeritReward: (rewardId: string, optimisticPoints: number, currentMeritScore?: number) => Promise<MeritRewardClaim>;
  /** Signs the user in from an approved QR session (see qrSessions.ts). Not a real Firebase Auth
   *  session — it loads the profile directly from Firestore since cross-device Firebase Auth
   *  handoff requires a backend to mint custom tokens, which this client-only app does not have. */
  loginWithQrProfile: (uid: string) => Promise<User | null>;
  ensureProtectedAccess: () => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const profileLoadVersion = useRef(0);
  const requestedRole = useRef<UserRole | null>(null);
  const supabaseProfileSyncs = useRef(new Map<string, Promise<string>>());

  useEffect(() => {
    return onAuthStateChanged(auth, async (firebaseUser) => {
      const requestVersion = ++profileLoadVersion.current;
      const roleHint = requestedRole.current;
      setLoading(true);
      try {
        if (!firebaseUser) {
          // No real Firebase Auth session — check for a QR-approved session left over from a
          // previous page load (see loginWithQrProfile) before giving up.
          const qrUid = sessionStorage.getItem(QR_SESSION_STORAGE_KEY);
          if (qrUid) {
            await loadProfileByUid(qrUid, requestVersion);
            return;
          }
          if (requestVersion === profileLoadVersion.current) setUser(null);
          return;
        }
        if (!isGoogleProviderUser(firebaseUser)) {
          await ensureTrustedDevice(firebaseUser);
        }
        await loadProfile(firebaseUser, roleHint, false, requestVersion);
        // Security rules require auth for writes, so seed default arena data once we know
        // someone is actually signed in rather than on anonymous app load.
        seedDatabaseIfEmpty();
      } catch (error) {
        console.error('Unable to load Firebase profile:', error);
        if (requestVersion === profileLoadVersion.current) setUser(null);
      } finally {
        if (requestVersion === profileLoadVersion.current) setLoading(false);
      }
    });
  }, []);

  const loadProfile = async (
    firebaseUser: FirebaseUser,
    fallbackRole?: UserRole,
    createMissing = false,
    requestVersion = profileLoadVersion.current,
  ): Promise<User> => {
    const profileRef = doc(db, 'users', firebaseUser.uid);
    const profileSnap = await getDoc(profileRef);
    let profile = profileSnap.exists() ? profileSnap.data() : {};
    let profileExists = profileSnap.exists();

    if (!profileExists && fallbackRole && createMissing) {
      if (!isGoogleProviderUser(firebaseUser)) {
        await ensureTrustedDevice(firebaseUser);
      }
      const fullName = firebaseUser.displayName?.trim()
        || firebaseUser.email?.split('@')[0]
        || (fallbackRole === 'ascendite' ? 'UBA Fan' : 'UBA Member');
      const missingProfile = stripUndefined({
        uid: firebaseUser.uid,
        email: firebaseUser.email || '',
        fullName,
        username: fullName,
        role: fallbackRole,
        userType: userTypeForRole(fallbackRole),
        fanPoints: fallbackRole === 'ascendite' ? 0 : undefined,
        fanPointAwardKeys: fallbackRole === 'ascendite' ? [] : undefined,
        createdAt: new Date().toISOString(),
      });
      profile = await runTransaction(db, async (transaction) => {
        const currentProfile = await transaction.get(profileRef);
        if (currentProfile.exists()) return currentProfile.data();

        transaction.set(profileRef, missingProfile);
        return missingProfile;
      });
      profileExists = true;
    }

    const role = isUserRole(profile.role) ? profile.role : fallbackRole || 'ascender';
    let nextUser = {
      ...profile,
      id: firebaseUser.uid,
      uid: firebaseUser.uid,
      email: firebaseUser.email || profile.email || '',
      fullName: profile.fullName || firebaseUser.displayName || 'UBA Member',
      role,
      userType: userTypeForRole(role),
    } as User;
    if (profileExists && !nextUser.supabaseProfileSynced) {
      let pendingSync = supabaseProfileSyncs.current.get(firebaseUser.uid);
      if (!pendingSync) {
        pendingSync = syncFirebaseUserToSupabase(firebaseUser, nextUser)
          .then((profileId) => profileId)
          .finally(() => {
            if (supabaseProfileSyncs.current.get(firebaseUser.uid) === pendingSync) {
              supabaseProfileSyncs.current.delete(firebaseUser.uid);
            }
          });
        supabaseProfileSyncs.current.set(firebaseUser.uid, pendingSync);
      }

      try {
        const supabaseUserId = await pendingSync;
        nextUser = { ...nextUser, supabaseUserId, supabaseProfileSynced: true };
      } catch (error) {
        console.error('Firebase sign-in succeeded, but Supabase profile synchronization failed:', error);
      }
    }
    if (profileExists && nextUser.role === 'ascender') {
      await setDoc(doc(db, 'playerDirectory', firebaseUser.uid), publicPlayerProfile(firebaseUser.uid, nextUser), { merge: true });
    }
    if (requestVersion === profileLoadVersion.current) setUser(nextUser);
    return nextUser;
  };

  /** Loads a profile straight from Firestore by uid, without a Firebase Auth credential.
   *  Used for the QR "scan to sign in" flow — see the loginWithQrProfile doc comment. */
  const loadProfileByUid = async (uid: string, requestVersion = profileLoadVersion.current): Promise<User | null> => {
    const profileSnap = await getDoc(doc(db, 'users', uid));
    if (!profileSnap.exists()) {
      sessionStorage.removeItem(QR_SESSION_STORAGE_KEY);
      if (requestVersion === profileLoadVersion.current) setUser(null);
      return null;
    }
    const profile = profileSnap.data();
    const role = isUserRole(profile.role) ? profile.role : 'ascender';
    const nextUser = {
      ...profile,
      id: uid,
      uid,
      email: profile.email || '',
      fullName: profile.fullName || 'UBA Member',
      role,
      userType: userTypeForRole(role),
    } as User;
    if (requestVersion === profileLoadVersion.current) setUser(nextUser);
    return nextUser;
  };

  const signup = async (userData: Omit<User, 'id'> & { password: string }) => {
    ++profileLoadVersion.current;
    requestedRole.current = userData.role;
    setUser(null);
    setLoading(true);
    try {
      const credential = await createUserWithEmailAndPassword(auth, userData.email, userData.password);
      await ensureTrustedDevice(credential.user);
      const profile = {
        uid: credential.user.uid,
        email: userData.email,
        fullName: userData.fullName,
        username: userData.username || userData.fullName,
        role: userData.role,
        userType: userTypeForRole(userData.role),
        gender: userData.gender,
        division: userData.division,
        age: userData.age,
        ascenderId: userData.ascenderId,
        position: userData.position,
        node: userData.node,
        heightFeet: userData.heightFeet,
        heightInches: userData.heightInches,
        weight: userData.weight,
        wingspan: userData.wingspan,
        archetype: userData.archetype,
        favoritePlaystyle: userData.favoritePlaystyle,
        homeRegion: userData.homeRegion,
        fanBadge: userData.fanBadge,
        fanPoints: userData.role === 'ascendite' ? 0 : undefined,
        fanPointAwardKeys: userData.role === 'ascendite' ? [] : undefined,
        createdAt: new Date().toISOString(),
      };
      const cleanProfile = stripUndefined(profile) as Record<string, unknown>;
      await setDoc(doc(db, 'users', credential.user.uid), cleanProfile);
      if (profile.role === 'ascender') {
        await setDoc(doc(db, 'players', credential.user.uid), stripUndefined({
          userId: credential.user.uid,
          displayName: profile.fullName,
          ...cleanProfile,
        }), { merge: true });
      }
      const savedProfile = await loadProfile(credential.user, userData.role, false, ++profileLoadVersion.current);
      trackEvent('account_created', {
        role: profile.role,
        user_type: profile.userType,
      });
      return savedProfile;
    } catch (error) {
      ++profileLoadVersion.current;
      setUser(null);
      throw error;
    } finally {
      requestedRole.current = null;
      setLoading(false);
    }
  };

  const login = async (identifier: string, password: string, role: UserRole) => {
    ++profileLoadVersion.current;
    requestedRole.current = role;
    setUser(null);
    setLoading(true);
    try {
      const normalizedIdentifier = identifier.trim();
      const email = emailForSignIn(normalizedIdentifier, role);
      const credential = await signInWithEmailAndPassword(auth, email, password);
      await ensureTrustedDevice(credential.user);
      const profile = await loadProfile(credential.user, role, true, ++profileLoadVersion.current);
      trackEvent('account_signed_in', {
        role: profile.role,
        method: normalizedIdentifier.includes('@') ? 'email' : 'member_id',
      });
      return profile;
    } catch (error) {
      ++profileLoadVersion.current;
      setUser(null);
      throw error;
    } finally {
      requestedRole.current = null;
      setLoading(false);
    }
  };

  const loginWithGoogle = async (role: UserRole) => {
    ++profileLoadVersion.current;
    requestedRole.current = role;
    setUser(null);
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const credential = await signInWithPopup(auth, provider);

      const profileRef = doc(db, 'users', credential.user.uid);
      const googleName = credential.user.displayName?.trim()
        || credential.user.email?.split('@')[0]
        || 'UBA Member';
      const newProfile = stripUndefined({
        uid: credential.user.uid,
        email: credential.user.email || '',
        fullName: googleName,
        handle: googleName,
        username: googleName,
        role,
        userType: userTypeForRole(role),
        fanPoints: role === 'ascendite' ? 0 : undefined,
        fanPointAwardKeys: role === 'ascendite' ? [] : undefined,
        createdAt: new Date().toISOString(),
      });
      const createdProfile = await runTransaction(db, async (transaction) => {
        const profileSnapshot = await transaction.get(profileRef);
        if (profileSnapshot.exists()) return false;

        transaction.set(profileRef, newProfile);
        return true;
      });

      if (createdProfile && role === 'ascender') {
        await setDoc(doc(db, 'players', credential.user.uid), {
          userId: credential.user.uid,
          displayName: googleName,
          ...newProfile,
        }, { merge: true });
      }

      const profile = await loadProfile(credential.user, role, true, ++profileLoadVersion.current);
      trackEvent(createdProfile ? 'account_created' : 'account_signed_in', {
        role: profile.role,
        user_type: profile.userType,
        method: 'google',
      });
      return profile;
    } catch (error) {
      ++profileLoadVersion.current;
      setUser(null);
      throw error;
    } finally {
      requestedRole.current = null;
      setLoading(false);
    }
  };

  const ensureProtectedAccess = async (): Promise<boolean> => {
    const firebaseUser = auth.currentUser;
    if (!firebaseUser) return false;
    await ensureTrustedDevice(firebaseUser);
    return true;
  };

  const logout = async () => {
    ++profileLoadVersion.current;
    sessionStorage.removeItem(QR_SESSION_STORAGE_KEY);
    setUser(null);
    try {
      await signOut(auth);
    } catch (error) {
      // No-op if there was never a real Firebase Auth session (e.g. a QR-only session).
      console.error('Sign-out error (ignored):', error);
    }
    setLoading(false);
  };

  const updateUser = async (updates: Partial<Pick<User, 'fullName' | 'email' | 'gender' | 'userType' | 'age' | 'division' | 'eligibilityVerified' | 'handle' | 'username' | 'heightFeet' | 'heightInches' | 'weight' | 'wingspan' | 'archetype' | 'position' | 'node' | 'favoritePlaystyle' | 'homeRegion' | 'fanBadge'>>) => {
    if (!user?.id) throw new Error('No authenticated user.');
    const cleanUpdates = stripUndefined(updates);
    // setDoc with merge instead of updateDoc: some accounts (e.g. ones created before a prior
    // signup bug was fixed) never got a users/{uid} doc written, and updateDoc throws "not-found"
    // against a missing doc. merge:true both heals that case and behaves like a normal update
    // when the doc already exists.
    await setDoc(doc(db, 'users', user.id), cleanUpdates, { merge: true });
    if (user.role === 'ascender') {
      await setDoc(doc(db, 'players', user.id), cleanUpdates, { merge: true });
      await setDoc(
        doc(db, 'playerDirectory', user.id),
        publicPlayerProfile(user.id, { ...user, ...cleanUpdates }),
        { merge: true },
      );
    }
    setUser((current) => current ? { ...current, ...cleanUpdates } : current);
  };

  const claimMeritReward = async (
    rewardId: string,
    optimisticPoints: number,
    currentMeritScore?: number,
  ): Promise<MeritRewardClaim> => {
    if (!user?.id) throw new Error('No authenticated player.');
    const claimantId = user.id;
    const previousScore = currentMeritScore ?? user.meritScore ?? 0;
    const previousRating = user.meritRating;
    const previousClaims = user.claimedMeritRewards || [];
    const optimisticScore = Math.min(100, previousScore + optimisticPoints);
    setUser((current) => current?.id === claimantId
      ? {
          ...current,
          meritScore: optimisticScore,
          meritRating: meritRatingForScore(optimisticScore),
          claimedMeritRewards: [...new Set([...previousClaims, rewardId])],
        }
      : current);

    let result: MeritRewardClaim;
    try {
      result = await claimMeritRewardProtected(rewardId);
    } catch (error) {
      setUser((current) => current?.id === claimantId
        ? {
            ...current,
            meritScore: previousScore,
            meritRating: previousRating,
            claimedMeritRewards: previousClaims,
          }
        : current);
      throw error;
    }

    setUser((current) => current?.id === claimantId
      ? {
          ...current,
          meritScore: result.meritScore,
          meritRating: result.meritRating,
          claimedMeritRewards: result.claimedMeritRewards,
        }
      : current);
    return result;
  };

  const loginWithQrProfile = async (uid: string) => {
    sessionStorage.setItem(QR_SESSION_STORAGE_KEY, uid);
    const requestVersion = ++profileLoadVersion.current;
    setUser(null);
    setLoading(true);
    try {
      return await loadProfileByUid(uid, requestVersion);
    } finally {
      if (requestVersion === profileLoadVersion.current) setLoading(false);
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    loading,
    login,
    loginWithGoogle,
    signup,
    logout,
    updateUser,
    claimMeritReward,
    loginWithQrProfile,
    ensureProtectedAccess,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
