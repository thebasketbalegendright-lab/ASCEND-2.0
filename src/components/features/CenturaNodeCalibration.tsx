import { useEffect, useState, type ReactNode } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import {
  CENTURA_RUN_IDS,
  joinCenturaQueue,
  leaveCenturaQueue,
  subscribeToCenturaQueue,
  type CenturaQueueState,
  type CenturaRunId,
} from '@/lib/centuraQueue';
import { trackEvent } from '@/lib/analytics';
import {
  COURT_LOBBY_CAPACITY,
  createCourtCheckIn,
  leaveCourtCheckIn,
  subscribeToNodeCheckIns,
  type CourtCheckIn,
  type QueueConnectionStatus,
} from '@/lib/supabase/courtLobby';
import { ArrowLeft, MapPin, MessageCircle, Radio, Send, Shield, Sparkles, Users, Zap } from 'lucide-react';
import AscendicastLobby, { type FanJoinEvent } from './AscendicastLobby';
import AscendiClipsPanel, { type ClipRequest, type RecentAscendiClip } from './AscendiClipsPanel';

interface CheckInResult {
  pointsAwarded: number;
  arenaId: string;
  arenaName: string;
}

interface CenturaNodeCalibrationProps {
  userName?: string;
  meritScore?: number;
  playerLevel?: number;
  onConfirmCheckIn?: (data: CheckInResult) => void;
  onClipSaved?: (points: number) => void;
  onLeaveLobby?: () => void;
}

const RUNS: Array<{ id: CenturaRunId; label: string }> = [
  { id: 'request-1v1', label: 'Request 1v1' },
  { id: 'request-2v2', label: 'Request 2v2' },
  { id: 'request-3v3', label: 'Request 3v3' },
  { id: 'request-5v5', label: 'Request 5v5' },
];
const MAX_RUN_PLAYERS = 10;

