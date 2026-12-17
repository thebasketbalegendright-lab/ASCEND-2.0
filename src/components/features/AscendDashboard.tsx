import { useEffect, useRef, useState, type RefObject } from 'react';
import { Video, MapPin, Users, Radio, Bell, ChevronRight, ChevronLeft, UserRound, Calendar } from 'lucide-react';
import { getLiveBroadcastState, subscribeToLiveBroadcast, type LiveBroadcastState } from '@/lib/liveBroadcast';

type DashboardRun = {
  id: string;
  name: string;
  location: string;
  time: string;
  status?: string;
};

type AscendDashboardProps = {
  playerName: string;
  playerHandle: string;
  runs: DashboardRun[];
  upcomingRuns: DashboardRun[];
  registeredRunIds: string[];
  registeringRunId: string | null;
  onRegisterRun: (run: DashboardRun) => void;
  onOpenRuns: () => void;
  onOpenProfile: () => void;
  onOpenSupport: () => void;
  onOpenCommunity: () => void;
};

const NEWS = [
  { tag: 'NEW FEATURE', title: 'PWA V2.5 Live', desc: 'Real-time data sync and streaming optimization updates are now available.', gradient: 'from-cyan-900/40 to-blue-900/40 border-cyan-500/30' },
  { tag: 'NEW FEATURE', title: 'AscendiStudio', desc: 'Explore the latest creator tools and broadcast improvements.', gradient: 'from-purple-900/40 to-blue-900/40 border-purple-500/30' },
  { tag: 'TOURNAMENT', title: 'Tournament Results', desc: 'Visit the leaderboards to see current player rankings and progression.', gradient: 'from-amber-900/40 to-yellow-900/40 border-amber-500/30' },
];

