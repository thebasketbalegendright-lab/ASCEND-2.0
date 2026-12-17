import type { SupabaseClient } from '@supabase/supabase-js';
import { auth } from '../firebase';
import { getSupabaseBrowserClient } from './client';
import type { User as FirebaseUser } from 'firebase/auth';

export async function getProtectedSupabaseClient(): Promise<SupabaseClient> {
  if (!auth.currentUser) throw new Error('Sign in with Firebase before accessing protected Supabase data.');
  const supabase = getSupabaseBrowserClient();
  if (!supabase) throw new Error('Supabase is not configured.');
  return supabase;
}

export async function syncFirebaseUserToSupabase(
  firebaseUser: FirebaseUser,
  profile: {
    handle?: string;
    fullName?: string;
    role?: unknown;
    favoritePlaystyle?: string;
    archetype?: string;
    supabaseUserId?: string;
  },
): Promise<string> {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) throw new Error('Supabase is not configured.');

  const supabaseUserId = profile.supabaseUserId;
  if (!supabaseUserId) throw new Error('Supabase profile provisioning is missing.');

  const role = profile.role === 'ascender' || profile.role === 'player' ? 'player' : 'fan';
  const { error: profileError } = await supabase
    .from('profiles')
    .upsert({
      id: supabaseUserId,
      handle: profile.handle || profile.fullName || firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'UBA Member',
      role,
      playstyle: profile.favoritePlaystyle || profile.archetype || null,
    }, { onConflict: 'id' });
  if (profileError) throw profileError;

  const { error: mappingError } = await supabase
    .from('firebase_profile_mappings')
    .upsert({
      firebase_uid: firebaseUser.uid,
      profile_id: supabaseUserId,
    }, { onConflict: 'firebase_uid' });
  if (mappingError) throw mappingError;

  return supabaseUserId;
}