export default function CenturaNodeCalibration({
  userName = 'ANDYHOOPZ123',
  meritScore = 0,
  playerLevel = 1,
  onConfirmCheckIn,
  onClipSaved,
  onLeaveLobby,
}: CenturaNodeCalibrationProps) {
  const { user } = useAuth();
  const [checkInPoints, setCheckInPoints] = useState(0);
  const [runQueues, setRunQueues] = useState<Record<CenturaRunId, CenturaQueueState>>(() =>
    Object.fromEntries(CENTURA_RUN_IDS.map((runId) => [runId, { count: 0, joined: false }])) as Record<CenturaRunId, CenturaQueueState>,
  );
  const [queuePending, setQueuePending] = useState<CenturaRunId | null>(null);
  const [queueMessage, setQueueMessage] = useState('');
  const [checkInStatus, setCheckInStatus] = useState<'idle' | 'checking' | 'confirmed' | 'error'>('idle');
  const [checkInMessage, setCheckInMessage] = useState('');
  const [studioActive, setStudioActive] = useState(false);
  const [fanJoinEvent, setFanJoinEvent] = useState<FanJoinEvent | null>(null);
  const [clipRequest, setClipRequest] = useState<ClipRequest | null>(null);
  const [recentClips, setRecentClips] = useState<RecentAscendiClip[]>([]);
  const [broadcastLive, setBroadcastLive] = useState(false);
  const [clipCreating, setClipCreating] = useState(false);
  const [lobbyRoles, setLobbyRoles] = useState<Array<'fan' | 'player'>>(() => {
    try {
      return JSON.parse(localStorage.getItem('uba_centura_lobby_roles') || '[]');
    } catch {
      return [];
    }
  });
  const [courtCheckIns, setCourtCheckIns] = useState<CourtCheckIn[]>([]);
  const [queueConnection, setQueueConnection] = useState<QueueConnectionStatus>('connecting');
  const [roleCheckInPending, setRoleCheckInPending] = useState<'fan' | 'player' | null>(null);
  const [leaveCheckInPending, setLeaveCheckInPending] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatFeed, setChatFeed] = useState([
    { name: 'COURTSIDE_KAI', text: 'Centura run is heating up.', tone: 'text-cyan-300' },
    { name: 'HOOPVISION', text: 'Next bucket wins this possession.', tone: 'text-violet-300' },
    { name: 'NODEWATCH', text: 'Who has the next three?', tone: 'text-amber-300' },
  ]);

  const displayName = userName.trim() || 'ANDYHOOPZ123';
  const handleName = displayName.replace(/\s+/g, '_').toUpperCase();

  useEffect(() => {
    if (!user?.id) return;
    const unsubscribes = CENTURA_RUN_IDS.map((runId) =>
      subscribeToCenturaQueue(
        runId,
        (state) => setRunQueues((current) => ({ ...current, [runId]: state })),
        (error) => {
          console.error(`Centura queue listener failed for ${runId}:`, error);
          setQueueMessage('Live queue updates are temporarily unavailable.');
        },
      ),
    );
    return () => unsubscribes.forEach((unsubscribe) => unsubscribe());
  }, [user?.id]);

  useEffect(
    () => subscribeToNodeCheckIns(setCourtCheckIns, setQueueConnection),
    [],
  );

  const toggleQueue = async (runId: CenturaRunId) => {
    if (queuePending) return;
    const joining = !runQueues[runId].joined;
    setQueuePending(runId);
    setQueueMessage('');
    try {
      if (joining) {
        await joinCenturaQueue(runId);
      } else {
        await leaveCenturaQueue(runId);
      }
      trackEvent('run_queue_changed', { action: joining ? 'joined' : 'left', run_type: runId });
    } catch (error) {
      console.error('Unable to update Centura queue:', error);
      setQueueMessage(error instanceof Error ? error.message : 'Queue could not be updated. Please try again.');
    } finally {
      setQueuePending(null);
    }
  };

  const toggleLobbyRole = async (role: 'fan' | 'player') => {
    if (!user?.id || roleCheckInPending) {
      setQueueMessage(user?.id ? 'A check-in is already being submitted.' : 'Sign in before joining the court lobby.');
      return;
    }
    if (courtCheckIns.length >= COURT_LOBBY_CAPACITY) {
      setQueueMessage('The Centura Parc lobby is currently full.');
      return;
    }
    setRoleCheckInPending(role);
    setQueueMessage('');
    try {
      await createCourtCheckIn({ role });
      const next: Array<'fan' | 'player'> = [role];
      setLobbyRoles(next);
      localStorage.setItem('uba_centura_lobby_roles', JSON.stringify(next));
      trackEvent('lobby_role_queue_changed', { action: 'joined', role });
      if (role === 'fan') {
        setFanJoinEvent({
          id: Date.now(),
          username: user.username || user.fullName || handleName,
          nodeName: user.node || 'Centura Parc Blacktop',
        });
      }
    } catch (error) {
      console.error('Supabase court lobby check-in failed:', error);
      setQueueMessage(error instanceof Error ? error.message : 'Check-in could not be submitted.');
      setQueueConnection('unavailable');
    } finally {
      setRoleCheckInPending(null);
    }
  };

  const confirmCheckIn = async () => {
    if (!user?.id || checkInStatus === 'checking' || checkInStatus === 'confirmed') return;
    setCheckInStatus('checking');
    setCheckInMessage('');
    try {
      const alreadyInLiveQueue = courtCheckIns.some((checkIn) => checkIn.user_id === user.id);
      if (!alreadyInLiveQueue) {
        await createCourtCheckIn({ role: lobbyRoles[0] ?? (user.role === 'ascendite' ? 'fan' : 'player') });
      }
      const result = { pointsAwarded: 10, arenaId: 'centura-dome', arenaName: 'Centura Parc' };
      setCheckInPoints((previous) => previous + result.pointsAwarded);
      setCheckInStatus('confirmed');
      setCheckInMessage('Check-in confirmed. Node access granted.');
      localStorage.setItem('uba_objective_node_supporter', '1');
      onConfirmCheckIn?.(result);
    } catch (error) {
      setCheckInStatus('error');
      setCheckInMessage(error instanceof Error ? error.message : 'Check-in could not be verified. Please try again.');
    }
  };

  const leaveCheckIn = async () => {
    if (!user?.id || leaveCheckInPending) return;
    setLeaveCheckInPending(true);
    setCheckInMessage('');
    setQueueMessage('');
    try {
      await leaveCourtCheckIn({});
      setLobbyRoles([]);
      localStorage.removeItem('uba_centura_lobby_roles');
      setCheckInStatus('idle');
      setCheckInMessage('You left the Centura Parc check-in queue.');
      trackEvent('lobby_role_queue_changed', { action: 'left', role: 'check-in' });
    } catch (error) {
      console.error('Unable to leave Supabase court lobby:', error);
      setQueueMessage(error instanceof Error ? error.message : 'Could not leave the check-in queue.');
    } finally {
      setLeaveCheckInPending(false);
    }
  };

  const sendChatMessage = () => {
    const text = chatMessage.trim();
    if (!text) return;
    setChatFeed((current) => [...current, { name: handleName, text, tone: 'text-emerald-300' }]);
    setChatMessage('');
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#030712] px-3 pb-10 pt-3 text-white sm:px-5 lg:px-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(34,211,238,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.07)_1px,transparent_1px)] [background-size:36px_36px]" />
      <div className="relative mx-auto max-w-[1400px]">
        <header className="mb-4 flex flex-col gap-3 rounded-2xl border border-cyan-500/25 bg-[#07111e]/95 px-4 py-3 shadow-[0_0_22px_rgba(34,211,238,0.1)] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/60 bg-cyan-400/10 shadow-[0_0_16px_rgba(34,211,238,.25)]"><Shield className="h-6 w-6 text-cyan-200" /></div>
            <div><p className="font-mono text-sm font-black uppercase tracking-[0.2em] text-white">UBA</p><p className="text-[8px] font-black uppercase tracking-[0.22em] text-cyan-400">Court Lobby</p></div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setStudioActive(true);
                document.getElementById('ascendicast-go-live')?.click();
              }}
              className="flex items-center gap-2 rounded-full bg-cyan-400 px-4 py-1.5 text-sm font-bold text-black shadow-[0_0_12px_rgba(34,211,238,0.4)] transition-all hover:bg-cyan-300"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-900 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-black" />
              </span>
              {studioActive ? 'STUDIO READY' : 'GO LIVE'}
            </button>
            <div className="flex items-center gap-3 rounded-full border border-slate-700 bg-slate-950/80 px-4 py-2"><Users className="h-4 w-4 text-cyan-300" /><div><p className="text-[9px] font-black uppercase text-white">{handleName}</p><p className="text-[8px] font-bold uppercase tracking-wider text-slate-500">Level {playerLevel}</p></div></div>
            <div className="flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-300" /><div><p className="text-[8px] font-black uppercase tracking-wider text-emerald-300">Active Node</p><p className="text-[9px] font-black uppercase text-white">Centura Parc Blacktop</p></div></div>
          </div>
        </header>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.85fr)_minmax(300px,1fr)]">
          <main className="space-y-4">
            <Panel title="Live Broadcast: Centura Parc">
              <div className="flex flex-col gap-3 xl:flex-row">
                <div className="min-w-0 flex-1">
                  <AscendicastLobby
                    nodeName="Centura Parc Blacktop"
                    meritScore={meritScore}
                    boxScore={{ home: 0, away: 0, clock: '05:42' }}
                    onClipSaved={onClipSaved}
                    fanJoinEvent={fanJoinEvent}
                    clipRequest={clipRequest}
                    onLiveChange={setBroadcastLive}
                    onCreatingChange={setClipCreating}
                    onClipCreated={(request) => setRecentClips((current) => [{ ...request, createdAt: new Date().toISOString(), views: 0, boosted: false }, ...current])}
                    onClipRequestFinished={() => setClipRequest(null)}
                  />
                </div>
                <AscendiClipsPanel isLive={broadcastLive} isCreating={clipCreating} recentClips={recentClips} onCreateClip={setClipRequest} />
              </div>
            </Panel>

            <Panel title="Hype Chat & Predictions">
              <div className="max-h-56 space-y-2 overflow-y-auto pr-1">
                {chatFeed.map((message, index) => <div key={`${message.name}-${index}`} className="rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2"><p className={`text-[8px] font-black uppercase tracking-wider ${message.tone}`}>{message.name}</p><p className="mt-1 text-[10px] text-slate-300">{message.text}</p></div>)}
              </div>
              <div className="mt-3 flex gap-2">
                <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-slate-700 bg-slate-950 px-3"><MessageCircle className="h-3.5 w-3.5 text-slate-600" /><input value={chatMessage} onChange={(event) => setChatMessage(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && sendChatMessage()} placeholder="Drop hype or a prediction…" className="min-w-0 flex-1 bg-transparent py-3 text-[10px] text-white outline-none placeholder:text-slate-700" /></div>
                <button type="button" onClick={sendChatMessage} className="rounded-lg border border-cyan-300/50 bg-cyan-400 px-4 text-slate-950"><Send className="h-4 w-4" /></button>
              </div>
            </Panel>
          </main>

          <aside className="space-y-4">
            <Panel title="Your Status">
              <div className="flex items-center gap-3"><div className="flex h-14 w-14 items-center justify-center rounded-full border border-cyan-300/60 bg-cyan-400/10"><Shield className="h-7 w-7 text-cyan-200" /></div><div><p className="text-[9px] font-black uppercase tracking-widest text-slate-500">Active Rating</p><p className="mt-1 text-xl font-black uppercase text-white">Unranked</p></div></div>
              <div className="mt-3 flex items-end justify-between rounded-lg border border-cyan-400/25 bg-cyan-400/[0.06] p-3"><div><p className="text-[8px] font-black uppercase tracking-widest text-slate-500">Merit Points</p><p className="mt-1 text-3xl font-black text-cyan-300">{meritScore}</p></div><Sparkles className="h-5 w-5 text-amber-300" /></div>
            </Panel>

            <Panel title="Check-in Queue">
              <div className="relative flex h-36 items-center justify-center overflow-hidden rounded-xl border border-cyan-400/30 bg-[#06101b]">
                {[112, 80, 48].map((size) => <div key={size} className="absolute rounded-full border border-cyan-400/25" style={{ width: size, height: size }} />)}
                <div className="absolute left-1/2 top-1/2 h-px w-14 origin-left -rotate-45 bg-gradient-to-r from-cyan-300 to-transparent" />
                <div className="relative flex h-10 w-10 items-center justify-center rounded-full border border-cyan-300 bg-cyan-400/20 shadow-[0_0_25px_rgba(34,211,238,0.65)]"><MapPin className="h-5 w-5 text-cyan-200" /></div>
              </div>
              <p className={`mt-3 text-center text-[9px] font-black uppercase tracking-widest ${queueConnection === 'live' ? 'text-emerald-300' : queueConnection === 'connecting' ? 'text-amber-300' : 'text-rose-300'}`}>{queueConnection === 'live' ? '🟢 Queue Engine Live' : queueConnection === 'connecting' ? 'Connecting Queue Engine…' : '🔴 Live queue updates are temporarily unavailable'}</p>
              <p className="mt-2 text-center text-xs font-black uppercase tracking-widest text-cyan-200">{Math.min(courtCheckIns.length, COURT_LOBBY_CAPACITY)}/{COURT_LOBBY_CAPACITY} Players in Queue</p>
              <div className="mx-auto mt-2 flex max-w-[220px] gap-1">{Array.from({ length: COURT_LOBBY_CAPACITY }, (_, slot) => <span key={slot} className={`h-3 flex-1 rounded-sm border ${slot < courtCheckIns.length ? 'border-cyan-300 bg-cyan-300' : 'border-slate-700 bg-slate-900'}`} />)}</div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {(['fan', 'player'] as const).map((role) => {
                  const joined = lobbyRoles.includes(role);
                  return <button key={role} type="button" disabled={roleCheckInPending !== null || courtCheckIns.length >= COURT_LOBBY_CAPACITY} onClick={() => void toggleLobbyRole(role)} className={`rounded-lg border py-2.5 text-[8px] font-black uppercase tracking-wider transition disabled:cursor-not-allowed disabled:opacity-45 ${joined ? 'border-emerald-300/60 bg-emerald-400/15 text-emerald-200' : 'border-violet-400/40 bg-violet-400/10 text-violet-200 hover:bg-violet-400/20'}`}>{roleCheckInPending === role ? 'Checking In…' : joined ? `Joined as ${role}` : `Join as ${role}`}</button>;
                })}
              </div>
              <button type="button" onClick={confirmCheckIn} disabled={checkInStatus === 'checking' || checkInStatus === 'confirmed'} className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-cyan-300/60 bg-cyan-400/10 py-2.5 text-[9px] font-black uppercase tracking-widest text-cyan-200 disabled:opacity-50"><Radio className="h-3.5 w-3.5" />{checkInStatus === 'confirmed' ? 'Checked In' : checkInStatus === 'checking' ? 'Confirming…' : 'Confirm Check-In'}</button>
              <button type="button" onClick={() => void leaveCheckIn()} disabled={leaveCheckInPending || !user?.id || !courtCheckIns.some((checkIn) => checkIn.user_id === user.id)} className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg border border-rose-400/45 bg-rose-500/10 py-2.5 text-[9px] font-black uppercase tracking-widest text-rose-200 transition hover:bg-rose-500/20 disabled:cursor-not-allowed disabled:opacity-35"><ArrowLeft className="h-3.5 w-3.5" />{leaveCheckInPending ? 'Leaving…' : 'Leave Check-In'}</button>
            </Panel>

            <Panel title="Request Run">
              <div className="space-y-2">
                {RUNS.map((run) => {
                  const queue = runQueues[run.id];
                  const pending = queuePending === run.id;
                  return <div key={run.id} className="flex items-center gap-3 rounded-xl border border-slate-800 bg-[#06101a] p-2.5"><div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-400/5"><Users className="h-4 w-4 text-cyan-300" /></div><div className="min-w-0 flex-1"><p className="text-[10px] font-black uppercase tracking-wider text-white">{run.label}</p><p className="mt-0.5 text-[8px] font-bold uppercase text-slate-600">{queue.count}/{MAX_RUN_PLAYERS} Players · {queue.joined ? 'Request active' : 'Matchmaking open'}</p></div><button type="button" disabled={queuePending !== null} onClick={() => toggleQueue(run.id)} className={`rounded-lg border px-3 py-2 text-[9px] font-black uppercase disabled:opacity-50 ${queue.joined ? 'border-emerald-300/60 bg-emerald-400/15 text-emerald-200' : 'border-cyan-300/50 bg-cyan-400/10 text-cyan-200'}`}>{pending ? 'UPDATING…' : queue.joined ? 'LEAVE' : 'REQUEST >'}</button></div>;
                })}
              </div>
              {queueMessage && <p className="mt-3 text-center text-[9px] font-bold text-rose-300">{queueMessage}</p>}
            </Panel>
          </aside>
        </div>

        {checkInMessage && <p className={`mt-3 rounded-xl border px-3 py-2 text-center text-[10px] font-black uppercase tracking-wider ${checkInStatus === 'error' ? 'border-rose-400/40 bg-rose-400/10 text-rose-200' : 'border-emerald-400/40 bg-emerald-400/10 text-emerald-200'}`}>{checkInMessage}</p>}
        {onLeaveLobby && <button type="button" onClick={onLeaveLobby} className="mt-4 flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2.5 text-[9px] font-black uppercase tracking-widest text-slate-400 transition hover:border-rose-400/50 hover:text-rose-300"><ArrowLeft className="h-3.5 w-3.5" /> Leave Lobby</button>}
        <footer className="mt-5 flex items-center justify-center gap-2 text-[9px] font-black uppercase tracking-[0.25em] text-slate-600"><Zap className="h-3 w-3 text-cyan-500" /> Session +{checkInPoints} AP</footer>
      </div>
    </section>
  );
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return <section className="rounded-2xl border border-cyan-400/35 bg-[#091722]/90 p-3 shadow-[0_0_18px_rgba(34,211,238,0.1)]"><h2 className="mb-3 text-[10px] font-black uppercase tracking-[0.18em] text-cyan-200">{title}</h2>{children}</section>;
}