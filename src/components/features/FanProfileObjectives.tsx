import { useEffect, useRef, useState } from 'react';
import { Crown, Flame, Gift, Headphones, LoaderCircle, Radio, Sparkles, Target, Trophy, Video, CheckCircle2 } from 'lucide-react';
import { doc, onSnapshot } from 'firebase/firestore';
import { Room, RoomEvent, Track, type RemoteParticipant, type RemoteTrack, type RemoteTrackPublication } from 'livekit-client';
import { db } from '@/lib/firebase';
import { connectToLiveKitRoom } from '@/lib/livekit';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import { LIVE_BROADCAST_ROOM_NAME } from '@/lib/liveBroadcast';
import {
  claimFanObjectiveReward,
  getFanObjectivePeriodKey,
  recordFanBroadcastWatched,
  recordFanObjectiveProgress,
  type FanObjectiveAction,
  type FanObjectivePeriod,
} from '@/lib/fanPoints';
import { LiveStreamEndedOverlay } from './LiveStreamEndedOverlay';

type Objective = {
  id: string;
  title: string;
  description: string;
  category: FanObjectivePeriod;
  action: FanObjectiveAction;
  target: number;
  reward: number;
  icon: typeof Flame;
};

const OBJECTIVES: Objective[] = [
  {
    id: 'daily-hypes',
    title: 'Send 5 Hypes',
    description: 'Support players with Hype emotes during live broadcasts.',
    category: 'daily',
    action: 'hypes',
    target: 5,
    reward: 100,
    icon: Flame,
  },
  {
    id: 'daily-voice',
    title: 'Spend 15 Minutes in Voice Rooms',
    description: 'Join a LiveKit squad room and take part in the conversation.',
    category: 'daily',
    action: 'voiceMinutes',
    target: 15,
    reward: 150,
    icon: Headphones,
  },
  {
    id: 'weekly-broadcasts',
    title: 'Watch 3 Live Broadcasts',
    description: 'Watch live court action from three different broadcasts.',
    category: 'weekly',
    action: 'broadcastsWatched',
    target: 3,
    reward: 300,
    icon: Video,
  },
  {
    id: 'weekly-community',
    title: 'Post 5 Times in the Community',
    description: 'Share five posts in the Fan Community Feed.',
    category: 'weekly',
    action: 'communityPosts',
    target: 5,
    reward: 250,
    icon: Trophy,
  },
];

type FanProgress = {
  fanObjectiveProgress?: Record<string, unknown>;
  fanObjectiveClaims?: unknown[];
};

