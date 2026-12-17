import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Activity,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Flame,
  MessageSquare,
  Send,
  Shield,
  Smile,
  ThumbsDown,
  Trophy,
  Users,
  Zap,
  X,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { LeaderboardWidget } from '@/components/LeaderBoardWiget';
import AscendicastLobby from './AscendicastLobby';
import AscendiClipsPanel, { type ClipRequest, type RecentAscendiClip } from './AscendiClipsPanel';
import { getLiveBroadcastState, subscribeToLiveBroadcast } from '@/lib/liveBroadcast';

type LobbyTab = 'chat' | 'rankings' | 'profile';
type LobbyMessage = {
  id: string;
  user: string;
  badge: string;
  text: string;
  time: string;
  isSystem?: boolean;
};

type PredictionOutcomeId = 'option-1' | 'option-2';
type PredictionOutcome = {
  id: PredictionOutcomeId;
  label: string;
  totalPoints: number;
  totalVotes: number;
  color: string;
  bar: string;
};

const STAKE_OPTIONS = [50, 100, 250] as const;
const EMOTE_TOKEN_PATTERN = /^\[(dunk|ankle|heater|clutch)\]$/;

type EmoteName = 'dunk' | 'ankle' | 'heater' | 'clutch';
type LobbyPrediction = {
  id: string;
  question: string;
  outcomes: PredictionOutcome[];
};

type Emote = {
  label: string;
  icon: string;
  chatTag: string;
};

const EMOTES: Emote[] = [
  { label: 'SLAM DUNK', icon: '🏀🔥', chatTag: '[dunk]' },
  { label: 'ANKLE BREAKER', icon: '👟💥', chatTag: '[ankle]' },
  { label: 'HEATER', icon: '🔥⚡', chatTag: '[heater]' },
  { label: 'CLUTCH', icon: '🎯', chatTag: '[clutch]' },
];

const CROWD_REACTIONS = [
  { label: 'CHEER', icon: '🙌', Icon: Zap, color: 'text-cyan-200 hover:border-cyan-300/70 hover:bg-cyan-400/10' },
  { label: 'BOO', icon: '👎', Icon: ThumbsDown, color: 'text-blue-200 hover:border-blue-300/70 hover:bg-blue-400/10' },
  { label: 'FIRE', icon: '🔥', Icon: Flame, color: 'text-sky-200 hover:border-sky-300/70 hover:bg-sky-400/10' },
] as const;

interface UBACourtLobbyProps {
  userName: string;
  meritScore: number;
  ascendPoints: number;
  playerLevel: number;
  onClipSaved: (points: number) => void;
}

function currentTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function EmoteBadge({ name }: { name: EmoteName }) {
  const accent = name === 'ankle' ? 'text-blue-300' : name === 'clutch' ? 'text-white' : 'text-cyan-300';
  return (
    <span
      data-testid={`emote-${name}`}
      title={`:${name}:`}
      aria-label={`:${name}:`}
      className={`mx-0.5 inline-flex h-6 items-center gap-1 rounded-full border border-cyan-400/50 bg-cyan-950/80 px-2 align-middle text-[10px] font-bold ${accent} shadow-[0_0_8px_rgba(34,211,238,0.35)]`}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {name === 'dunk' && <>
          <path d="M7.5 4.5c2-1.6 5-1.3 6.7.7l2.2 2.6-2.7 2.4-2.2-2.5a1.2 1.2 0 0 0-1.7-.1L8.7 9" />
          <circle cx="10.5" cy="14" r="5.2" />
          <path d="M7 11.5c2.2 1.6 4.5 2.7 7.3 3M5.5 20h10M17 8h4M19 6v4" />
          <path d="M19 20c-1-.5-1.1-1.7-.5-2.8.4.4.6.8.6 1.2.5-.6.7-1 .7-1.8 1.1 1.1 1.3 2.4.7 3.2-.3.4-.8.6-1.5.2Z" />
        </>}
        {name === 'ankle' && <>
          <path d="m13 2-8 11h6l-1 9 9-13h-6l1-7Z" />
          <path d="M3 8h3M2 12h2M18 19h3" />
        </>}
        {name === 'heater' && <>
          <path d="M13.5 2.5c.8 3.5-2.5 4.5-1.5 7 1.2-1 2-2 2-3.5 3.1 2.1 5 5.2 4.2 8.5a6.3 6.3 0 0 1-12.4-1.4c0-2.4 1.2-4.3 3-6.1.1 2.3 1 3.4 2.1 4.1-.1-3.4 2.3-5.3 2.6-8.6Z" />
          <path d="m3 20 3-1M18 4l2-2M19 20l2 1" />
        </>}
        {name === 'clutch' && <>
          <circle cx="12" cy="13" r="8" />
          <path d="M9 2h6M12 5V3M12 13l3-2M12 13v-4M7 18l-2 2M17 18l2 2" />
          <circle cx="12" cy="13" r="1" />
        </>}
      </svg>
      <span className="sr-only">{`:${name}:`}</span>
    </span>
  );
}

