import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Camera, CheckCircle2, Coins, MapPin, Monitor, Radio, Shield, Smartphone, Square, UserPlus, Video, Zap } from 'lucide-react';
import { uploadHighlightClip } from '@/lib/highlightClips';
import {
  getLiveBroadcastErrorMessage,
  getLiveBroadcastState,
  setLiveBroadcastOrientation,
  startLiveBroadcast,
  stopLiveBroadcast,
  subscribeToLiveBroadcast,
  type LiveBroadcastState,
} from '@/lib/liveBroadcast';
import type { ClipRequest } from './AscendiClipsPanel';
import { LiveStreamOverlay } from '../../../LiveStreamOverlay.jsx';

export type FanJoinEvent = {
  id: number;
  username: string;
  nodeName: string;
};

type CameraMode = 'horizontal' | 'vertical';

type AscendicastLobbyProps = {
  nodeName: string;
  meritScore?: number;
  boxScore?: { home: number; away: number; clock: string };
  onClipSaved?: (points: number) => void;
  fanJoinEvent?: FanJoinEvent | null;
  onTipFanBoost?: (amount: number) => Promise<void> | void;
  clipRequest?: ClipRequest | null;
  onClipCreated?: (request: ClipRequest) => void;
  onClipRequestFinished?: () => void;
  onLiveChange?: (isLive: boolean) => void;
  onCreatingChange?: (isCreating: boolean) => void;
  fixedCanvas?: boolean;
  videoOverlay?: ReactNode;
};

function recorderMimeType() {
  if (MediaRecorder.isTypeSupported('video/webm;codecs=vp9,opus')) return 'video/webm;codecs=vp9,opus';
  if (MediaRecorder.isTypeSupported('video/webm;codecs=vp8,opus')) return 'video/webm;codecs=vp8,opus';
  return 'video/webm';
}

