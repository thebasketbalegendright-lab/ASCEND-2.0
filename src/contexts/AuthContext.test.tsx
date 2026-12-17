// @vitest-environment jsdom
import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  createUserWithEmailAndPassword: vi.fn(),
  signInWithPopup: vi.fn(),
  signInWithEmailAndPassword: vi.fn(),
  setCustomParameters: vi.fn(),
  onAuthStateChanged: vi.fn(() => () => {}),
  doc: vi.fn((_database: unknown, ...segments: string[]) => segments.join('/')),
  getDoc: vi.fn(),
  runTransaction: vi.fn(),
  setDoc: vi.fn(),
  transactionSet: vi.fn(),
  emailForSignIn: vi.fn(),
  claimMeritRewardProtected: vi.fn(),
  completeProtectedRegistration: vi.fn(),
  syncFirebaseUserToSupabase: vi.fn(),
  savedProfile: null as Record<string, unknown> | null,
}));

vi.mock('firebase/auth', () => ({
  createUserWithEmailAndPassword: mocks.createUserWithEmailAndPassword,
  GoogleAuthProvider: class {
    setCustomParameters = mocks.setCustomParameters;
  },
  onAuthStateChanged: mocks.onAuthStateChanged,
  signInWithEmailAndPassword: mocks.signInWithEmailAndPassword,
  signInWithPopup: mocks.signInWithPopup,
  signOut: vi.fn(),
}));

vi.mock('firebase/firestore', () => ({
  doc: mocks.doc,
  getDoc: mocks.getDoc,
  runTransaction: mocks.runTransaction,
  setDoc: mocks.setDoc,
}));

vi.mock('../lib/firebase', () => ({
  auth: { currentUser: null },
  db: {},
}));
vi.mock('@/lib/analytics', () => ({ trackEvent: vi.fn() }));
vi.mock('@/lib/checkins', () => ({ seedDatabaseIfEmpty: vi.fn() }));
vi.mock('@/lib/authIdentifier', () => ({ emailForSignIn: mocks.emailForSignIn }));
vi.mock('@/lib/protectedFunctions', () => ({
  claimMeritReward: mocks.claimMeritRewardProtected,
  completeProtectedRegistration: mocks.completeProtectedRegistration,
}));
vi.mock('@/lib/deviceFingerprint', () => ({ getDeviceFingerprint: vi.fn(() => 'trusted-device-1') }));
vi.mock('../lib/supabase/sessionBridge', () => ({
  syncFirebaseUserToSupabase: mocks.syncFirebaseUserToSupabase,
}));

import { AuthProvider, useAuth } from './AuthContext';

afterEach(cleanup);

function GoogleSignInHarness() {
  const { loginWithGoogle } = useAuth();
  const [result, setResult] = React.useState('');

  return (
    <>
      <button
        type="button"
        onClick={() => void loginWithGoogle('ascendite').then((profile) => {
          setResult(`${profile.role}:${profile.userType}:${profile.username}:${profile.supabaseUserId}`);
        })}
      >
        Sign in with Google
      </button>
      <p>{result}</p>
    </>
  );
}

function EmailSignInHarness() {
  const { login, user } = useAuth();

  return (
    <>
      <button
        type="button"
        onClick={() => void login('legacy-fan', 'password123', 'ascendite')}
      >
        Sign in as fan
      </button>
      <p data-testid="account-state">{user ? `${user.role}:${user.userType}:${user.username}` : 'signed out'}</p>
    </>
  );
}

function FanRegistrationHarness() {
  const { signup } = useAuth();
  const [result, setResult] = React.useState('');

  return (
    <>
      <button
        type="button"
        onClick={() => void signup({
          email: 'new-fan@fans.uba.local',
          password: 'password123',
          fullName: 'New Fan',
          role: 'ascendite',
          userType: 'player',
        }).then((profile) => setResult(`${profile.role}:${profile.userType}`))}
      >
        Register fan
      </button>
      <p>{result}</p>
    </>
  );
}

function MeritClaimHarness() {
  const { login, claimMeritReward, user } = useAuth();

  return (
    <>
      <button
        type="button"
        onClick={() => void login('merit-player', 'password123', 'ascender')}
      >
        Sign in as Merit player
      </button>
      <button
        type="button"
        onClick={() => void claimMeritReward('merit_objective_sportsmanship_endorsements', 5, 48)}
      >
        Claim Merit
      </button>
      <p data-testid="merit-account-state">
        {user
          ? `${user.role}:${user.meritScore ?? ''}:${user.meritRating ?? ''}:${user.claimedMeritRewards?.join(',') || ''}`
          : 'signed out'}
      </p>
    </>
  );
}

