import type { RealtimeChannel } from '@supabase/supabase-js';
import { getDeviceFingerprint } from '../deviceFingerprint';
import { getProtectedSupabaseClient } from './sessionBridge';

export const CENTURA_NODE_ID = 'centura-parc';
export const COURT_LOBBY_CAPACITY = 10;

export type CourtLobbyRole = 'fan' | 'player';
export type CourtCheckIn = {
  id: string;
  node_id: string;
  user_id: string;
  role: CourtLobbyRole;
  created_at: string;
};

export type QueueConnectionStatus = 'connecting' | 'live' | 'unavailable';

export async function fetchNodeCheckIns(nodeId = CENTURA_NODE_ID): Promise<CourtCheckIn[]> {
  const supabase = await getProtectedSupabaseClient();

  const { data, error } = await supabase
    .from('check_ins')
    .select('id,node_id,user_id,role,created_at')
    .eq('node_id', nodeId)
    .order('created_at', { ascending: true });

  if (error) throw error;
  return (data ?? []) as CourtCheckIn[];
}

export async function createCourtCheckIn(input: {
  nodeId?: string;
  role: CourtLobbyRole;
}): Promise<void> {
  const supabase = await getProtectedSupabaseClient();
  const position = await getLivePosition();
  const { error } = await supabase.rpc('rpc_check_in', {
    p_node_id: input.nodeId ?? CENTURA_NODE_ID,
    p_role: input.role,
    p_lat: position.coords.latitude,
    p_lng: position.coords.longitude,
    p_accuracy: position.coords.accuracy,
    p_device_id: getDeviceFingerprint(),
  });
  if (error?.code === '23505') {
    throw new Error('You are already checked into this court lobby.');
  }
  if (error) throw error;
}

export async function leaveCourtCheckIn(input: {
  nodeId?: string;
}): Promise<void> {
  const supabase = await getProtectedSupabaseClient();
  const { error } = await supabase.rpc('rpc_leave_node', {
    p_node_id: input.nodeId ?? CENTURA_NODE_ID,
  });

  if (error) throw error;
}

export function subscribeToNodeCheckIns(
  onCheckIns: (records: CourtCheckIn[]) => void,
  onStatus: (status: QueueConnectionStatus) => void,
  nodeId = CENTURA_NODE_ID,
): () => void {
  let channel: RealtimeChannel | undefined;
  let active = true;
  const refresh = async () => {
    try {
      const records = await fetchNodeCheckIns(nodeId);
      if (active) onCheckIns(records);
    } catch {
      if (active) onStatus('unavailable');
    }
  };

  onStatus('connecting');
  void getProtectedSupabaseClient().then((supabase) => {
    if (!active) return;
    void refresh();
    channel = supabase
      .channel(`court-lobby:${nodeId}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'check_ins', filter: `node_id=eq.${nodeId}` },
        () => void refresh(),
      )
      .subscribe((status) => {
        if (!active) return;
        if (status === 'SUBSCRIBED') onStatus('live');
        if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') onStatus('unavailable');
      });
  }).catch(() => {
    if (active) onStatus('unavailable');
  });

  return () => {
    active = false;
    if (channel) void getProtectedSupabaseClient().then((client) => client.removeChannel(channel!));
  };
}

function getLivePosition(): Promise<GeolocationPosition> {
  if (!navigator.geolocation) {
    return Promise.reject(new Error('Location services are required for verified court check-in.'));
  }
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, (error) => {
      const message = error.code === error.PERMISSION_DENIED
        ? 'Allow precise location access to verify that you are at the court.'
        : 'Your live location could not be verified. Move outdoors and try again.';
      reject(new Error(message));
    }, { enableHighAccuracy: true, timeout: 15_000, maximumAge: 0 });
  });
}

export async function submitMatchStat(input: {
  nodeId?: string;
  subjectPlayerId: string;
  statLine: Record<string, number>;
  apAwarded: number;
}) {
  const supabase = await getProtectedSupabaseClient();
  const { data, error } = await supabase.rpc('rpc_submit_match_stat', {
    p_node_id: input.nodeId ?? CENTURA_NODE_ID,
    p_subject_player_id: input.subjectPlayerId,
    p_stat_line: input.statLine,
    p_ap_awarded: input.apAwarded,
  });
  if (error) throw new Error(error.message || 'Verified match stats could not be submitted.');
  return data;
}