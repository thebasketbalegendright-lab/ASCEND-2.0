import { useEffect, useRef, useState } from 'react';
import { Headphones, LoaderCircle, Mic, MicOff, Radio, Users, Volume2 } from 'lucide-react';
import { Room, RoomEvent, Track, createLocalAudioTrack, type LocalAudioTrack } from 'livekit-client';
import { connectToLiveKitRoom } from '@/lib/livekit';
import { useAuth } from '@/contexts/AuthContext';
import { recordFanObjectiveProgress } from '@/lib/fanPoints';

const VOICE_CHANNELS = [
  { id: 'community-centura', name: 'Centura Run', detail: 'Live court-side comms' },
  { id: 'community-northside', name: 'Northside', detail: 'Open voice room' },
  { id: 'community-miami', name: 'Miami Runs', detail: 'Local player huddle' },
];

export function StreamVoiceController() {
  const { user } = useAuth();
  const [activeRoomId, setActiveRoomId] = useState<string | null>(null);
  const [participantCount, setParticipantCount] = useState(0);
  const [muted, setMuted] = useState(false);
  const [busyRoomId, setBusyRoomId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const roomRef = useRef<Room | null>(null);
  const micTrackRef = useRef<LocalAudioTrack | null>(null);
  const remoteAudioRef = useRef<HTMLDivElement>(null);

  const leaveRoom = async () => {
    micTrackRef.current?.stop();
    micTrackRef.current = null;
    const room = roomRef.current;
    roomRef.current = null;
    if (room) await room.disconnect();
    setActiveRoomId(null);
    setParticipantCount(0);
    setMuted(false);
  };

  useEffect(() => () => {
    micTrackRef.current?.stop();
    void roomRef.current?.disconnect();
  }, []);

  useEffect(() => {
    if (!activeRoomId || user?.role !== 'ascendite' || !user.id) return;
    const timer = window.setInterval(() => {
      void recordFanObjectiveProgress(user.id, 'voiceMinutes', 'daily').catch((progressError: unknown) => {
        console.error('Could not update daily voice room objective:', progressError);
        setError('You are connected, but voice-room objective progress could not be saved.');
      });
    }, 60_000);
    return () => window.clearInterval(timer);
  }, [activeRoomId, user?.id, user?.role]);

  const joinRoom = async (roomId: string) => {
    if (busyRoomId) return;
    setBusyRoomId(roomId);
    setError('');
    try {
      await leaveRoom();
      const room = await connectToLiveKitRoom(roomId);
      roomRef.current = room;
      room.on(RoomEvent.ParticipantConnected, () => setParticipantCount(room.remoteParticipants.size));
      room.on(RoomEvent.ParticipantDisconnected, () => setParticipantCount(room.remoteParticipants.size));
      room.on(RoomEvent.TrackSubscribed, (track) => {
        if (track.kind !== Track.Kind.Audio || !remoteAudioRef.current) return;
        const element = track.attach();
        element.setAttribute('data-livekit-voice', 'true');
        remoteAudioRef.current.appendChild(element);
      });
      room.on(RoomEvent.TrackUnsubscribed, (track) => {
        track.detach().forEach((element) => element.remove());
      });
      room.on(RoomEvent.Disconnected, () => {
        if (roomRef.current !== room) return;
        roomRef.current = null;
        micTrackRef.current?.stop();
        micTrackRef.current = null;
        setActiveRoomId(null);
        setParticipantCount(0);
        setMuted(false);
      });

      const micTrack = await createLocalAudioTrack();
      await room.localParticipant.publishTrack(micTrack);
      micTrackRef.current = micTrack;
      setActiveRoomId(roomId);
      setParticipantCount(room.remoteParticipants.size);
    } catch (joinError) {
      await leaveRoom();
      setError(joinError instanceof Error ? joinError.message : 'Could not join the voice channel.');
    } finally {
      setBusyRoomId(null);
    }
  };

  const toggleMute = async () => {
    const micTrack = micTrackRef.current;
    if (!micTrack) return;
    if (muted) await micTrack.unmute();
    else await micTrack.mute();
    setMuted(!muted);
  };

  const activeChannel = VOICE_CHANNELS.find((channel) => channel.id === activeRoomId);

  return (
    <section className="rounded-2xl border border-violet-400/25 bg-[#091722]/90 p-4 sm:p-5" aria-label="Community voice channels">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.22em] text-violet-300">
            <Headphones className="h-4 w-4" /> Live Voice Rooms
          </p>
          <h2 className="mt-1 text-sm font-black uppercase text-white">Community Comms</h2>
          <p className="mt-1 text-[9px] text-slate-500">Join a voice channel, enable your mic, and talk with players.</p>
        </div>
        {activeChannel && (
          <div className="flex items-center gap-3 rounded-xl border border-emerald-400/30 bg-emerald-400/5 px-3 py-2">
            <span className="flex items-center gap-1.5 text-[9px] font-black uppercase text-emerald-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-300" /> {activeChannel.name}
            </span>
            <span className="flex items-center gap-1 text-[9px] text-slate-400"><Users className="h-3 w-3" /> {participantCount + 1}</span>
            <button type="button" onClick={() => void leaveRoom()} className="rounded-md border border-rose-400/30 px-2 py-1 text-[8px] font-black uppercase text-rose-200 hover:bg-rose-400/10">Leave</button>
          </div>
        )}
      </div>

      <div className="mt-4 grid gap-2 md:grid-cols-3">
        {VOICE_CHANNELS.map((channel) => {
          const joined = activeRoomId === channel.id;
          const joining = busyRoomId === channel.id;
          return (
            <div key={channel.id} className={`flex items-center justify-between gap-3 rounded-xl border p-3 transition ${joined ? 'border-emerald-400/35 bg-emerald-400/5' : 'border-slate-800 bg-slate-950/60'}`}>
              <div className="flex min-w-0 items-center gap-3">
                <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${joined ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300' : 'border-slate-700 bg-slate-900 text-violet-300'}`}>
                  {joined ? <Radio className="h-4 w-4 animate-pulse" /> : <Volume2 className="h-4 w-4" />}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-[10px] font-black uppercase text-white">{channel.name}</p>
                  <p className="truncate text-[8px] text-slate-500">{joined ? `${participantCount + 1} connected` : channel.detail}</p>
                </div>
              </div>
              <button
                type="button"
                disabled={Boolean(busyRoomId) || joined}
                onClick={() => void joinRoom(channel.id)}
                className="flex shrink-0 items-center gap-1 rounded-lg border border-violet-300/30 px-3 py-2 text-[8px] font-black uppercase text-violet-200 transition hover:bg-violet-400/10 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {joining ? <LoaderCircle className="h-3 w-3 animate-spin" /> : null}
                {joining ? 'Joining' : joined ? 'Connected' : 'Join'}
              </button>
            </div>
          );
        })}
      </div>

      {activeChannel && (
        <div className="mt-3 flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2">
          <p className="text-[9px] text-slate-400">Connected to <span className="font-bold text-white">{activeChannel.name}</span></p>
          <button type="button" onClick={() => void toggleMute()} className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-[8px] font-black uppercase ${muted ? 'border border-rose-400/40 bg-rose-400/10 text-rose-200' : 'border border-emerald-400/40 bg-emerald-400/10 text-emerald-200'}`}>
            {muted ? <MicOff className="h-3 w-3" /> : <Mic className="h-3 w-3" />}
            {muted ? 'Mic Muted' : 'Mute Mic'}
          </button>
        </div>
      )}
      {error && <p role="alert" className="mt-3 text-[9px] text-rose-300">{error}</p>}
      <div ref={remoteAudioRef} className="sr-only" aria-label="Remote voice audio" />
    </section>
  );
}
