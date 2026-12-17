import type { RealtimeChannel } from '@supabase/supabase-js';
import { getProtectedSupabaseClient } from './sessionBridge';
import { getSupabaseBrowserClient } from './client';

export type NetworkLeaderboardPlayer = {
  id: string;
  handle: string;
  merit_points: number;
  ap_balance: number;
  is_founder: boolean;
};

export type NetworkChallenge = {
  id: string;
  challenge_key: string;
  title: string;
  description: string;
  target_value: number;
  reward_ap: number;
  is_weekly: boolean;
};

export type UserChallengeProgress = {
  challenge_id: string;
  period_start: string;
  progress: number;
  completed: boolean;
  claimed_at: string | null;
};

export type StreamEmote = {
  id: string;
  stream_id: string;
  sender_id: string;
  receiver_id: string;
  emote_type: 'lockdown' | 'swish' | 'hype';
  ap_spent: number;
  created_at: string;
};

export async function fetchNetworkLeaderboard(limitNum = 10): Promise<NetworkLeaderboardPlayer[]> {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) throw new Error('Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');

  const { data, error } = await supabase.rpc('get_node_leaderboard', { limit_num: limitNum });
  if (error) throw new Error(`Leaderboard could not be loaded: ${error.message}`);
  return data ?? [];
}

export function subscribeToLeaderboard(onChange: () => void): () => void {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) return () => undefined;

  const channel = supabase
    .channel('network-leaderboard')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'profiles' }, onChange)
    .subscribe((status) => {
      if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
        console.error(`Leaderboard realtime subscription status: ${status}`);
      }
    });
  return () => void supabase.removeChannel(channel);
}

export async function sendStreamEmote(input: {
  streamId: string;
  recipientId: string;
  emoteType: StreamEmote['emote_type'];
  apCost: number;
}): Promise<string> {
  const supabase = await getProtectedSupabaseClient();
  const { data, error } = await supabase.rpc('send_stream_emote', {
    stream_id: input.streamId,
    recipient_id: input.recipientId,
    emote_type: input.emoteType,
    ap_cost: input.apCost,
  });
  if (error) throw new Error(`Emote could not be sent: ${error.message}`);
  return data;
}

export async function sendStreamEmoteToPlayer(input: {
  streamId: string;
  recipientFirebaseUid: string;
  emoteType: StreamEmote['emote_type'];
  apCost: number;
}): Promise<string> {
  const supabase = await getProtectedSupabaseClient();
  const { data: recipientId, error: lookupError } = await supabase.rpc('resolve_player_profile_id', {
    p_firebase_uid: input.recipientFirebaseUid,
  });
  if (lookupError) throw new Error(`Player profile could not be resolved: ${lookupError.message}`);
  if (!recipientId) throw new Error('That player does not have a live Supabase profile yet.');
  return sendStreamEmote({ ...input, recipientId });
}

export async function fetchChallenges(): Promise<NetworkChallenge[]> {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) throw new Error('Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');

  const { data, error } = await supabase
    .from('challenges')
    .select('id,challenge_key,title,description,target_value,reward_ap,is_weekly')
    .order('is_weekly', { ascending: true })
    .order('created_at', { ascending: true });
  if (error) throw new Error(`Challenges could not be loaded: ${error.message}`);
  return data ?? [];
}

export async function fetchUserChallengeProgress(): Promise<UserChallengeProgress[]> {
  const supabase = await getProtectedSupabaseClient();
  const { data: profileId, error: profileError } = await supabase.rpc('get_current_profile_id');
  if (profileError) throw new Error(`Supabase profile could not be loaded: ${profileError.message}`);
  if (!profileId) throw new Error('Supabase profile mapping is missing.');

  const { data, error } = await supabase
    .from('user_challenges')
    .select('challenge_id,period_start,progress,completed,claimed_at')
    .eq('user_id', profileId);
  if (error) throw new Error(`Challenge progress could not be loaded: ${error.message}`);
  return data ?? [];
}

export async function updateChallengeProgress(challengeId: string, progress: number): Promise<void> {
  const supabase = await getProtectedSupabaseClient();
  const { error } = await supabase.rpc('update_user_challenge_progress', {
    p_challenge_id: challengeId,
    p_progress: progress,
  });
  if (error) throw new Error(`Challenge progress could not be saved: ${error.message}`);
}

export async function claimChallenge(challengeId: string): Promise<number> {
  const supabase = await getProtectedSupabaseClient();
  const { data, error } = await supabase.rpc('claim_user_challenge', { p_challenge_id: challengeId });
  if (error) throw new Error(`Challenge reward could not be claimed: ${error.message}`);
  return data;
}

export function subscribeToUserChallengeProgress(
  onChange: () => void,
  onError: (error: Error) => void,
): () => void {
  let active = true;
  let client: Awaited<ReturnType<typeof getProtectedSupabaseClient>> | undefined;
  let channel: RealtimeChannel | undefined;

  void getProtectedSupabaseClient().then(async (supabase) => {
    const { data: profileId, error } = await supabase.rpc('get_current_profile_id');
    if (error) throw new Error(`Challenge subscription could not be started: ${error.message}`);
    if (!profileId) throw new Error('Supabase profile mapping is missing.');
    if (!active) return;

    client = supabase;
    channel = supabase
      .channel(`user-challenges:${profileId}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'user_challenges', filter: `user_id=eq.${profileId}` },
        onChange,
      )
      .subscribe((status) => {
        if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          onError(new Error(`Challenge realtime subscription status: ${status}`));
        }
      });
  }).catch((error: unknown) => {
    if (active) onError(error instanceof Error ? error : new Error('Challenge subscription could not be started.'));
  });

  return () => {
    active = false;
    if (client && channel) void client.removeChannel(channel);
  };
}

export function subscribeToStreamEmotes(
  streamId: string,
  onEmote: (emote: StreamEmote) => void,
  onStatus: (status: string) => void,
): () => void {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) {
    onStatus('unavailable');
    return () => undefined;
  }

  let active = true;
  const channel: RealtimeChannel = supabase
    .channel(`stream-emotes:${streamId}`)
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'stream_emotes',
        filter: `stream_id=eq.${streamId}`,
      },
      (payload) => {
        if (active) onEmote(payload.new as StreamEmote);
      },
    )
    .subscribe((status) => {
      if (!active) return;
      onStatus(status === 'SUBSCRIBED' ? 'live' : status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' ? 'unavailable' : 'connecting');
    });

  return () => {
    active = false;
    void supabase.removeChannel(channel);
  };
}

export async function fetchProfileHandle(profileId: string): Promise<string | null> {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) return null;
  const { data, error } = await supabase.from('profiles').select('handle').eq('id', profileId).maybeSingle();
  if (error) {
    console.error('Unable to load the emote sender handle:', error.message);
    return null;
  }
  return data?.handle ?? null;
}