export default function AscendDashboard({
  playerName,
  playerHandle,
  runs,
  upcomingRuns,
  registeredRunIds,
  registeringRunId,
  onRegisterRun,
  onOpenRuns,
  onOpenProfile,
  onOpenSupport,
  onOpenCommunity,
}: AscendDashboardProps) {
  const [newsIndex, setNewsIndex] = useState(0);
  const [broadcast, setBroadcast] = useState<LiveBroadcastState>(getLiveBroadcastState);
  const videoRef = useRef<HTMLVideoElement>(null);
  const displayHandle = `@${playerHandle.replace(/^#|^@/, '').replace(/\s+/g, '').toUpperCase() || 'PLAYER'}`;
  const visibleNews = Array.from({ length: Math.min(3, NEWS.length) }, (_, index) => NEWS[(newsIndex + index) % NEWS.length]);

  useEffect(() => subscribeToLiveBroadcast(setBroadcast), []);

  useEffect(() => {
    if (videoRef.current) videoRef.current.srcObject = broadcast.stream;
  }, [broadcast.stream]);

  const moveNews = (direction: -1 | 1) => {
    setNewsIndex((current) => (current + direction + NEWS.length) % NEWS.length);
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] p-4 font-sans text-white md:p-6">
      <header className="mb-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-cyan-500/30 bg-[#131b2e] p-4 shadow-lg shadow-cyan-500/5 md:flex-row md:items-center">
        <div className="flex items-center space-x-3">
          <div className="rounded-lg border border-cyan-500/40 bg-cyan-500/20 p-2 text-sm font-bold tracking-wider text-cyan-400">ASCEND PWA</div>
          <div>
            <h1 className="text-xl font-black tracking-wide md:text-2xl">WELCOME BACK, <span className="text-cyan-400">{displayHandle}</span></h1>
            <p className="mt-1 text-xs text-gray-400">{playerName}</p>
          </div>
        </div>
        <div className="mt-1 flex items-center gap-4 md:mt-0">
          <div className="flex items-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-300">
            <Radio className={`mr-1.5 h-3.5 w-3.5 ${runs.length ? 'animate-pulse text-red-500' : 'text-slate-500'}`} />
            {runs.length ? `${runs.length} OPEN ${runs.length === 1 ? 'RUN' : 'RUNS'}` : 'NO OPEN RUNS'}
          </div>
          <button type="button" onClick={onOpenProfile} className="text-sm font-medium text-gray-300 hover:text-white">Profile</button>
          <button type="button" onClick={onOpenSupport} className="flex items-center gap-1 text-sm font-medium text-gray-300 hover:text-white"><Bell className="h-4 w-4" /> Support</button>
        </div>
      </header>

      <section className="mb-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-extrabold tracking-wider text-gray-200">LATEST NEWS &amp; UPDATES</h2>
          <div className="flex space-x-2">
            <button type="button" onClick={() => moveNews(-1)} aria-label="Previous news" className="rounded bg-gray-800 p-1 text-gray-300 hover:bg-gray-700"><ChevronLeft className="h-4 w-4" /></button>
            <button type="button" onClick={() => moveNews(1)} aria-label="Next news" className="rounded bg-gray-800 p-1 text-gray-300 hover:bg-gray-700"><ChevronRight className="h-4 w-4" /></button>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {visibleNews.map((news) => <NewsCard key={news.title} {...news} />)}
        </div>
      </section>

      <section className="mb-8">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold tracking-wider text-gray-200">LIVE ACTIVE RUNS</h2>
          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/20 px-2.5 py-1 text-xs font-bold text-emerald-400">{runs.length} OPEN</span>
        </div>
        <div className="relative mb-4 flex h-40 w-full items-center justify-center overflow-hidden rounded-xl border border-gray-800 bg-[#111827]">
          <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]" />
          {runs.length > 0 ? (
            <div className="relative z-10 flex flex-wrap justify-center gap-2 px-4">
              {runs.slice(0, 4).map((run) => (
                <span key={run.id} className="flex items-center rounded-full bg-emerald-500 px-2 py-1 text-xs font-bold text-black shadow-lg">
                  <span className="mr-1 h-2 w-2 animate-ping rounded-full bg-white" />{run.location}
                </span>
              ))}
            </div>
          ) : (
            <div className="relative z-10 text-center">
              <MapPin className="mx-auto h-7 w-7 text-slate-600" />
              <p className="mt-2 text-xs text-gray-500">No open runs to display yet.</p>
            </div>
          )}
          <p className="absolute bottom-2 right-3 z-10 text-[9px] text-gray-600">Run locations</p>
        </div>
        {runs.length ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {runs.slice(0, 3).map((run, index) => (
              <RunCard
                key={run.id}
                title={run.name}
                location={run.location}
                time={run.time}
                status={run.status || 'Open'}
                statusColor={['bg-red-500', 'bg-emerald-500', 'bg-amber-500'][index]}
                actionLabel="VIEW RUNS"
                onAction={onOpenRuns}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-gray-800 bg-[#131b2e]/60 p-5 text-center">
            <p className="text-sm font-semibold text-gray-300">No live runs right now</p>
            <p className="mt-1 text-xs text-gray-500">Browse upcoming runs or create one from the UBA Runs dashboard.</p>
            <button type="button" onClick={onOpenRuns} className="mt-3 rounded-lg bg-cyan-500 px-4 py-2 text-xs font-black tracking-wider text-slate-950 transition-colors hover:bg-cyan-400">BROWSE RUNS</button>
          </div>
        )}
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-extrabold tracking-wider text-gray-200">JUST JOINED &amp; STREAMING</h2>
        </div>
        {broadcast.isLive && broadcast.stream ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <StreamCard
              user={displayHandle}
              action={broadcast.title || 'is streaming live'}
              stream={broadcast.stream}
              orientation={broadcast.orientation}
              onOpenCommunity={onOpenCommunity}
              videoRef={videoRef}
            />
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-gray-800 bg-[#131b2e]/60 p-5 text-center">
            <Video className="mx-auto h-6 w-6 text-slate-600" />
            <p className="mt-2 text-sm font-semibold text-gray-300">No active broadcasts</p>
            <p className="mt-1 text-xs text-gray-500">Go live from your Player Profile to feature your stream here.</p>
            <button type="button" onClick={onOpenProfile} className="mt-3 rounded-lg border border-cyan-500/30 px-4 py-2 text-xs font-bold text-cyan-300 hover:bg-cyan-500/10">OPEN PROFILE</button>
          </div>
        )}
      </section>

      {upcomingRuns.length > 0 && (
        <section className="mt-8">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-extrabold tracking-wider text-gray-200">UPCOMING RUNS</h2>
            <button type="button" onClick={onOpenRuns} className="text-xs font-bold text-cyan-400 hover:text-cyan-300">VIEW ALL</button>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {upcomingRuns.map((run) => {
              const registered = registeredRunIds.includes(run.id);
              return (
                <RunCard
                  key={run.id}
                  title={run.name}
                  location={run.location}
                  time={run.time}
                  status={registered ? 'Registered' : 'Upcoming'}
                  statusColor={registered ? 'bg-emerald-500' : 'bg-cyan-500'}
                  actionLabel={registered ? 'REGISTERED' : registeringRunId === run.id ? 'REGISTERING…' : 'JOIN RUN'}
                  disabled={registered || registeringRunId !== null}
                  onAction={() => onRegisterRun(run)}
                />
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

function NewsCard({ tag, title, desc, gradient }: { tag: string; title: string; desc: string; gradient: string }) {
  return (
    <article className={`flex flex-col justify-between rounded-xl border bg-gradient-to-br p-4 shadow-md ${gradient}`}>
      <div>
        <span className="rounded border border-cyan-500/20 bg-cyan-950/60 px-2 py-0.5 text-[10px] font-bold tracking-widest text-cyan-300">{tag}</span>
        <h3 className="mt-2 text-base font-bold">{title}</h3>
        <p className="mt-1 line-clamp-2 text-xs text-gray-300">{desc}</p>
      </div>
    </article>
  );
}

function RunCard({ title, location, time, status, statusColor, actionLabel, onAction, disabled = false }: {
  title: string;
  location: string;
  time: string;
  status: string;
  statusColor: string;
  actionLabel: string;
  onAction: () => void;
  disabled?: boolean;
}) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-gray-800 bg-[#131b2e] p-4 transition-all hover:border-cyan-500/50">
      <div>
        <div className="mb-1 flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-white">{title}</h3>
          <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${statusColor} ${status === 'Upcoming' || status === 'Open' ? '' : 'animate-pulse'}`} aria-label={status} />
        </div>
        <p className="flex items-center gap-1 text-xs text-gray-400"><MapPin className="h-3.5 w-3.5" />{location}</p>
        <p className="mt-1 flex items-center gap-1 text-xs text-gray-400"><Calendar className="h-3.5 w-3.5" />{time}</p>
        <p className="mt-2 flex items-center text-xs font-semibold text-cyan-400"><Users className="mr-1 h-3.5 w-3.5" />{status.toUpperCase()}</p>
      </div>
      <button type="button" onClick={onAction} disabled={disabled} className="mt-4 w-full rounded-lg bg-cyan-500 py-2 text-xs font-black tracking-wider text-slate-950 transition-colors hover:bg-cyan-400 disabled:cursor-default disabled:bg-slate-800 disabled:text-slate-400">{actionLabel}</button>
    </article>
  );
}

function StreamCard({ user, action, stream, orientation, onOpenCommunity, videoRef }: {
  user: string;
  action: string;
  stream: MediaStream;
  orientation: LiveBroadcastState['orientation'];
  onOpenCommunity: () => void;
  videoRef: RefObject<HTMLVideoElement>;
}) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-gray-800 bg-[#131b2e] shadow-md">
      <div className={`relative flex h-36 items-center justify-center border-b border-gray-800 bg-gradient-to-r from-cyan-900 to-indigo-950 p-3 ${orientation === 'vertical' ? 'mx-auto aspect-[9/16] w-32' : 'w-full'}`}>
        <video ref={videoRef} autoPlay playsInline muted className="absolute inset-0 h-full w-full object-cover" aria-label={`${user} live broadcast`} />
        <span className="absolute left-2 top-2 z-10 animate-pulse rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-black text-white">LIVE</span>
        <div className="pointer-events-none absolute bottom-2 left-2 z-10 flex items-center gap-1 rounded bg-black/60 px-2 py-1 text-[10px] text-white">
          <UserRound className="h-3 w-3" />{user}
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 p-3">
        <div className="min-w-0">
          <p className="truncate text-xs font-bold text-white">{user}</p>
          <p className="truncate text-[11px] text-gray-400">{action}</p>
        </div>
        <button type="button" onClick={onOpenCommunity} className="shrink-0 rounded-lg border border-cyan-500/30 bg-gray-800 px-2.5 py-1.5 text-[10px] font-bold text-cyan-400 hover:bg-gray-700">Live chat</button>
      </div>
      <span className="sr-only">{stream.active ? 'Broadcast media is active' : 'Broadcast media is inactive'}</span>
    </article>
  );
}
