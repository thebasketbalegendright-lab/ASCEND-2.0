import { auth } from '@/lib/firebase';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';

export type ActiveVoiceRoom = {
  id: string;
  user_id: string;
  room_name: string;
  title: string;
  topic: string;
  host_name: string;
  host_avatar_url: string | null;
  is_live: boolean;
  created_at: string;
  last_heartbeat_at: string;
};

type VoiceRoomResponse = {
  room: ActiveVoiceRoom;
  token: string;
};

type TokenResponse = { token: string };

async function invokeVoiceRoomFunction<T>(body: Record<string, unknown>): Promise<T> {
  const firebaseUser = auth.currentUser;
  if (!firebaseUser) throw new Error('Sign in to use live voice rooms.');
  const supabase = getSupabaseBrowserClient();
  if (!supabase) throw new Error('Supabase is not configured.');

  const firebaseToken = await firebaseUser.getIdToken();
  const { data, error } = await supabase.functions.invoke<T>('livekit-voice-room', {
    body,
    headers: { Authorization: `Bearer ${firebaseToken}` },
  });
  if (error) throw new Error(error.message);
  if (!data) throw new Error('The voice room service returned an empty response.');
  return data;
}

function assertToken(value: TokenResponse) {
  if (typeof value.token !== 'string' || !value.token) {
    throw new Error('The voice room service returned an invalid access token.');
  }
  return value.token;
}

export async function getLiveKitAccessToken(roomName: string) {
  const response = await invokeVoiceRoomFunction<TokenResponse>({ action: 'token', roomName });
  return assertToken(response);
}

export async function createLiveVoiceRoom(input: {
  title: string;
  topic: string;
  hostName: string;
  hostAvatarUrl?: string | null;
}) {
  const response = await invokeVoiceRoomFunction<VoiceRoomResponse>({
    action: 'create',
    ...input,
  });
  if (!response.room || typeof response.room.room_name !== 'string') {
    throw new Error('The voice room service returned invalid room details.');
  }
  return { room: response.room, token: assertToken(response) };
}

export async function joinLiveVoiceRoom(roomName: string) {
  const response = await invokeVoiceRoomFunction<TokenResponse>({ action: 'join', roomName });
  return assertToken(response);
}

export async function heartbeatLiveVoiceRoom(roomName: string) {
  await invokeVoiceRoomFunction<{ ok: true }>({ action: 'heartbeat', roomName });
}

export async function closeLiveVoiceRoom(roomName: string) {
  await invokeVoiceRoomFunction<{ ok: true }>({ action: 'close', roomName });
}

export async function fetchActiveVoiceRooms(): Promise<ActiveVoiceRoom[]> {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) throw new Error('Supabase is not configured.');
  const activeSince = new Date(Date.now() - 2 * 60_000).toISOString();
  const { data, error } = await supabase
    .from('active_voice_rooms')
    .select('id,user_id,room_name,title,topic,host_name,host_avatar_url,is_live,created_at,last_heartbeat_at')
    .eq('is_live', true)
    .gte('last_heartbeat_at', activeSince)
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as ActiveVoiceRoom[];
}
