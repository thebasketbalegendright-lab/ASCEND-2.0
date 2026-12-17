import { LocalAudioTrack, LocalVideoTrack, RoomEvent, type Participant, type Room } from 'livekit-client';
import { connectToLiveKitRoom, disconnectFromLiveKitRoom } from './livekit';
import { auth } from './firebase';
import { getSupabaseBrowserClient } from './supabase/client';

export type BroadcastOrientation = 'horizontal' | 'vertical';

export type LiveBroadcastState = {
  isLive: boolean;
  isStarting: boolean;
  title: string;
  orientation: BroadcastOrientation;
  stream: MediaStream | null;
  viewerCount: number;
};

export const LIVE_BROADCAST_ROOM_NAME = 'centura-parc-blacktop';
const idleState: LiveBroadcastState = {
  isLive: false,
  isStarting: false,
  title: '',
  orientation: 'horizontal',
  stream: null,
  viewerCount: 0,
};

let state = idleState;
let room: Room | null = null;
let liveKitTracks: MediaStreamTrack[] = [];
let presenceRoomName: string | null = null;
let startPromise: Promise<void> | null = null;
const listeners = new Set<(broadcast: LiveBroadcastState) => void>();

function isBroadcaster(participant: Participant) {
  try {
    const metadata = JSON.parse(participant.metadata) as { role?: unknown };
    return metadata.role === 'broadcaster';
  } catch {
    return false;
  }
}

function getViewerCount(activeRoom: Room) {
  return Math.max(
    0,
    [...activeRoom.remoteParticipants.values()].filter((participant) => !isBroadcaster(participant)).length,
  );
}

function publishState(nextState: LiveBroadcastState) {
  state = nextState;
  listeners.forEach((listener) => listener(state));
}

export function getLiveBroadcastErrorMessage(error: unknown, fallback: string) {
  if (typeof error === 'string' && error) return error;
  const message = error && typeof error === 'object' && 'message' in error
    ? error.message
    : undefined;
  if (typeof message === 'string' && message) return message;
  try {
    return JSON.stringify(error) || fallback;
  } catch {
    return fallback;
  }
}

async function setBroadcastPresence(isLive: boolean, roomName: string, title?: string, firebaseUid?: string) {
  try {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) throw new Error('Supabase is not configured.');
    const userId = isLive ? firebaseUid || auth.currentUser?.uid : undefined;
    if (isLive && !userId) throw new Error('You must be logged in to go live.');

    const result = isLive
      ? await supabase.from('active_broadcasts').insert(
          {
            user_id: userId,
            room_name: roomName,
            title: title || 'Live Run',
            is_live: true,
          },
        )
      : await supabase.from('active_broadcasts').update({ is_live: false }).eq('room_name', roomName);
    if (result.error) throw result.error;
  } catch (error) {
    console.error('Could not update Supabase active broadcast:', error);
    throw new Error(getLiveBroadcastErrorMessage(
      error,
      `Could not ${isLive ? 'publish' : 'update'} broadcast presence.`,
    ));
  }
}

export function getLiveBroadcastState() {
  return state;
}

export function subscribeToLiveBroadcast(listener: (broadcast: LiveBroadcastState) => void) {
  listeners.add(listener);
  listener(state);
  return () => {
    listeners.delete(listener);
  };
}

export function setLiveBroadcastOrientation(orientation: BroadcastOrientation) {
  if (!state.isLive && !state.isStarting) {
    publishState({ ...state, orientation });
  }
}