export default function AscendicastLobby({ nodeName, meritScore, boxScore, onClipSaved, fanJoinEvent, onTipFanBoost, clipRequest, onClipCreated, onClipRequestFinished, onLiveChange, onCreatingChange, fixedCanvas = false, videoOverlay }: AscendicastLobbyProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [broadcast, setBroadcast] = useState<LiveBroadcastState>(getLiveBroadcastState);
  const isLive = broadcast.isLive;
  const [cameraMode, setCameraMode] = useState<CameraMode>('horizontal');
  const [isClipping, setIsClipping] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [message, setMessage] = useState('');
  const [visibleFanJoin, setVisibleFanJoin] = useState<FanJoinEvent | null>(null);
  const [tipStatus, setTipStatus] = useState<'idle' | 'sending' | 'sent' | 'wallet-required'>('idle');

  useEffect(() => subscribeToLiveBroadcast((nextBroadcast) => {
    setBroadcast(nextBroadcast);
    streamRef.current = nextBroadcast.stream;
    setCameraMode(nextBroadcast.orientation);
    if (videoRef.current) videoRef.current.srcObject = nextBroadcast.stream;
    onLiveChange?.(nextBroadcast.isLive);
  }), [onLiveChange]);

  useEffect(() => {
    if (!fanJoinEvent) return;
    setVisibleFanJoin(fanJoinEvent);
    setTipStatus('idle');
    const timer = window.setTimeout(() => setVisibleFanJoin(null), 4_000);
    return () => window.clearTimeout(timer);
  }, [fanJoinEvent]);

  const tipFanBoost = async () => {
    if (tipStatus === 'sending' || tipStatus === 'sent') return;
    if (!onTipFanBoost) {
      setTipStatus('wallet-required');
      return;
    }
    setTipStatus('sending');
    try {
      await onTipFanBoost(50);
      setTipStatus('sent');
    } catch {
      setTipStatus('wallet-required');
    }
  };

  const toggleBroadcast = async () => {
    setMessage('');
    try {
      if (isLive) {
        await stopLiveBroadcast();
        setMessage('Ascendicast broadcast ended.');
      } else {
        await startLiveBroadcast(nodeName, cameraMode);
        setMessage(`Ascendicast live in ${nodeName}.`);
      }
    } catch (error) {
      console.error('Could not start or stop the broadcast:', error);
      setMessage(getLiveBroadcastErrorMessage(error, 'Could not connect the live broadcast.'));
    }
  };

  const captureClip = async (request?: ClipRequest) => {
    const stream = streamRef.current;
    if (!stream || isClipping) return;

    setIsClipping(true);
    onCreatingChange?.(true);
    setUploadProgress(null);
    const duration = request?.duration ?? 15;
    setMessage(`Recording ${duration}-second highlight…`);
    const chunks: Blob[] = [];

    try {
      const mimeType = recorderMimeType();
      const recorder = new MediaRecorder(stream, { mimeType });
      const recording = new Promise<Blob>((resolve, reject) => {
        recorder.ondataavailable = (event) => {
          if (event.data.size > 0) chunks.push(event.data);
        };
        recorder.onerror = () => reject(new Error('The browser could not record this clip.'));
        recorder.onstop = () => resolve(new Blob(chunks, { type: 'video/webm' }));
      });

      recorder.start();
      window.setTimeout(() => {
        if (recorder.state !== 'inactive') recorder.stop();
      }, duration * 1_000);

      const blob = await recording;
      const file = new File([blob], `ascendicast-${Date.now()}.webm`, { type: 'video/webm' });
      setMessage('Saving clip to your highlight reel…');
      const { promise } = uploadHighlightClip(file, setUploadProgress);
      await promise;
      onClipSaved?.(25);
      if (request) onClipCreated?.(request);
      setMessage('Highlight saved. +25 AP added to your wallet.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'The highlight clip could not be saved.');
    } finally {
      setIsClipping(false);
      onCreatingChange?.(false);
      setUploadProgress(null);
      if (request) onClipRequestFinished?.();
    }
  };

  useEffect(() => {
    if (clipRequest) void captureClip(clipRequest);
  }, [clipRequest]);

  return (
    <div className="overflow-hidden rounded-xl border border-cyan-400/35 bg-slate-950">
      <header className="flex flex-col justify-between gap-3 border-b border-cyan-400/20 bg-[#07111e] px-3 py-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-300/50 bg-cyan-400/10">
            <Shield className="h-5 w-5 text-cyan-300" />
          </div>
          <div>
            <h2 className="text-[11px] font-black uppercase tracking-[0.16em] text-white">
              <span className="text-cyan-300">ASCENDICAST</span> // UBA COURT LOBBY
            </h2>
            <p className="mt-0.5 flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-wider text-slate-400">
              <MapPin className="h-3 w-3 text-cyan-400" />{nodeName}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900 p-1" aria-label="Stream orientation">
            {([
              { mode: 'horizontal', label: '16:9', Icon: Monitor },
              { mode: 'vertical', label: '9:16', Icon: Smartphone },
            ] as const).map(({ mode, label, Icon }) => (
              <button
                key={mode}
                type="button"
                onClick={() => setLiveBroadcastOrientation(mode)}
                disabled={isLive}
                aria-pressed={cameraMode === mode}
                className={`flex items-center gap-1.5 rounded px-2.5 py-2 text-[9px] font-black uppercase tracking-wider transition disabled:cursor-not-allowed disabled:opacity-50 ${cameraMode === mode ? 'bg-cyan-300 text-slate-950' : 'text-slate-400 hover:text-white'}`}
              >
                <Icon className="h-3.5 w-3.5" />{label}
              </button>
            ))}
          </div>
          <span className={`flex items-center gap-1.5 rounded-md border px-2.5 py-2 text-[8px] font-black uppercase tracking-wider ${isLive ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300' : 'border-slate-700 bg-slate-950 text-slate-500'}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${isLive ? 'animate-pulse bg-emerald-300' : 'bg-slate-600'}`} />
            {isLive ? 'LIVE FEED' : 'STANDBY'}
          </span>
        </div>
      </header>

      <div className={`relative mx-auto bg-[#030712] ${fixedCanvas ? (cameraMode === 'horizontal' ? 'aspect-video w-full' : 'mx-auto h-[360px] aspect-[9/16]') : (cameraMode === 'horizontal' ? 'aspect-video w-full' : 'h-[min(75vh,720px)] aspect-[9/16]')}`}>
        <video ref={videoRef} autoPlay playsInline muted className="h-full w-full object-cover" />
        <LiveStreamOverlay nodeHubId="centura-parc-blacktop" />
        {videoOverlay}
        <div className="pointer-events-none absolute left-3 right-3 top-12 z-10 flex items-center justify-between gap-2">
          <span className="rounded-md border border-slate-700 bg-black/75 px-2.5 py-1.5 text-[8px] font-black uppercase tracking-wider text-white backdrop-blur">
            CAM-01 // {nodeName}
          </span>
          <span className="rounded-md border border-cyan-500/30 bg-black/75 px-2.5 py-1.5 font-mono text-[8px] font-bold uppercase text-cyan-300 backdrop-blur">
            {boxScore?.clock ?? (isLive ? 'RUN LIVE' : 'STANDBY')}
          </span>
        </div>
        {!isLive && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-950/95 text-slate-500">
            <Radio className="h-10 w-10 animate-pulse stroke-1 text-cyan-500" />
            <p className="font-mono text-[9px] font-black uppercase tracking-[0.22em]">Ascendicast Node Standby</p>
          </div>
        )}
        {isLive && (
          <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 rounded-full border border-rose-400/40 bg-rose-500/20 px-3 py-1 backdrop-blur">
            <span className="h-2 w-2 animate-pulse rounded-full bg-rose-400" />
            <span className="text-[9px] font-black uppercase tracking-widest text-rose-200">Live</span>
          </div>
        )}
        {isClipping && (
          <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center">
            <span className="rounded-full border border-amber-300/50 bg-amber-400/20 px-3 py-1 text-[9px] font-black uppercase tracking-widest text-amber-200 backdrop-blur">Recording 15s clip</span>
          </div>
        )}
        {visibleFanJoin && (
          <div
            key={visibleFanJoin.id}
            role="status"
            aria-live="polite"
            className="absolute inset-x-3 top-3 z-20 animate-[fanBoostToast_4s_ease-in-out_forwards] sm:left-auto sm:right-3 sm:w-[360px]"
          >
            <div className="relative overflow-hidden border border-cyan-300/70 bg-[#030b14]/90 p-3 shadow-[0_0_28px_rgba(34,211,238,0.35)] backdrop-blur-xl">
              <div className="absolute inset-y-0 left-0 w-1 bg-cyan-300 shadow-[0_0_14px_#67e8f9]" />
              <div className="flex items-start gap-3">
                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center border border-cyan-300/60 bg-cyan-400/10">
                  <span className="absolute inset-0 animate-ping border border-cyan-300/40" />
                  <UserPlus className="relative h-5 w-5 text-cyan-200" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="truncate text-[11px] font-black uppercase tracking-wider text-white">{visibleFanJoin.username}</p>
                      <p className="mt-1 flex items-center gap-1 text-[8px] font-bold uppercase tracking-wider text-slate-400"><MapPin className="h-3 w-3 text-cyan-400" />{visibleFanJoin.nodeName}</p>
                    </div>
                    <span className="shrink-0 animate-pulse border border-cyan-300/60 bg-cyan-400/15 px-2 py-1 text-[8px] font-black uppercase tracking-widest text-cyan-200">+1 Fan Boost</span>
                  </div>
                  <button
                    type="button"
                    onClick={tipFanBoost}
                    disabled={tipStatus === 'sending' || tipStatus === 'sent'}
                    className="mt-3 flex w-full items-center justify-center gap-1.5 border border-amber-300/50 bg-amber-400/10 px-2 py-2 text-[8px] font-black uppercase tracking-wider text-amber-200 transition hover:bg-amber-400/20 disabled:opacity-60"
                  >
                    <Coins className="h-3.5 w-3.5" />
                    {tipStatus === 'sending' ? 'Sending…' : tipStatus === 'sent' ? '50 Tokens Sent' : tipStatus === 'wallet-required' ? 'Connect Wallet to Tip' : 'Throw 50 UBA Tokens'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-3 border-t border-cyan-400/20 p-3">
        <div className="flex flex-col gap-2 sm:flex-row">
          <button id="ascendicast-go-live" type="button" onClick={toggleBroadcast} disabled={isClipping} className={`flex flex-1 items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-[9px] font-black uppercase tracking-wider transition ${isLive ? 'border-rose-400/50 bg-rose-500/15 text-rose-200' : 'border-cyan-300/50 bg-cyan-400 text-slate-950 hover:bg-cyan-300'} disabled:opacity-50`}>
            {isLive ? <Square className="h-3.5 w-3.5" /> : <Video className="h-3.5 w-3.5" />}
            {isLive ? 'End Broadcast' : 'Go Live'}
          </button>
          <button type="button" onClick={() => void captureClip()} disabled={!isLive || isClipping} className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-amber-400/50 bg-amber-400/15 px-3 py-2.5 text-[9px] font-black uppercase tracking-wider text-amber-200 transition hover:bg-amber-400/25 disabled:cursor-not-allowed disabled:opacity-35">
            <Camera className="h-3.5 w-3.5" />
            {isClipping ? 'Recording…' : 'Quick Clip 15s (+25 AP)'}
          </button>
        </div>
        {uploadProgress !== null && <div className="h-1 overflow-hidden rounded-full bg-slate-800"><div className="h-full bg-cyan-300 transition-all" style={{ width: `${uploadProgress}%` }} /></div>}
        {message && <p className="flex items-center gap-2 text-[9px] font-bold text-slate-400"><Zap className="h-3 w-3 shrink-0 text-cyan-400" /> {message}</p>}
        <p className="text-[8px] font-bold uppercase tracking-wider text-slate-600">{nodeName} // Camera stays on this device</p>
      </div>

      <section aria-label="Live merit and box score" className="border-t border-slate-800 bg-[#080d14] p-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[9px] font-black uppercase tracking-widest text-cyan-300">Live Merit &amp; Box Score</span>
          <span className="text-[8px] font-mono font-bold uppercase tracking-wider text-slate-500">
            {isLive ? <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3 w-3 text-emerald-400" /> Broadcast on-air</span> : 'Awaiting broadcast'}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-2">
            <p className="text-[8px] font-bold uppercase tracking-wider text-slate-500">Merit Points</p>
            <p className="mt-1 text-sm font-black text-cyan-300">{meritScore ?? '—'}</p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-2">
            <p className="text-[8px] font-bold uppercase tracking-wider text-slate-500">Box Score</p>
            <p className="mt-1 text-sm font-black text-white">{boxScore ? `${boxScore.home} - ${boxScore.away}` : 'Awaiting score'}</p>
          </div>
          <div className="col-span-2 rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 sm:col-span-1">
            <p className="text-[8px] font-bold uppercase tracking-wider text-slate-500">Run Clock</p>
            <p className="mt-1 text-sm font-black text-emerald-300">{boxScore?.clock ?? (isLive ? 'LIVE' : '—')}</p>
          </div>
        </div>
      </section>
    </div>
  );
}