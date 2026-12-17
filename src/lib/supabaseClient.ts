import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { auth } from './firebase';

let browserClient: SupabaseClient | null | undefined;

/**
 * Initializes and returns a singleton Supabase browser client.
 * Safe against missing or invalid URL environment variables.
 */
export function getSupabaseBrowserClient(): SupabaseClient | null {
  if (browserClient !== undefined) return browserClient;

  const url = import.meta.env.VITE_SUPABASE_URL;
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    browserClient = null;
    return browserClient;
  }

  try {
    const parsedUrl = new URL(url);
    if (parsedUrl.protocol !== 'https:' && parsedUrl.protocol !== 'http:') {
      browserClient = null;
      return browserClient;
    }

    browserClient = createClient(url, anonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
      accessToken: async () => {
        const firebaseUser = auth.currentUser;
        return firebaseUser ? firebaseUser.getIdToken() : null;
      },
    });
  } catch {
    console.error('Supabase is disabled because its project URL is invalid.');
    browserClient = null;
  }
  return browserClient;
}

/**
 * Singleton instance export for direct imports:
 * `import { supabase } from '@/lib/supabaseClient';`
 */
export const supabase = getSupabaseBrowserClient();

/**
 * Helper: Fetch current authenticated user session
 */
export async function getActiveSession() {
  const client = getSupabaseBrowserClient();
  if (!client) return null;

  const { data, error } = await client.auth.getSession();
  if (error) {
    console.error('Error fetching Supabase session:', error.message);
    return null;
  }
  return data.session;
}

/**
 * Helper: Log biomechanical shot telemetry data directly to Supabase
 */
export async function logShotTelemetry(telemetryData: {
  userId?: string;
  shotArc: number;
  releaseTime: number;
  isMade: boolean;
  courtPositionX: number;
  courtPositionY: number;
}) {
  const client = getSupabaseBrowserClient();
  if (!client) return { success: false, error: 'Supabase client unavailable' };

  const { data, error } = await client
    .from('telemetry_logs')
    .insert([telemetryData])
    .select();

  if (error) {
    console.error('Failed to log telemetry:', error.message);
    return { success: false, error: error.message };
  }

  return { success: true, data };
}

/**
 * Helper: Award or claim Founders Badge for early adopters
 */
export async function claimFoundersBadge(userId: string) {
  const client = getSupabaseBrowserClient();
  if (!client) return { success: false, error: 'Supabase client unavailable' };

  const { data, error } = await client
    .from('user_badges')
    .insert([
      {
        user_id: userId,
        badge_type: 'FOUNDERS_BADGE',
        claimed_at: new Date().toISOString(),
        tier: 'GENESIS_2.0',
      },
    ])
    .select();

  if (error) {
    console.error('Error claiming Founders Badge:', error.message);
    return { success: false, error: error.message };
  }

  return { success: true, data };
}