export function startLiveBroadcast(title: string, orientation: BroadcastOrientation): Promise<void> {
  if (state.isLive) return Promise.resolve();
  if (startPromise) return startPromise;
  const firebaseUser = auth.currentUser;
  if (!firebaseUser) return Promise.reject(new Error('You must be logged in to go live.'));

  startPromise = (async () => {
    publishState({ ...state, isStarting: true });
    let mediaStream: MediaStream | null = null;
    let connectedRoom: Room | null = null;
    const broadcastRoomName = `room-${Date.now()}`;
    let presencePublished = false;
    const streamTitle = title.trim() || 'Live Run';

    try {
      await setBroadcastPresence(true, broadcastRoomName, streamTitle, firebaseUser.uid);
      presencePublished = true;
      presenceRoomName = broadcastRoomName;

      const videoSize = orientation === 'horizontal'
        ? { width: { ideal: 1280 }, height: { ideal: 720 } }
        : { width: { ideal: 720 }, height: { ideal: 1280 } };
      mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { ...videoSize, facingMode: 'user' },
        audio: true,
      });

      try {
        connectedRoom = await connectToLiveKitRoom(LIVE_BROADCAST_ROOM_NAME);
        liveKitTracks = mediaStream.getTracks().map((track) => track.clone());
        await Promise.all(
          liveKitTracks.map((track) =>
            track.kind === 'video'
              ? connectedRoom!.localParticipant.publishTrack(new LocalVideoTrack(track))
              : connectedRoom!.localParticipant.publishTrack(new LocalAudioTrack(track)),
          ),
        );

        room = connectedRoom;
        const updateViewerCount = () => {
          if (room === connectedRoom) {
            publishState({ ...state, viewerCount: getViewerCount(connectedRoom!) });
          }
        };
        connectedRoom.on(RoomEvent.ParticipantConnected, updateViewerCount);
        connectedRoom.on(RoomEvent.ParticipantDisconnected, updateViewerCount);
        connectedRoom.on(RoomEvent.Reconnected, updateViewerCount);
        updateViewerCount();
        connectedRoom.on(RoomEvent.Disconnected, () => {
          if (room !== connectedRoom) return;
          room = null;
          publishState({ ...state, viewerCount: 0 });
          liveKitTracks.forEach((track) => track.stop());
          liveKitTracks = [];
          console.warn('LiveKit disconnected; local broadcast preview and presence remain active.');
        });
      } catch (liveKitError) {
        console.error('LiveKit is unavailable; continuing with local broadcast preview:', liveKitError);
        liveKitTracks.forEach((track) => track.stop());
        liveKitTracks = [];
        try {
          await disconnectFromLiveKitRoom(connectedRoom);
        } catch (disconnectError) {
          console.error('Could not disconnect the unavailable LiveKit room:', disconnectError);
        }
        connectedRoom = null;
      }

      publishState({
        isLive: true,
        isStarting: false,
        title: streamTitle,
        orientation,
        stream: mediaStream,
        viewerCount: connectedRoom ? getViewerCount(connectedRoom) : 0,
      });
    } catch (error) {
      mediaStream?.getTracks().forEach((track) => track.stop());
      if (presencePublished) {
        if (presenceRoomName === broadcastRoomName) presenceRoomName = null;
        try {
          await setBroadcastPresence(false, broadcastRoomName);
        } catch (presenceError) {
          console.error('Could not clear presence after broadcast startup failed:', presenceError);
        }
      }
      if (room === connectedRoom) room = null;
      liveKitTracks.forEach((track) => track.stop());
      liveKitTracks = [];
      try {
        await disconnectFromLiveKitRoom(connectedRoom);
      } catch (disconnectError) {
        console.error('Could not disconnect the LiveKit room after broadcast startup failed:', disconnectError);
      }
      publishState({ ...idleState, orientation });
      throw new Error(getLiveBroadcastErrorMessage(error, 'Could not connect the live broadcast.'));
    } finally {
      startPromise = null;
    }
  })();

  return startPromise;
}

export async function stopLiveBroadcast() {
  if (startPromise) await startPromise.catch(() => undefined);
  const activeRoom = room;
  const activeStream = state.stream;
  const activePresenceRoomName = presenceRoomName;
  const activeLiveKitTracks = liveKitTracks;
  const orientation = state.orientation;
  let presenceError: Error | null = null;

  if (activePresenceRoomName) {
    try {
      await setBroadcastPresence(false, activePresenceRoomName);
    } catch (error) {
      presenceError = new Error(getLiveBroadcastErrorMessage(error, 'Could not update broadcast presence.'));
    }
  }

  room = null;
  presenceRoomName = null;
  liveKitTracks = [];
  activeLiveKitTracks.forEach((track) => track.stop());
  activeStream?.getTracks().forEach((track) => track.stop());
  publishState({ ...idleState, orientation });
  try {
    await disconnectFromLiveKitRoom(activeRoom);
  } catch (error) {
    if (presenceError) console.error(presenceError.message);
    throw error;
  }
  if (presenceError) throw presenceError;
}
