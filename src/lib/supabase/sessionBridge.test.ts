import { describe, expect, it, vi } from 'vitest';
import type { User as FirebaseUser } from 'firebase/auth';

const mocks = vi.hoisted(() => ({
  getSupabaseBrowserClient: vi.fn(),
}));

vi.mock('./client', () => ({
  getSupabaseBrowserClient: mocks.getSupabaseBrowserClient,
}));
vi.mock('../firebase', () => ({ auth: {} }));

describe('syncFirebaseUserToSupabase', () => {
  it('upserts the provisioned profile without signing in to Supabase', async () => {
    const upsert = vi.fn().mockResolvedValue({ error: null });
    const signInWithIdToken = vi.fn();
    const from = vi.fn(() => ({ upsert }));
    mocks.getSupabaseBrowserClient.mockReturnValue({
      auth: { signInWithIdToken },
      from,
    });

    const firebaseUser = {
      uid: 'firebase-user-id',
      displayName: 'Firebase User',
      email: 'firebase@example.com',
    } as FirebaseUser;

    const { syncFirebaseUserToSupabase } = await import('./sessionBridge');
    const profileId = await syncFirebaseUserToSupabase(firebaseUser, {
      fullName: 'Supabase User',
      role: 'ascender',
      favoritePlaystyle: 'Sharpshooter',
      supabaseUserId: '11111111-1111-4111-8111-111111111111',
    });

    expect(profileId).toBe('11111111-1111-4111-8111-111111111111');
    expect(signInWithIdToken).not.toHaveBeenCalled();
    expect(from).toHaveBeenNthCalledWith(1, 'profiles');
    expect(upsert).toHaveBeenNthCalledWith(1, {
      id: '11111111-1111-4111-8111-111111111111',
      handle: 'Supabase User',
      role: 'player',
      playstyle: 'Sharpshooter',
    }, { onConflict: 'id' });
    expect(from).toHaveBeenNthCalledWith(2, 'firebase_profile_mappings');
    expect(upsert).toHaveBeenNthCalledWith(2, {
      firebase_uid: 'firebase-user-id',
      profile_id: '11111111-1111-4111-8111-111111111111',
    }, { onConflict: 'firebase_uid' });
  });
});