function renderMessageText(text: string) {
  return text.split(/(\[(?:dunk|ankle|heater|clutch)\])/g).map((part, index) => {
    const match = part.match(EMOTE_TOKEN_PATTERN);
    return match
      ? <EmoteBadge key={`${match[1]}-${index}`} name={match[1] as EmoteName} />
      : part;
  });
}

export default function UBACourtLobby({
  userName,
  meritScore,
  ascendPoints,
  playerLevel,
  onClipSaved,
}: UBACourtLobbyProps) {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<LobbyTab>('chat');
  const [showExtraTabs, setShowExtraTabs] = useState(true);
  const [chatMessages, setChatMessages] = useState<LobbyMessage[]>([]);
  const [messageInput, setMessageInput] = useState('');
  const [activeDrawer, setActiveDrawer] = useState<'emotes' | 'predictions' | 'reactions' | 'ap' | null>(null);
  const [userXp, setUserXp] = useState(ascendPoints);
  const [isBroadcastLive, setIsBroadcastLive] = useState(false);
  const [broadcastTitle, setBroadcastTitle] = useState(getLiveBroadcastState().title);
  const [isCreatingClip, setIsCreatingClip] = useState(false);
  const [clipRequest, setClipRequest] = useState<ClipRequest | null>(null);
  const [recentClips, setRecentClips] = useState<RecentAscendiClip[]>([]);
  const [selectedOutcome, setSelectedOutcome] = useState<PredictionOutcomeId | null>(null);
  const [stakeAmount, setStakeAmount] = useState<number>(STAKE_OPTIONS[0]);
  const [lockedPrediction, setLockedPrediction] = useState<{ outcomeId: PredictionOutcomeId; amount: number } | null>(null);
  const [predictionError, setPredictionError] = useState('');
  const [activePrediction, setActivePrediction] = useState<LobbyPrediction | null>(null);
  const [isCreateFormOpen, setIsCreateFormOpen] = useState(false);
  const [createQuestion, setCreateQuestion] = useState('');
  const [createOptionA, setCreateOptionA] = useState('');
  const [createOptionB, setCreateOptionB] = useState('');
  const messageInputRef = useRef<HTMLInputElement>(null);
  const handle = (user?.username || userName || 'UBA_PLAYER').replace(/\s+/g, '_').toUpperCase();
  const canCreatePrediction = ['host', 'moderator', 'admin'].includes(String(user?.userType || '').toLowerCase()) || !isBroadcastLive;

  useEffect(() => subscribeToLiveBroadcast((broadcast) => {
    setBroadcastTitle(broadcast.title);
  }), []);

  useEffect(() => setUserXp(ascendPoints), [ascendPoints]);

  const toggleDrawer = (drawer: 'emotes' | 'predictions' | 'reactions' | 'ap') => {
    setActiveDrawer((current) => current === drawer ? null : drawer);
  };

  const selectChatEmote = (emote: Emote) => {
    setMessageInput((current) => current ? `${current} ${emote.chatTag}` : emote.chatTag);
    setActiveDrawer(null);
    messageInputRef.current?.focus();
  };

  const lockPrediction = () => {
    if (!activePrediction || !selectedOutcome || !STAKE_OPTIONS.some((amount) => amount === stakeAmount) || stakeAmount > userXp || lockedPrediction) return;
    const outcome = activePrediction.outcomes.find((item) => item.id === selectedOutcome);
    if (!outcome) return;

    setPredictionError('');
    setUserXp((balance) => balance - stakeAmount);
    setLockedPrediction({ outcomeId: selectedOutcome, amount: stakeAmount });
    setActivePrediction((current) => current && ({
      ...current,
      outcomes: current.outcomes.map((item) =>
        item.id === selectedOutcome
          ? { ...item, totalPoints: item.totalPoints + stakeAmount, totalVotes: item.totalVotes + 1 }
          : item,
      ),
    }));
    setChatMessages((current) => [...current, {
      id: `${Date.now()}-${Math.random()}`,
      user: 'SYSTEM',
      badge: 'PREDICTION',
      text: `${handle} wagered ${stakeAmount} AP on ${outcome.label}.`,
      time: currentTime(),
      isSystem: true,
    }]);
  };

  const createPrediction = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const question = createQuestion.trim();
    const optionA = createOptionA.trim();
    const optionB = createOptionB.trim();
    if (!question || !optionA || !optionB || optionA.toLowerCase() === optionB.toLowerCase()) {
      setPredictionError('Enter a question and two different prediction options.');
      return;
    }

    setActivePrediction({
      id: `prediction-${Date.now()}`,
      question,
      outcomes: [
        { id: 'option-1', label: optionA, totalPoints: 0, totalVotes: 0, color: 'text-blue-300', bar: 'bg-blue-500' },
        { id: 'option-2', label: optionB, totalPoints: 0, totalVotes: 0, color: 'text-cyan-200', bar: 'bg-cyan-400' },
      ],
    });
    setSelectedOutcome(null);
    setStakeAmount(STAKE_OPTIONS[0]);
    setLockedPrediction(null);
    setPredictionError('');
    setIsCreateFormOpen(false);
    setCreateQuestion('');
    setCreateOptionA('');
    setCreateOptionB('');
  };

  const clearPrediction = () => {
    if (lockedPrediction) setUserXp((balance) => balance + lockedPrediction.amount);
    setActivePrediction(null);
    setSelectedOutcome(null);
    setLockedPrediction(null);
    setStakeAmount(STAKE_OPTIONS[0]);
    setPredictionError('');
    setIsCreateFormOpen(false);
  };

  const sendCrowdReaction = (reaction: typeof CROWD_REACTIONS[number]) => {
    setChatMessages((current) => [...current, {
      id: `${Date.now()}-${Math.random()}`,
      user: handle,
      badge: 'CROWD',
      text: `${reaction.icon} ${reaction.label}`,
      time: currentTime(),
    }]);
    setActiveDrawer(null);
  };

  const sendMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = messageInput.trim();
    if (!text) return;
    setChatMessages((current) => [...current, {
      id: `${Date.now()}-${Math.random()}`,
      user: handle,
      badge: user?.userType === 'fan' ? 'FAN' : 'PLAYER',
      text,
      time: currentTime(),
    }]);
    setMessageInput('');
  };

  const requestClip = (request: ClipRequest) => {
    setClipRequest(request);
  };

  return (
    <div className="flex min-h-screen w-full flex-col gap-3 bg-[#05090e] p-3 font-mono text-slate-100 sm:p-4">
      <header className="flex flex-col justify-between gap-4 rounded-xl border border-[#142334] bg-[#080d14] p-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 p-2"><Shield className="h-6 w-6 text-cyan-400" /></div>
          <div>
            <h1 className="text-lg font-bold tracking-wider text-white"><span className="text-cyan-400">ASCENDICAST</span> // UBA COURT LOBBY</h1>
            <p className="text-xs text-slate-400">ACTIVE NODE: <span className="text-cyan-400">CENTURA PARC BLACKTOP</span></p>
          </div>
        </div>
      </header>

      <div className="grid flex-1 grid-cols-1 gap-4 lg:grid-cols-12">
        <main className="flex min-w-0 flex-col gap-3 lg:col-span-8">
          <div className="grid min-w-0 grid-cols-1 items-stretch gap-3 md:grid-cols-12">
            <aside className="min-w-0 md:col-span-4">
              <AscendiClipsPanel
                isLive={isBroadcastLive}
                isCreating={isCreatingClip}
                recentClips={recentClips}
                onCreateClip={requestClip}
                className="xl:w-full xl:shrink"
              />
            </aside>

            <section className="min-w-0 overflow-hidden rounded-xl border border-[#142334] bg-[#080d14] md:col-span-8">
              <AscendicastLobby
                nodeName="Centura Parc Blacktop"
                meritScore={meritScore}
                clipRequest={clipRequest}
                onClipSaved={onClipSaved}
                onLiveChange={setIsBroadcastLive}
                onCreatingChange={setIsCreatingClip}
                fixedCanvas
                onClipCreated={(request) => {
                  setRecentClips((current) => [{ ...request, createdAt: new Date().toISOString(), views: 0, boosted: false }, ...current]);
                }}
                onClipRequestFinished={() => setClipRequest(null)}
              />
            </section>
          </div>
        </main>

        <section className="flex h-[540px] flex-col overflow-hidden rounded-xl border border-[#142334] bg-[#080d14] lg:col-span-4">
          <div className="flex items-center border-b border-[#142334] bg-[#060a10]">
            <div className="flex min-w-0 flex-1">
              {([
                { id: 'chat', label: 'LIVE CHAT', icon: MessageSquare },
                ...(showExtraTabs ? [
                  { id: 'rankings', label: 'LEADERBOARD', icon: Trophy },
                  { id: 'profile', label: 'STATUS', icon: Activity },
                ] : []),
              ] as const).map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  aria-pressed={activeTab === id}
                  className={`flex-1 border-b-2 px-1 py-3 text-[10px] font-bold transition-all sm:text-xs ${activeTab === id ? 'border-blue-400 bg-[#080d14] text-blue-300' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
                >
                  <span className="flex items-center justify-center gap-1.5 sm:gap-2"><Icon className="h-4 w-4 shrink-0" />{label}</span>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                if (showExtraTabs) setActiveTab('chat');
                setShowExtraTabs(!showExtraTabs);
              }}
              aria-label={showExtraTabs ? 'Hide leaderboard and status tabs' : 'Show leaderboard and status tabs'}
              aria-expanded={showExtraTabs}
              className="mx-2 rounded-md border border-blue-500/30 bg-blue-950/30 p-1.5 text-blue-300 transition hover:border-blue-300/60 hover:bg-blue-500/15 hover:text-cyan-200"
            >
              {showExtraTabs ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
          </div>

          {activeTab === 'chat' && (
            <div className="flex min-h-0 flex-1 flex-col justify-between p-4">
              <div className="min-h-0 flex-1 space-y-3 overflow-y-auto pr-1">
                {chatMessages.length === 0 && <p className="py-8 text-center text-xs text-slate-600">No chat messages yet. Start the conversation.</p>}
                {chatMessages.map((message) => (
                  <div key={message.id} className={`flex items-start gap-2 rounded-lg border p-2.5 text-xs ${message.isSystem ? 'border-blue-500/40 bg-blue-950/30 text-blue-200' : 'border-[#132336] bg-[#0c1622]'}`}>
                    <span className="mt-0.5 shrink-0 text-[10px] text-slate-500">{message.time}</span>
                    <span className={`rounded border px-1.5 py-0.5 text-[9px] font-bold ${message.isSystem ? 'border-blue-500/40 bg-blue-500/20 text-blue-300' : 'border-cyan-500/30 bg-cyan-500/20 text-cyan-300'}`}>{message.badge}</span>
                    <span className={`shrink-0 font-bold ${message.isSystem ? 'text-blue-300' : 'text-slate-300'}`}>{message.user}:</span>
                    <span className="break-all font-sans text-slate-200">
                      {renderMessageText(message.text)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="relative mt-3">
                {activeDrawer === 'emotes' && (
                  <div role="dialog" aria-label="Select a chat emote" className="absolute bottom-full left-0 right-0 z-30 mb-2 rounded-xl border border-blue-500/40 bg-[#060a10] p-3 shadow-2xl">
                    <div className="mb-2 flex items-center justify-between border-b border-slate-800 pb-1.5 text-[10px] font-mono uppercase text-slate-400">
                      <span>Select reaction</span>
                      <button type="button" onClick={() => setActiveDrawer(null)} aria-label="Close emotes" className="text-slate-400 hover:text-blue-400"><X className="h-3.5 w-3.5" /></button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {EMOTES.map((emote) => (
                        <button
                          key={emote.chatTag}
                          type="button"
                          onClick={() => selectChatEmote(emote)}
                          className="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-[#0a1019] px-2.5 py-2 text-left text-xs font-bold text-slate-200 transition hover:border-blue-500/50 hover:bg-blue-950/40"
                        >
                          <span className="truncate">{emote.icon} {emote.label}</span>
                          <span className="shrink-0 font-mono text-[10px] text-blue-300">{emote.chatTag}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {activeDrawer === 'predictions' && (
                  <div role="dialog" aria-label="Live run prediction" className="absolute bottom-full left-0 right-0 z-30 mb-2 max-h-[min(70vh,520px)] overflow-y-auto rounded-xl border border-blue-500/50 bg-[#05090e] p-3.5 shadow-[0_0_24px_rgba(37,99,235,.16)]">
                    <div className="mb-3 flex items-center justify-between gap-2 border-b border-slate-800 pb-2 text-[10px] font-mono uppercase">
                      <span className="flex items-center gap-1.5 font-bold text-blue-300"><Trophy className="h-3.5 w-3.5" /> Predictions</span>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full border border-blue-500/30 bg-blue-950/40 px-2 py-1 text-[9px] font-bold normal-case text-blue-200">{userXp.toLocaleString()} AP</span>
                        {activePrediction && canCreatePrediction && (
                          <button type="button" onClick={clearPrediction} className="rounded border border-rose-400/40 px-2 py-1 text-[8px] font-bold normal-case text-rose-200 hover:bg-rose-950/40">
                            Close / Clear
                          </button>
                        )}
                        <button type="button" onClick={() => setActiveDrawer(null)} aria-label="Close predictions" className="text-slate-400 hover:text-blue-300"><X className="h-3.5 w-3.5" /></button>
                      </div>
                    </div>

                    {activePrediction ? (
                      <>
                        <p className="mb-3 text-xs font-bold leading-relaxed text-white">{activePrediction.question}</p>
                        <div className="mb-3 space-y-2">
                          {activePrediction.outcomes.map((outcome) => {
                            const totalPool = activePrediction.outcomes.reduce((total, item) => total + item.totalPoints, 0);
                            const percentage = totalPool > 0 ? Math.round((outcome.totalPoints / totalPool) * 100) : 0;
                            const selected = selectedOutcome === outcome.id;
                            const locked = lockedPrediction?.outcomeId === outcome.id;
                            return (
                              <button
                                key={outcome.id}
                                type="button"
                                disabled={Boolean(lockedPrediction)}
                                onClick={() => { setSelectedOutcome(outcome.id); setPredictionError(''); }}
                                aria-pressed={selected || locked}
                                className={`relative w-full overflow-hidden rounded-lg border p-2.5 text-left transition disabled:cursor-not-allowed ${locked ? 'border-blue-400 bg-blue-950/40' : selected ? 'border-blue-500 bg-[#0a1019]' : 'border-slate-800 bg-[#0a1019] hover:border-blue-500/50'}`}
                              >
                                <span className="relative z-10 mb-1.5 flex items-center justify-between gap-2 text-[10px] font-semibold">
                                  <span className={outcome.color}>{outcome.label}</span>
                                  <span className="flex shrink-0 items-center gap-2 font-mono text-slate-300">
                                    <span>{percentage}%</span>
                                    <span>{outcome.totalPoints.toLocaleString()} AP</span>
                                    <span className="text-slate-500">{outcome.totalVotes} votes</span>
                                  </span>
                                </span>
                                <span className="block h-1.5 w-full overflow-hidden rounded-full bg-slate-900">
                                  <span className={`block h-full ${outcome.bar} transition-all duration-300`} style={{ width: `${percentage}%` }} />
                                </span>
                              </button>
                            );
                          })}
                        </div>
                        <div className="mb-3 flex items-center justify-between text-[9px] font-mono text-slate-400">
                          <span>Total pool: {activePrediction.outcomes.reduce((total, outcome) => total + outcome.totalPoints, 0).toLocaleString()} AP</span>
                          <span>{activePrediction.outcomes.reduce((total, outcome) => total + outcome.totalVotes, 0)} votes</span>
                        </div>

                        {lockedPrediction ? (
                          <div role="status" className="flex items-center justify-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-950/50 py-2 text-[10px] font-semibold text-blue-200">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>Prediction locked: {lockedPrediction.amount} AP on {activePrediction.outcomes.find((outcome) => outcome.id === lockedPrediction.outcomeId)?.label}</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1">
                              {STAKE_OPTIONS.map((amount) => (
                                <button
                                  key={amount}
                                  type="button"
                                  disabled={amount > userXp}
                                  onClick={() => setStakeAmount(amount)}
                                  aria-pressed={stakeAmount === amount}
                                  className={`rounded border px-2 py-1.5 text-[9px] font-mono transition disabled:cursor-not-allowed disabled:opacity-40 ${stakeAmount === amount ? 'border-blue-400 bg-blue-600 text-white shadow-[0_0_12px_rgba(37,99,235,.3)]' : 'border-slate-800 bg-[#0a1019] text-slate-400 hover:border-blue-500/40 hover:text-white'}`}
                                >
                                  {amount}
                                </button>
                              ))}
                            </div>
                            <button
                              type="button"
                              disabled={!selectedOutcome || stakeAmount > userXp}
                              onClick={lockPrediction}
                              className="flex-1 rounded-lg bg-blue-600 px-3 py-2 text-[10px] font-black uppercase tracking-wider text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              Predict
                            </button>
                          </div>
                        )}
                        {predictionError && <p role="alert" className="mt-2 text-[10px] font-semibold text-rose-300">{predictionError}</p>}
                      </>
                    ) : (
                      <div className="rounded-lg border border-dashed border-blue-500/30 bg-blue-950/15 px-3 py-5 text-center">
                        <Trophy className="mx-auto h-5 w-5 text-blue-400" />
                        <p className="mt-2 text-[10px] font-black uppercase tracking-wider text-slate-200">No active prediction</p>
                        <p className="mt-1 text-[9px] text-slate-500">The host has not published a prediction yet.</p>
                        {canCreatePrediction ? (
                          <button
                            type="button"
                            onClick={() => { setPredictionError(''); setIsCreateFormOpen(true); }}
                            className="mt-3 rounded-lg border border-blue-400/50 bg-blue-500/20 px-4 py-2 text-[9px] font-black uppercase tracking-wider text-blue-200 shadow-[0_0_14px_rgba(37,99,235,.15)] transition hover:bg-blue-500/30"
                          >
                            Create Prediction
                          </button>
                        ) : (
                          <p className="mt-3 text-[8px] font-bold uppercase tracking-wider text-blue-300">Waiting for the host</p>
                        )}
                      </div>
                    )}
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <div className="relative shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleDrawer('ap')}
                      aria-label={`Ascend Points balance: ${userXp.toLocaleString()} AP`}
                      aria-expanded={activeDrawer === 'ap'}
                      aria-haspopup="dialog"
                      className="flex items-center gap-1.5 rounded-lg border border-blue-400/60 bg-blue-600/20 px-2.5 py-2 text-[9px] font-black uppercase tracking-wider text-blue-200 shadow-[0_0_14px_rgba(37,99,235,.2)] transition hover:border-cyan-300 hover:bg-blue-500/30 hover:text-cyan-100"
                    >
                      <Zap className="h-3.5 w-3.5 fill-blue-400/20" />
                      <span>AP</span>
                      <span className="rounded-full border border-blue-300/40 bg-[#05090e] px-2 py-0.5 font-mono text-[9px] text-cyan-200">{userXp.toLocaleString()}</span>
                    </button>
                    {activeDrawer === 'ap' && (
                      <div role="dialog" aria-label="Ascend Points balance" className="absolute bottom-full left-0 z-30 mb-2 w-52 rounded-xl border border-blue-400/50 bg-[#05090e] p-3 shadow-[0_0_20px_rgba(37,99,235,.2)]">
                        <p className="text-[9px] font-black uppercase tracking-widest text-blue-300">Ascend Points</p>
                        <p className="mt-2 text-xl font-black text-white">{userXp.toLocaleString()} <span className="text-xs text-cyan-200">AP</span></p>
                        <p className="mt-1 text-[8px] leading-4 text-slate-500">Use AP to wager on live predictions.</p>
                      </div>
                    )}
                  </div>

                  <form onSubmit={sendMessage} className="flex min-w-0 flex-1 items-center gap-1.5 rounded-lg border border-slate-800 bg-[#060a10] px-2.5 py-2 transition focus-within:border-blue-500">
                    <button
                      type="button"
                      onClick={() => toggleDrawer('emotes')}
                      aria-label="Toggle emote drawer"
                      aria-expanded={activeDrawer === 'emotes'}
                      aria-haspopup="dialog"
                      className={`rounded p-1 transition ${activeDrawer === 'emotes' ? 'bg-blue-950/60 text-blue-400' : 'text-slate-400 hover:text-white'}`}
                    >
                      <Smile className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleDrawer('predictions')}
                      aria-label="Toggle live predictions"
                      aria-expanded={activeDrawer === 'predictions'}
                      aria-haspopup="dialog"
                      className={`relative rounded p-1 transition ${activeDrawer === 'predictions' ? 'bg-blue-950/60 text-blue-300' : 'text-slate-400 hover:text-blue-300'}`}
                    >
                      <Trophy className="h-4 w-4" />
                      {activePrediction && !lockedPrediction && <span className="absolute right-0.5 top-0.5 h-1.5 w-1.5 animate-ping rounded-full bg-blue-400" />}
                    </button>
                    <input
                      ref={messageInputRef}
                      type="text"
                      value={messageInput}
                      onChange={(event) => setMessageInput(event.target.value)}
                      placeholder="Send message or emote..."
                      aria-label="Chat message"
                      className="min-w-0 flex-1 bg-transparent px-1 py-1 text-xs text-white outline-none placeholder:text-slate-500"
                    />
                    <div className="relative shrink-0">
                      {activeDrawer === 'reactions' && (
                        <div role="group" aria-label="Crowd reactions" className="absolute bottom-full right-0 z-30 mb-2 flex flex-col gap-1.5 rounded-xl border border-cyan-400/40 bg-[#05090e] p-2 shadow-[0_0_20px_rgba(34,211,238,.18)]">
                          {CROWD_REACTIONS.map(({ label, icon, Icon, color }) => (
                            <button key={label} type="button" onClick={() => sendCrowdReaction({ label, icon, Icon, color })} className={`flex items-center gap-2 rounded-lg border border-slate-800 bg-[#080d14] px-3 py-2 text-[9px] font-black tracking-wider transition ${color}`}>
                              <Icon className="h-3.5 w-3.5" /> {label}
                            </button>
                          ))}
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() => toggleDrawer('reactions')}
                        aria-label="Toggle crowd reactions"
                        aria-expanded={activeDrawer === 'reactions'}
                        aria-haspopup="true"
                        className={`rounded-md border p-1.5 transition ${activeDrawer === 'reactions' ? 'border-cyan-300/70 bg-cyan-400/20 text-cyan-200 shadow-[0_0_12px_rgba(34,211,238,.2)]' : 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300 hover:border-cyan-300/60 hover:bg-cyan-400/15'}`}
                      >
                        <Flame className="h-4 w-4" />
                      </button>
                    </div>
                    <button type="submit" disabled={!messageInput.trim()} aria-label="Send chat message" className="rounded p-1 text-blue-400 transition hover:text-blue-300 disabled:cursor-not-allowed disabled:opacity-40"><Send className="h-4 w-4" /></button>
                  </form>
                </div>
                {isCreateFormOpen && (
                  <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
                    onMouseDown={(event) => {
                      if (event.target === event.currentTarget) setIsCreateFormOpen(false);
                    }}
                  >
                    <section role="dialog" aria-modal="true" aria-labelledby="create-prediction-title" className="w-full max-w-md rounded-xl border border-blue-400/50 bg-[#05090e] p-5 shadow-[0_0_32px_rgba(37,99,235,.22)]">
                      <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
                        <div>
                          <h2 id="create-prediction-title" className="text-xs font-black uppercase tracking-widest text-blue-200">Create Prediction</h2>
                          <p className="mt-1 text-[9px] text-slate-500">Publish a live question for the audience.</p>
                        </div>
                        <button type="button" onClick={() => setIsCreateFormOpen(false)} aria-label="Close create prediction" className="rounded p-1 text-slate-400 hover:text-blue-200"><X className="h-4 w-4" /></button>
                      </div>
                      <form onSubmit={createPrediction} className="space-y-3">
                        <label className="block text-[10px] font-bold text-slate-300">
                          Question
                          <input autoFocus required value={createQuestion} onChange={(event) => setCreateQuestion(event.target.value)} placeholder="Who wins this run?" className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#080d14] px-3 py-2 text-xs text-white outline-none transition focus:border-blue-400" />
                        </label>
                        <label className="block text-[10px] font-bold text-slate-300">
                          Option 1
                          <input required value={createOptionA} onChange={(event) => setCreateOptionA(event.target.value)} placeholder="Option 1" className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#080d14] px-3 py-2 text-xs text-white outline-none transition focus:border-blue-400" />
                        </label>
                        <label className="block text-[10px] font-bold text-slate-300">
                          Option 2
                          <input required value={createOptionB} onChange={(event) => setCreateOptionB(event.target.value)} placeholder="Option 2" className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#080d14] px-3 py-2 text-xs text-white outline-none transition focus:border-blue-400" />
                        </label>
                        {predictionError && <p role="alert" className="text-[10px] font-semibold text-rose-300">{predictionError}</p>}
                        <div className="flex gap-2 pt-1">
                          <button type="button" onClick={() => setIsCreateFormOpen(false)} className="flex-1 rounded-lg border border-slate-700 px-3 py-2 text-[10px] font-bold uppercase text-slate-300 transition hover:border-slate-500">Cancel</button>
                          <button type="submit" className="flex-1 rounded-lg bg-blue-600 px-3 py-2 text-[10px] font-black uppercase tracking-wider text-white shadow-[0_0_14px_rgba(37,99,235,.2)] transition hover:bg-blue-500">Create Prediction</button>
                        </div>
                      </form>
                    </section>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'rankings' && (
            <div className="min-h-0 flex-1 overflow-y-auto p-3">
              <LeaderboardWidget />
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="space-y-4 overflow-y-auto p-4">
              <div className="space-y-3 rounded-xl border border-[#1b2f46] bg-[#0c1622] p-4">
                <div className="flex items-center justify-between"><span className="text-xs text-slate-400">ACTIVE RATING</span><span className="text-xs font-bold text-amber-400">{meritScore > 0 ? 'RANKED' : 'UNRANKED'}</span></div>
                <div className="text-2xl font-black text-white">{meritScore}<span className="ml-2 text-xs font-normal text-slate-400">MERIT POINTS</span></div>
              </div>
              <div className="space-y-2 rounded-xl border border-[#1b2f46] bg-[#0c1622] p-4">
                <div className="flex items-center gap-2 text-xs text-slate-400"><Users className="h-4 w-4 text-cyan-400" /> PLAYER STATUS</div>
                <p className="text-xs text-slate-300">{handle} · Level {playerLevel}</p>
                <p className="text-xs text-slate-300">Active node: <span className="font-bold text-cyan-400">Centura Parc</span></p>
                <p className="text-xs text-slate-300">Broadcast: <span className={isBroadcastLive ? 'font-bold text-emerald-400' : 'font-bold text-slate-500'}>{isBroadcastLive ? 'LIVE' : 'STANDBY'}</span></p>
                {isBroadcastLive && broadcastTitle && <p className="truncate text-xs text-slate-300" title={broadcastTitle}>Stream: <span className="font-bold text-cyan-300">{broadcastTitle}</span></p>}
              </div>
            </div>
          )}
        </section>
      </div>

    </div>
  );
}
