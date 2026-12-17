import { useEffect, useRef, useState } from 'react';
import { Eye, Radio, Square, Video } from 'lucide-react';
import {
  getLiveBroadcastErrorMessage,
  getLiveBroadcastState,
  setLiveBroadcastOrientation,
  startLiveBroadcast,
  stopLiveBroadcast,
  subscribeToLiveBroadcast,
  type BroadcastOrientation,
  type LiveBroadcastState,
} from '@/lib/liveBroadcast';
import { LiveStreamEndedOverlay } from './LiveStreamEndedOverlay';

export function BroadcastControlCenter({
  onBackToCommunity = () => undefined,
}: {
  onBackToCommunity?: () => void;
}) {
  const [broadcast, setBroadcast] = useState<LiveBroadcastState>(getLiveBroadcastState());
  const [title, setTitle] = useState(broadcast.title);
  const [error, setError] = useState('');
  const [streamEnded, setStreamEnded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => subscribeToLiveBroadcast(setBroadcast), []);

  useEffect(() => {
    if (videoRef.current) videoRef.current.srcObject = broadcast.stream;
    if (broadcast.title) setTitle(broadcast.title);
  }, [broadcast.stream, broadcast.title]);

  useEffect(() => {
    if (broadcast.isLive || broadcast.isStarting) setStreamEnded(false);
  }, [broadcast.isLive, broadcast.isStarting]);

  const toggleBroadcast = async () => {
    setError('');
    try {
      if (broadcast.isLive) {
        await stopLiveBroadcast();
        setStreamEnded(true);
      } else {
        setStreamEnded(false);
        await startLiveBroadcast(title, broadcast.orientation);
      }
    } catch (startError) {
      console.error('Could not start or stop the broadcast:', startError);
      setError(getLiveBroadcastErrorMessage(startError, 'Could not start the broadcast.'));
    }
  };

  const selectOrientation = (orientation: BroadcastOrientation) => {
    if (!broadcast.isLive && !broadcast.isStarting) {
      setLiveBroadcastOrientation(orientation);
    }
  };

  return (
    <section className="mb-3 rounded-xl border border-cyan-300/50 bg-[#09141c]/95 p-4 shadow-[0_0_24px_rgba(34,211,238,.1)]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.24em] text-cyan-400">Broadcast Control Center</p>
          <h2 className="mt-1 text-lg font-black uppercase text-white">Ascendicast</h2>
        </div>
        <span className={`flex items-center gap-2 rounded-full border px-3 py-1 text-[9px] font-black uppercase tracking-widest ${broadcast.isLive ? 'border-rose-400/40 bg-rose-500/10 text-rose-200' : 'border-slate-700 bg-slate-950 text-slate-400'}`}>
          <span className={`h-2 w-2 rounded-full ${broadcast.isLive ? 'animate-pulse bg-rose-400' : 'bg-slate-600'}`} />
          {broadcast.isLive ? 'Live' : broadcast.isStarting ? 'Connecting' : 'Standby'}
          {broadcast.isLive && (
            <span
              aria-label={`${broadcast.viewerCount} viewers`}
              className="ml-1 inline-flex items-center gap-1 border-l border-rose-300/20 pl-2 transition-all duration-300"
            >
              <Eye className="h-3 w-3" />
              <span aria-live="polite">{broadcast.viewerCount}</span>
            </span>
          )}
        </span>
      </div>

      {streamEnded ? (
        <LiveStreamEndedOverlay onBackToCommunity={onBackToCommunity} />
      ) : broadcast.isLive && (
        <video ref={videoRef} autoPlay playsInline muted className={`mb-4 max-h-64 w-full rounded-lg bg-black object-contain ${broadcast.orientation === 'vertical' ? 'mx-auto aspect-[9/16] max-w-36' : 'aspect-video'}`} />
      )}

      <div className="grid gap-3 md:grid-cols-[1fr_auto]">
        <label className="text-[9px] font-black uppercase tracking-widest text-slate-400">
          Stream Title
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={100}
            disabled={broadcast.isLive || broadcast.isStarting}
            placeholder="Name your broadcast"
            className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm font-medium normal-case tracking-normal text-white outline-none transition focus:border-cyan-400 disabled:opacity-60"
          />
        </label>
        <fieldset className="min-w-0">
          <legend className="mb-2 text-[9px] font-black uppercase tracking-widest text-slate-400">Orientation</legend>
          <div className="flex h-[42px] items-center gap-1 rounded-lg border border-slate-800 bg-slate-950 p-1">
            {([
              ['horizontal', 'Horizontal 16:9'],
              ['vertical', 'Vertical 9:16'],
            ] as const).map(([orientation, label]) => (
              <button
                key={orientation}
                type="button"
                onClick={() => selectOrientation(orientation)}
                disabled={broadcast.isLive || broadcast.isStarting}
                aria-pressed={broadcast.orientation === orientation}
                className={`h-full rounded px-2 text-[8px] font-black uppercase tracking-wide transition disabled:cursor-not-allowed disabled:opacity-50 ${broadcast.orientation === orientation ? 'bg-cyan-300 text-slate-950' : 'text-slate-400 hover:text-white'}`}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <button
        type="button"
        onClick={() => void toggleBroadcast()}
        disabled={broadcast.isStarting}
        className={`mt-4 flex w-full items-center justify-center gap-2 rounded-lg border px-4 py-3 text-xs font-black uppercase tracking-[0.18em] transition disabled:cursor-wait disabled:opacity-60 ${broadcast.isLive ? 'border-rose-400/50 bg-rose-500/15 text-rose-200 hover:bg-rose-500/25' : 'border-cyan-300/50 bg-cyan-300 text-slate-950 shadow-[0_0_18px_rgba(34,211,238,.2)] hover:bg-cyan-200'}`}
      >
        {broadcast.isLive ? <Square className="h-4 w-4" /> : broadcast.isStarting ? <Radio className="h-4 w-4 animate-pulse" /> : <Video className="h-4 w-4" />}
        {broadcast.isLive ? 'End Broadcast' : broadcast.isStarting ? 'Connecting to LiveKit…' : 'Go Live'}
      </button>
      {error && <p role="alert" className="mt-2 text-xs text-rose-300">{error}</p>}
      {broadcast.isLive && (
        <p className="mt-2 text-[9px] font-bold uppercase tracking-wider text-slate-500">
          {broadcast.title || 'Untitled broadcast'} · {broadcast.orientation === 'horizontal' ? '16:9' : '9:16'} · Live in the Lobby
        </p>
      )}
    </section>
  );
}
