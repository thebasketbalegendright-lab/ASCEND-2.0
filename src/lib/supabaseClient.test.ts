import { afterEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  createClient: vi.fn((
    _url: string,
    _key: string,
    options: {
      accessToken: () => Promise<string | null>;
      auth: {
        persistSession: boolean;
        autoRefreshToken: boolean;
        detectSessionInUrl: boolean;
      };
    },
  ) => options),
  firebaseAuth: {
    currentUser: null as { getIdToken: () => Promise<string> } | null,
  },
}));

vi.mock('@supabase/supabase-js', () => ({ createClient: mocks.createClient }));
vi.mock('./firebase', () => ({ auth: mocks.firebaseAuth }));

afterEach(() => {
  vi.resetModules();
  vi.unstubAllEnvs();
  vi.clearAllMocks();
  mocks.firebaseAuth.currentUser = null;
});

describe('Firebase-backed Supabase client', () => {
  it('uses the current Firebase ID token without creating a persisted Supabase session', async () => {
    vi.stubEnv('VITE_SUPABASE_URL', 'https://test-project.supabase.co');
    vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'test-anon-key');
    const getIdToken = vi.fn().mockResolvedValue('firebase-id-token');
    mocks.firebaseAuth.currentUser = { getIdToken };

    const { getSupabaseBrowserClient } = await import('./supabaseClient');
    const client = getSupabaseBrowserClient();
    const options = mocks.createClient.mock.calls[0][2];

    expect(client).not.toBeNull();
    expect(options.auth).toEqual({
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    });
    expect(await options.accessToken()).toBe('firebase-id-token');
    expect(getIdToken).toHaveBeenCalledTimes(1);

    mocks.firebaseAuth.currentUser = null;
    expect(await options.accessToken()).toBeNull();
    expect(getSupabaseBrowserClient()).toBe(client);
    expect(mocks.createClient).toHaveBeenCalledTimes(1);
  });
});