export function FanProfileObjectives({
  userId,
  fanPoints,
  onBackToCommunity,
}: {
  userId: string;
  fanPoints: number;
  onBackToCommunity: () => void;
}) {
  const [objectiveProgress, setObjectiveProgress] = useState<Record<string, number>>({});
  const [claimedObjectives, setClaimedObjectives] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [claimingId, setClaimingId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [isWatching, setIsWatching] = useState(false);
  const [isVerticalView, setIsVerticalView] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isBroadcastLive, setIsBroadcastLive] = useState(false);
  const [isPresenceLoading, setIsPresenceLoading] = useState(true);
  const [presenceError, setPresenceError] = useState('');
  const [watchError, setWatchError] = useState('');
  const [streamEnded, setStreamEnded] = useState(false);
  const watchRoomRef = useRef<Room | null>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const countedBroadcastsRef = useRef(new Set<string>());
  const attachedTracksRef = useRef(new Set<string>());
  const fanLevel = Math.floor(fanPoints / 100) + 1;
  const pointsIntoLevel = fanPoints % 100;
  const vip = fanLevel >= 5;

  useEffect(() => {
    let active = true;
    let realtimeUnavailable = false;
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setPresenceError('Live broadcast status is unavailable because Supabase is not configured.');
      setIsPresenceLoading(false);
      return;
    }

    let requestId = 0;
    const refreshBroadcastPresence = async () => {
      const currentRequestId = ++requestId;
      try {
        const { data, error: queryError } = await supabase
          .from('active_broadcasts')
          .select('is_live')
          .eq('is_live', true)
          .order('created_at', { ascending: false })
          .limit(1)
          .maybeSingle();
        if (!active || currentRequestId !== requestId) return;
        if (queryError) {
          setPresenceError(`Live broadcast status could not be loaded: ${queryError.message}`);
          setIsBroadcastLive(false);
        } else {
          if (!realtimeUnavailable) setPresenceError('');
          setIsBroadcastLive(data?.is_live === true);
        }
      } catch (queryError) {
        if (!active || currentRequestId !== requestId) return;
        setPresenceError(queryError instanceof Error ? queryError.message : 'Live broadcast status could not be loaded.');
        setIsBroadcastLive(false);
      } finally {
        if (active && currentRequestId === requestId) setIsPresenceLoading(false);
      }
    };

    const channel = supabase
      .channel('fan-live-broadcasts')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'active_broadcasts',
        },
        () => void refreshBroadcastPresence(),
      )
      .subscribe((status) => {
        if (active && (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED')) {
          realtimeUnavailable = true;
          setPresenceError(`Live broadcast status updates are unavailable (${status}).`);
        }
      });

    void refreshBroadcastPresence();

    return () => {
      active = false;
      void supabase.removeChannel(channel);
    };
  }, []);

  useEffect(() => onSnapshot(
    doc(db, 'users', userId),
    (snapshot) => {
      const progress = (snapshot.data() as FanProgress | undefined)?.fanObjectiveProgress || {};
      const claims = (snapshot.data() as FanProgress | undefined)?.fanObjectiveClaims || [];
      const todayKey = getFanObjectivePeriodKey('daily');
      const weekKey = getFanObjectivePeriodKey('weekly');
      const activeProgress: Record<string, number> = {};

      OBJECTIVES.forEach((objective) => {
        const periodKey = objective.category === 'daily' ? todayKey : weekKey;
        const storedValue = progress[`${periodKey}:${objective.action}`];
        activeProgress[objective.id] = typeof storedValue === 'number' ? storedValue : 0;
      });

      setObjectiveProgress(activeProgress);
      setClaimedObjectives(claims.filter((claim): claim is string => typeof claim === 'string'));
      setLoading(false);
    },
    (listenerError) => {
      console.error('Fan objectives listener error:', listenerError);
      setError('Objective progress could not be loaded. Please try again.');
      setLoading(false);
    },
  ), [userId]);

  useEffect(() => () => {
    void watchRoomRef.current?.disconnect();
  }, []);

  useEffect(() => {
    if (!isBroadcastLive && isWatching) {
      setStreamEnded(true);
      const room = watchRoomRef.current;
      watchRoomRef.current = null;
      setIsWatching(false);
      videoContainerRef.current?.replaceChildren();
      void room?.disconnect().catch((disconnectError: unknown) => {
        console.error('Could not leave the offline broadcast room:', disconnectError);
        setWatchError('The stream went offline, but the LiveKit room could not be disconnected cleanly.');
      });
    }
  }, [isBroadcastLive, isWatching]);

  useEffect(() => {
    if (isBroadcastLive) setStreamEnded(false);
  }, [isBroadcastLive]);

  const isClaimed = (objective: Objective) =>
    claimedObjectives.includes(`${getFanObjectivePeriodKey(objective.category)}:${objective.id}`);

  const claimReward = async (objective: Objective) => {
    setClaimingId(objective.id);
    setError('');
    try {
      const result = await claimFanObjectiveReward(
        userId,
        objective.id,
        objective.action,
        objective.category,
        objective.target,
        objective.reward,
      );
      if (!result.claimed) {
        setClaimedObjectives((current) => [...current, `${getFanObjectivePeriodKey(objective.category)}:${objective.id}`]);
      }
    } catch (claimError) {
      setError(claimError instanceof Error ? claimError.message : 'The XP reward could not be claimed.');
    } finally {
      setClaimingId(null);
    }
  };

  const watchBroadcast = async () => {
    if (!isBroadcastLive || isConnecting || watchRoomRef.current) return;
    setIsConnecting(true);
    setWatchError('');
    setStreamEnded(false);
    countedBroadcastsRef.current = new Set<string>();
    attachedTracksRef.current = new Set<string>();

    try {
      const room = await connectToLiveKitRoom(LIVE_BROADCAST_ROOM_NAME);
      watchRoomRef.current = room;
      setIsWatching(true);

      const attachTrack = (track: RemoteTrack, publication: RemoteTrackPublication, participant: RemoteParticipant) => {
        if (!videoContainerRef.current || attachedTracksRef.current.has(publication.trackSid)) return;
        const element = track.attach();
        element.setAttribute('data-fan-broadcast-track', 'true');
        videoContainerRef.current.appendChild(element);
        attachedTracksRef.current.add(publication.trackSid);

        const broadcastId = `${participant.identity}:${publication.trackSid}`;
        if (track.kind === Track.Kind.Video && !countedBroadcastsRef.current.has(broadcastId)) {
          countedBroadcastsRef.current.add(broadcastId);
          void recordFanBroadcastWatched(userId, broadcastId).catch((progressError: unknown) => {
            console.error('Could not update watched broadcast objective:', progressError);
            setWatchError('The broadcast is playing, but watch progress could not be saved.');
          });
        }
      };

      room.on(RoomEvent.TrackSubscribed, attachTrack);
      room.on(RoomEvent.TrackUnsubscribed, (track, publication) => {
        track.detach().forEach((element) => element.remove());
        attachedTracksRef.current.delete(publication.trackSid);
      });
      room.on(RoomEvent.Disconnected, () => {
        if (watchRoomRef.current !== room) return;
        watchRoomRef.current = null;
        setIsWatching(false);
        setStreamEnded(true);
        videoContainerRef.current?.replaceChildren();
      });
      room.remoteParticipants.forEach((participant) => {
        participant.trackPublications.forEach((publication) => {
          if (publication.isSubscribed && publication.track) {
            attachTrack(publication.track, publication, participant);
          }
        });
      });
    } catch (watchStartError) {
      setWatchError(watchStartError instanceof Error ? watchStartError.message : 'Could not join the live broadcast.');
      setIsWatching(false);
    } finally {
      setIsConnecting(false);
    }
  };

  const stopWatching = async () => {
    const room = watchRoomRef.current;
    watchRoomRef.current = null;
    setIsWatching(false);
    videoContainerRef.current?.replaceChildren();
    await room?.disconnect();
  };

  return (
    <section className="space-y-5 rounded-2xl border border-cyan-500/30 bg-[#050B14] p-4 font-mono text-white shadow-2xl md:p-6">
      <header className="flex flex-col justify-between gap-4 rounded-xl border border-cyan-500/20 bg-[#02060D] p-4 md:flex-row md:items-center">
        <div className="flex items-center gap-4">
          <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400 bg-cyan-500/20 text-lg font-black text-cyan-300 shadow-lg shadow-cyan-500/10">
            LVL {fanLevel}
            <Crown className="absolute -right-2 -top-2 h-5 w-5 rotate-12 text-amber-400" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-white">Fan Merit Level</h2>
              <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${vip ? 'border-amber-500/40 bg-amber-500/20 text-amber-300' : 'border-slate-700 bg-slate-800 text-slate-400'}`}>
                {vip ? 'VIP Supporter' : 'Supporter'}
              </span>
            </div>
            <p className="mt-1 text-xs text-neutral-400">{pointsIntoLevel} / 100 XP to Level {fanLevel + 1} · {fanPoints.toLocaleString()} total XP</p>
          </div>
        </div>
        <div className="w-full space-y-1.5 md:w-64">
          <div className="flex justify-between text-[10px] font-bold uppercase text-neutral-400">
            <span>Level Progress</span><span className="text-cyan-400">{pointsIntoLevel}%</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full border border-neutral-800 bg-neutral-900 p-0.5" role="progressbar" aria-label="Fan merit level progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pointsIntoLevel}>
            <div className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-amber-400 transition-all duration-500" style={{ width: `${pointsIntoLevel}%` }} />
          </div>
        </div>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-800 pb-2">
        <div className="flex items-center gap-2"><Target className="h-5 w-5 text-cyan-400" /><h3 className="text-sm font-bold uppercase tracking-wider">Daily &amp; Weekly Objectives</h3></div>
        <p className="text-[10px] text-neutral-400">Complete objectives to earn Fan XP.</p>
      </div>

      <div className="space-y-3">
        {OBJECTIVES.map((objective) => {
          const progress = Math.min(objectiveProgress[objective.id] || 0, objective.target);
          const claimed = isClaimed(objective);
          const ready = progress >= objective.target && !claimed;
          const Icon = objective.icon;

          return (
            <article key={objective.id} className={`flex flex-col justify-between gap-4 rounded-xl border p-4 transition md:flex-row md:items-center ${claimed ? 'border-emerald-500/30 bg-emerald-500/5' : ready ? 'border-amber-500/50 bg-amber-500/10' : 'border-cyan-500/20 bg-[#02060D] hover:border-cyan-500/40'}`}>
              <div className="flex items-start gap-3">
                <div className="mt-0.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-2.5 text-cyan-300"><Icon className="h-5 w-5" /></div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-xs font-bold text-white">{objective.title}</h4>
                    <span className="rounded border border-neutral-700 bg-neutral-800 px-2 py-0.5 text-[9px] uppercase text-neutral-400">{objective.category}</span>
                  </div>
                  <p className="mt-1 text-[11px] leading-tight text-neutral-400">{objective.description}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="h-1.5 w-32 overflow-hidden rounded-full border border-neutral-800 bg-neutral-900">
                      <div className={`h-full transition-all ${claimed ? 'bg-emerald-400' : 'bg-cyan-400'}`} style={{ width: `${(progress / objective.target) * 100}%` }} />
                    </div>
                    <span className="text-[10px] font-bold text-neutral-400">{loading ? '…' : `${progress}/${objective.target}${objective.action === 'voiceMinutes' ? ' min' : ''}`}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-neutral-800 pt-2 md:justify-end md:border-0 md:pt-0">
                <span className="flex items-center gap-1 text-xs font-bold text-amber-400"><Gift className="h-3.5 w-3.5" /> +{objective.reward} XP</span>
                {claimed ? (
                  <span className="flex items-center gap-1 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-400"><CheckCircle2 className="h-4 w-4" /> Claimed</span>
                ) : ready ? (
                  <button type="button" onClick={() => void claimReward(objective)} disabled={claimingId !== null || loading} className="flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 text-xs font-black uppercase text-black shadow-lg shadow-amber-400/20 transition hover:bg-amber-300 disabled:cursor-wait disabled:opacity-60">
                    {claimingId === objective.id ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                    Claim XP
                  </button>
                ) : <span className="rounded-xl border border-neutral-800 bg-neutral-900 px-3 py-1.5 text-[11px] font-bold text-neutral-500">In Progress</span>}
              </div>
            </article>
          );
        })}
      </div>

      <div className="rounded-xl border border-violet-500/20 bg-[#02060D] p-4">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white"><Radio className="h-4 w-4 text-violet-300" /> Watch Live Broadcast</h4>
            <p className="mt-1 text-[10px] text-neutral-400">Watch the Centura Parc stream to advance your weekly broadcast objective.</p>
          </div>
          {isWatching ? (
            <button type="button" onClick={() => void stopWatching()} className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2 text-[10px] font-black uppercase text-rose-300 hover:bg-rose-500/20">Stop Watching</button>
          ) : isPresenceLoading ? (
            <span className="rounded-xl border border-neutral-700 bg-neutral-900 px-4 py-2 text-[10px] font-black uppercase text-neutral-300">Checking Stream…</span>
          ) : isBroadcastLive ? (
            <button type="button" onClick={() => void watchBroadcast()} disabled={isConnecting || !isBroadcastLive} className="flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-2 text-[10px] font-black uppercase text-slate-950 hover:bg-cyan-300 disabled:opacity-60">
              {isConnecting ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Video className="h-4 w-4" />}
              {isConnecting ? 'Connecting…' : 'Join Broadcast'}
            </button>
          ) : (
            <span className="rounded-xl border border-neutral-700 bg-neutral-900 px-4 py-2 text-[10px] font-black uppercase text-neutral-400">Stream Offline</span>
          )}
        </div>
        {presenceError && <p role="alert" className="mt-2 text-[10px] text-amber-300">{presenceError}</p>}
        {streamEnded ? (
          <div className="mt-4">
            <LiveStreamEndedOverlay onBackToCommunity={onBackToCommunity} />
          </div>
        ) : isWatching && (
          <>
            <div className="mt-4 flex justify-center gap-2" role="group" aria-label="Live broadcast orientation">
              <button
                type="button"
                onClick={() => setIsVerticalView(true)}
                aria-pressed={isVerticalView}
                className={`rounded-lg px-3 py-2 text-[10px] font-bold transition ${isVerticalView ? 'bg-cyan-400 text-slate-950' : 'border border-neutral-700 text-neutral-300 hover:bg-neutral-800'}`}
              >
                📱 Vertical Mode
              </button>
              <button
                type="button"
                onClick={() => setIsVerticalView(false)}
                aria-pressed={!isVerticalView}
                className={`rounded-lg px-3 py-2 text-[10px] font-bold transition ${!isVerticalView ? 'bg-cyan-400 text-slate-950' : 'border border-neutral-700 text-neutral-300 hover:bg-neutral-800'}`}
              >
                ↔️ Horizontal Mode
              </button>
            </div>
            <div
              ref={videoContainerRef}
              className={`mt-4 overflow-hidden rounded-lg bg-black [&>video]:h-full [&>video]:w-full [&>video]:object-contain ${isVerticalView ? 'mx-auto aspect-[9/16] h-[640px] max-w-[360px]' : 'mx-auto aspect-video w-full max-w-4xl'}`}
              aria-label="Live broadcast video"
            />
          </>
        )}
        {watchError && <p role="alert" className="mt-2 text-[10px] text-rose-300">{watchError}</p>}
      </div>
      {error && <p role="alert" className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-300">{error}</p>}
    </section>
  );
}