describe('Google account profiles', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.savedProfile = null;
    mocks.syncFirebaseUserToSupabase.mockResolvedValue('supabase-profile-1');
    mocks.onAuthStateChanged.mockImplementation(() => () => {});
    mocks.getDoc.mockImplementation(async () => ({
      exists: () => mocks.savedProfile !== null,
      data: () => mocks.savedProfile,
    }));
    mocks.runTransaction.mockImplementation(async (_database, callback) => callback({
      get: async () => ({ exists: () => false }),
      set: (_reference: string, profile: Record<string, unknown>) => {
        mocks.savedProfile = profile;
        mocks.transactionSet(_reference, profile);
      },
    }));
  });

  it('creates a first-time Google profile with the selected role and display-name username', async () => {
    const firebaseUser = {
      uid: 'google-player-1',
      email: 'maya@example.com',
      displayName: 'Maya Rivera',
      providerData: [{ providerId: 'google.com' }],
      getIdTokenResult: vi.fn().mockResolvedValue({ claims: { deviceId: 'trusted-device-1', role: 'authenticated' } }),
    };
    mocks.signInWithPopup.mockResolvedValue({ user: firebaseUser });

    render(
      <AuthProvider>
        <GoogleSignInHarness />
      </AuthProvider>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Sign in with Google' }));

    await waitFor(() => {
      expect(screen.getByText('ascendite:fan:Maya Rivera:supabase-profile-1')).toBeTruthy();
    });
    expect(mocks.syncFirebaseUserToSupabase).toHaveBeenCalledWith(
      firebaseUser,
      expect.objectContaining({ uid: 'google-player-1', role: 'ascendite' }),
    );
    expect(mocks.completeProtectedRegistration).not.toHaveBeenCalled();
    expect(mocks.setCustomParameters).toHaveBeenCalledWith({ prompt: 'select_account' });
    expect(mocks.transactionSet).toHaveBeenCalledWith('users/google-player-1', expect.objectContaining({
      role: 'ascendite',
      userType: 'fan',
      fullName: 'Maya Rivera',
      username: 'Maya Rivera',
    }));
  });

  it('uses an existing Google profile without replacing its role or account data', async () => {
    mocks.savedProfile = {
      uid: 'google-existing-1',
      email: 'alex@example.com',
      fullName: 'Alex Existing',
      username: 'alex-court',
      role: 'ascender',
      userType: 'player',
      supabaseUserId: 'existing-supabase-profile',
      supabaseProfileSynced: true,
      createdAt: '2026-01-01T00:00:00.000Z',
    };
    mocks.runTransaction.mockImplementation(async (_database, callback) => callback({
      get: async () => ({ exists: () => true }),
      set: mocks.transactionSet,
    }));
    mocks.signInWithPopup.mockResolvedValue({
      user: {
        uid: 'google-existing-1',
        email: 'alex@example.com',
        displayName: 'Alex Google',
        providerData: [{ providerId: 'google.com' }],
        getIdTokenResult: vi.fn().mockResolvedValue({ claims: { deviceId: 'trusted-device-1', role: 'authenticated' } }),
      },
    });

    render(
      <AuthProvider>
        <GoogleSignInHarness />
      </AuthProvider>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Sign in with Google' }));

    await waitFor(() => {
      expect(screen.getByText('ascender:player:alex-court:existing-supabase-profile')).toBeTruthy();
    });
    expect(mocks.syncFirebaseUserToSupabase).not.toHaveBeenCalled();
    expect(mocks.transactionSet).not.toHaveBeenCalled();
    expect(mocks.savedProfile).toMatchObject({
      fullName: 'Alex Existing',
      role: 'ascender',
      userType: 'player',
    });
  });

  it('syncs directly to Supabase without completing trusted-device registration', async () => {
    const getIdToken = vi.fn().mockResolvedValue('refreshed-firebase-token');
    const firebaseUser = {
      uid: 'google-role-claim-1',
      email: 'new@example.com',
      displayName: 'New Player',
      providerData: [{ providerId: 'google.com' }],
      getIdToken,
      getIdTokenResult: vi.fn().mockResolvedValue({ claims: { deviceId: 'existing-device-123' } }),
    };
    mocks.signInWithPopup.mockResolvedValue({
      user: firebaseUser,
    });

    render(
      <AuthProvider>
        <GoogleSignInHarness />
      </AuthProvider>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Sign in with Google' }));

    await waitFor(() => {
      expect(screen.getByText('ascendite:fan:New Player:supabase-profile-1')).toBeTruthy();
    });
    expect(mocks.syncFirebaseUserToSupabase).toHaveBeenCalledWith(
      firebaseUser,
      expect.objectContaining({ uid: 'google-role-claim-1', role: 'ascendite' }),
    );
    expect(mocks.completeProtectedRegistration).not.toHaveBeenCalled();
    expect(getIdToken).not.toHaveBeenCalled();
  });
});

describe('password account profiles', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.savedProfile = null;
    mocks.syncFirebaseUserToSupabase.mockResolvedValue('supabase-profile-1');
    mocks.emailForSignIn.mockImplementation((identifier: string, role: string) =>
      identifier.includes('@') ? identifier : `${identifier}@${role === 'ascendite' ? 'fans' : 'players'}.uba.local`,
    );
    mocks.onAuthStateChanged.mockImplementation(() => () => {});
    mocks.getDoc.mockImplementation(async () => ({
      exists: () => mocks.savedProfile !== null,
      data: () => mocks.savedProfile,
    }));
    mocks.runTransaction.mockImplementation(async (_database, callback) => callback({
      get: async () => ({ exists: () => false }),
      set: (_reference: string, profile: Record<string, unknown>) => {
        mocks.savedProfile = profile;
        mocks.transactionSet(_reference, profile);
      },
    }));
  });

  it('creates a missing fan profile with the selected role and fan defaults', async () => {
    mocks.signInWithEmailAndPassword.mockResolvedValue({
      user: {
        uid: 'legacy-fan-1',
        email: 'legacy-fan@fans.uba.local',
        displayName: null,
        providerData: [{ providerId: 'password' }],
        getIdToken: vi.fn().mockResolvedValue('refreshed-firebase-token'),
        getIdTokenResult: vi.fn().mockResolvedValue({ claims: {} }),
      },
    });

    render(
      <AuthProvider>
        <EmailSignInHarness />
      </AuthProvider>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Sign in as fan' }));

    await waitFor(() => {
      expect(screen.getByTestId('account-state').textContent).toBe('ascendite:fan:legacy-fan');
    });
    expect(mocks.signInWithEmailAndPassword).toHaveBeenCalledWith(
      expect.anything(),
      'legacy-fan@fans.uba.local',
      'password123',
    );
    expect(mocks.completeProtectedRegistration).toHaveBeenCalledWith('trusted-device-1');
    expect(mocks.transactionSet).toHaveBeenCalledWith('users/legacy-fan-1', expect.objectContaining({
      role: 'ascendite',
      userType: 'fan',
      fanPoints: 0,
      fanPointAwardKeys: [],
    }));
    expect(mocks.setDoc).not.toHaveBeenCalledWith('playerDirectory/legacy-fan-1', expect.anything(), expect.anything());
  });

  it('creates fan registrations with the role-consistent fan user type', async () => {
    const firebaseUser = {
      uid: 'new-fan-1',
      email: 'new-fan@fans.uba.local',
      displayName: 'New Fan',
      getIdToken: vi.fn().mockResolvedValue('refreshed-token'),
      getIdTokenResult: vi.fn().mockResolvedValue({ claims: { deviceId: 'trusted-device-1', role: 'authenticated' } }),
    };
    mocks.createUserWithEmailAndPassword.mockResolvedValue({ user: firebaseUser });
    mocks.setDoc.mockImplementation(async (reference: string, profile: Record<string, unknown>) => {
      if (reference === 'users/new-fan-1') mocks.savedProfile = profile;
    });

    render(
      <AuthProvider>
        <FanRegistrationHarness />
      </AuthProvider>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Register fan' }));

    await waitFor(() => {
      expect(screen.getByText('ascendite:fan')).toBeTruthy();
    });
    expect(mocks.setDoc).toHaveBeenCalledWith('users/new-fan-1', expect.objectContaining({
      role: 'ascendite',
      userType: 'fan',
      fanPoints: 0,
      fanPointAwardKeys: [],
    }));
  });

  it('updates shared auth profile state after a Merit reward is claimed', async () => {
    const firebaseUser = {
      uid: 'merit-player-1',
      email: 'merit-player@players.uba.local',
      displayName: 'Merit Player',
      providerData: [{ providerId: 'password' }],
      getIdTokenResult: vi.fn().mockResolvedValue({ claims: { deviceId: 'trusted-device-1', role: 'authenticated' } }),
    };
    mocks.signInWithEmailAndPassword.mockResolvedValue({ user: firebaseUser });
    mocks.claimMeritRewardProtected.mockResolvedValue({
      meritScore: 53,
      meritRating: 'ESTABLISHED',
      claimedMeritRewards: ['merit_objective_sportsmanship_endorsements'],
      alreadyClaimed: false,
      leaderboardSyncPending: false,
    });

    render(
      <AuthProvider>
        <MeritClaimHarness />
      </AuthProvider>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Sign in as Merit player' }));
    await waitFor(() => {
      expect(screen.getByTestId('merit-account-state').textContent).toBe('ascender:::');
    });
    fireEvent.click(screen.getByRole('button', { name: 'Claim Merit' }));

    await waitFor(() => {
      expect(screen.getByTestId('merit-account-state').textContent)
        .toBe('ascender:53:ESTABLISHED:merit_objective_sportsmanship_endorsements');
    });
    expect(mocks.claimMeritRewardProtected).toHaveBeenCalledWith(
      'merit_objective_sportsmanship_endorsements',
    );
  });
});
