import { useEffect, useRef, useState } from 'react';
import { Headphones, LoaderCircle, Mic, MicOff, Users, X } from 'lucide-react';
import { createLocalAudioTrack, RoomEvent, Track, type LocalAudioTrack, type Room } from 'livekit-client';
import type { RealtimeChannel } from '@supabase/supabase-js';
import { useAuth } from '@/contexts/AuthContext';
import { auth } from '@/lib/firebase';
import { closeLiveVoiceRoom, heartbeatLiveVoiceRoom, type ActiveVoiceRoom } from '@/lib/liveVoiceRooms';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import { connectToLiveKitRoom, disconnectFromLiveKitRoom } from '@/lib/livekit';

type Props = {
  room: ActiveVoiceRoom;
  accessToken: string;
  isHost: boolean;
  onClose: () => void;
};

export function CommunityVoiceRoomSession({ room, accessToken, isHost, onClose }: Props) {
  const { user } = useAuth();
  const [isConnecting, setIsConnecting] = useState(true);
  const [isConnected, setIsConnected] = useState(false);
  const [isMicEnabled, setIsMicEnabled] = useState(false);
  const [participantCount, setParticipantCount] = useState(1);
  const [error, setError] = useState('');
  const audioTarget = useRef<HTMLDivElement>(null);
  const liveKitRoom = useRef<Room | null>(null);
  const presenceChannel = useRef<RealtimeChannel | null>(null);
  const microphone = useRef<LocalAudioTrack | null>(null);
  const hostRoomClosed = useRef(false);
  const onCloseRef = useRef(onClose);
  const displayName = user?.username || user?.fullName || 'UBA Player';
  const userId = auth.currentUser?.uid || user?.id || 'unknown';
  const avatarUrl = auth.currentUser?.photoURL || undefined;

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    let disposed = false;
    let heartbeatTimer: number | undefined;
    const connectedRoomPromise = connectToLiveKitRoom(room.room_name, accessToken);

    void connectedRoomPromise.then((connectedRoom) => {
      if (disposed) {
        void disconnectFromLiveKitRoom(connectedRoom);
        return;
      }

      liveKitRoom.current = connectedRoom;
      connectedRoom.on(RoomEvent.ParticipantConnected, () => {
        setParticipantCount(connectedRoom.remoteParticipants.size + 1);
      });
      connectedRoom.on(RoomEvent.ParticipantDisconnected, () => {
        setParticipantCount(connectedRoom.remoteParticipants.size + 1);
      });
      connectedRoom.on(RoomEvent.TrackSubscribed, (track) => {
        if (track.kind !== Track.Kind.Audio || !audioTarget.current) return;
        const element = track.attach();
        element.setAttribute('data-community-voice-audio', 'true');
        audioTarget.current.appendChild(element);
      });
      connectedRoom.on(RoomEvent.TrackUnsubscribed, (track) => {
        track.detach().forEach((element) => element.remove());
      });
      connectedRoom.on(RoomEvent.Disconnected, () => {
        if (disposed) return;
        setIsConnected(false);
        setError('The voice room connection was interrupted.');
        if (isHost) {
          hostRoomClosed.current = true;
          void closeLiveVoiceRoom(room.room_name).catch((closeError: unknown) => {
            console.error('Could not close the disconnected voice room:', closeError);
          });
          onCloseRef.current();
        }
      });

      setParticipantCount(connectedRoom.remoteParticipants.size + 1);
      setIsConnected(true);
      const supabase = getSupabaseBrowserClient();
      if (supabase) {
        const channel = supabase.channel(`voice-room-${room.room_name}`, {
          config: { presence: { key: `${userId}:${crypto.randomUUID()}` } },
        });
        presenceChannel.current = channel;
        channel.subscribe((status) => {
          if (status === 'SUBSCRIBED') {
            void channel.track({
              userId,
              displayName,
              avatarUrl,
              role: 'listener',
            }).catch((presenceError: unknown) => {
              console.error('Could not publish voice room presence:', presenceError);
              setError('Connected, but voice room presence could not be updated.');
            });
          } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
            setError('Connected, but voice room presence could not be updated.');
          }
        });
      }
      setIsConnecting(false);

      if (isHost) {
        heartbeatTimer = window.setInterval(() => {
          void heartbeatLiveVoiceRoom(room.room_name).catch((heartbeatError: unknown) => {
            console.error('Could not refresh the active voice room:', heartbeatError);
            setError('The room is connected, but its live status could not be refreshed.');
          });
        }, 45_000);
      }
    }).catch((connectionError: unknown) => {
      if (disposed) return;
      setIsConnecting(false);
      setError(connectionError instanceof Error ? connectionError.message : 'Could not join the voice room.');
      if (isHost && !hostRoomClosed.current) {
        hostRoomClosed.current = true;
        void closeLiveVoiceRoom(room.room_name).catch((closeError: unknown) => {
          console.error('Could not close the voice room after connection failed:', closeError);
        });
      }
    });

    return () => {
      disposed = true;
      if (heartbeatTimer !== undefined) window.clearInterval(heartbeatTimer);
      microphone.current?.stop();
      microphone.current = null;
      const channel = presenceChannel.current;
      presenceChannel.current = null;
      if (channel) {
        void channel.untrack().catch((presenceError: unknown) => {
          console.error('Could not clear voice room presence:', presenceError);
        });
        const supabase = getSupabaseBrowserClient();
        if (supabase) void supabase.removeChannel(channel);
      }
      const currentRoom = liveKitRoom.current;
      liveKitRoom.current = null;
      void disconnectFromLiveKitRoom(currentRoom).catch((disconnectError: unknown) => {
        console.error('Could not disconnect from the voice room:', disconnectError);
      });
    };
  }, [accessToken, displayName, isHost, room.room_name, userId, avatarUrl]);

  const toggleMicrophone = async () => {
    const currentRoom = liveKitRoom.current;
    if (!currentRoom || !isConnected) return;

    if (microphone.current) {
      const track = microphone.current;
      await currentRoom.localParticipant.unpublishTrack(track);
      track.stop();
      microphone.current = null;
      setIsMicEnabled(false);
      await updatePresenceRole('listener');
      return;
    }

    let track: LocalAudioTrack | null = null;
    try {
      track = await createLocalAudioTrack();
      await currentRoom.localParticipant.publishTrack(track);
      microphone.current = track;
      setIsMicEnabled(true);
      await updatePresenceRole('speaker');
    } catch (microphoneError) {
      track?.stop();
      setError(microphoneError instanceof Error ? microphoneError.message : 'Could not enable the microphone.');
    }
  };

  const updatePresenceRole = async (role: 'speaker' | 'listener') => {
    const channel = presenceChannel.current;
    if (!channel) return;
    try {
      await channel.track({ userId, displayName, avatarUrl, role });
    } catch (presenceError) {
      console.error('Could not update voice room speaker status:', presenceError);
      setError('Your audio connected, but speaker status could not be updated.');
    }
  };

  const leaveRoom = async () => {
    if (isHost && !hostRoomClosed.current) {
      try {
        await closeLiveVoiceRoom(room.room_name);
        hostRoomClosed.current = true;
      } catch (closeError) {
        setError(closeError instanceof Error ? closeError.message : 'Could not close the voice room.');
        return;
      }
    }
    onCloseRef.current();
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm" role="presentation">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="community-voice-room-title"
        className="w-full max-w-lg rounded-2xl border border-cyan-400/30 bg-[#0b131e] p-5 text-white shadow-[0_0_40px_rgba(34,211,238,.15)]"
      >
        <header className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.22em] text-cyan-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-rose-400" /> Live Voice Room
            </p>
            <h2 id="community-voice-room-title" className="mt-2 truncate text-lg font-black">{room.title}</h2>
            <p className="mt-1 text-[10px] text-slate-400">{room.topic} · Hosted by {room.host_name}</p>
          </div>
          <button type="button" onClick={() => void leaveRoom()} aria-label="Leave voice room" className="rounded-lg border border-slate-700 p-2 text-slate-400 hover:border-cyan-400/40 hover:text-white">
            <X className="h-4 w-4" />
          </button>
        </header>

        <div className="mt-5 flex min-h-32 flex-col items-center justify-center rounded-xl border border-slate-800 bg-[#070c14] p-5 text-center">
          {isConnecting ? <LoaderCircle className="h-7 w-7 animate-spin text-cyan-300" /> : <Headphones className="h-7 w-7 text-cyan-300" />}
          <p className="mt-3 text-xs font-black uppercase tracking-wider">{isConnecting ? 'Connecting to room…' : isConnected ? 'Connected to the room' : 'Room connection unavailable'}</p>
          <p className="mt-1 flex items-center gap-1 text-[10px] text-slate-500"><Users className="h-3 w-3" /> {participantCount} participant{participantCount === 1 ? '' : 's'}</p>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={!isConnected}
            onClick={() => void toggleMicrophone()}
            className={`flex items-center gap-2 rounded-lg border px-4 py-2.5 text-[9px] font-black uppercase tracking-wider transition disabled:cursor-not-allowed disabled:opacity-40 ${isMicEnabled ? 'border-rose-400/40 bg-rose-500/10 text-rose-200' : 'border-cyan-400/30 bg-cyan-500/10 text-cyan-200'}`}
          >
            {isMicEnabled ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            {isMicEnabled ? 'Mute microphone' : 'Enable microphone'}
          </button>
          <button type="button" onClick={() => void leaveRoom()} className="rounded-lg bg-cyan-300 px-4 py-2.5 text-[9px] font-black uppercase tracking-wider text-slate-950 hover:bg-cyan-200">
            {isHost ? 'End room' : 'Leave room'}
          </button>
        </div>
        {error && <p role="alert" className="mt-3 text-xs text-rose-300">{error}</p>}
        <div ref={audioTarget} className="sr-only" aria-label="Voice room audio" />
      </section>
    </div>
  );
}
