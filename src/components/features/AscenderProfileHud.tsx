import {
  BadgeCheck,
  Bell,
  Camera,
  CheckCircle2,
  Eye,
  Flame,
  Award,
  LockKeyhole,
  Pencil,
  Radio,
  RefreshCw,
  Shield,
  Target,
  Trash2,
  Upload,
  UserRound,
  Wallet,
  Zap,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { MAX_HIGHLIGHT_CLIPS, type HighlightClip } from '../../lib/highlightClips';
import { BroadcastControlCenter } from './BroadcastControlCenter';
import { getLiveBroadcastState, subscribeToLiveBroadcast, type LiveBroadcastState } from '../../lib/liveBroadcast';

type Gender = 'male' | 'female' | '';
type ProfileNotification = {
  id: string;
  type: 'hype' | 'xp' | 'badge';
  title: string;
  description: string;
  createdAt: string;
};

type AscenderProfileHudProps = {
  playerName: string;
  playerHandle: string;
  profilePic: string | null;
  level: number;
  meritScore: number;
  ascendPoints: number;
  height: string;
  position: string;
  wingspan: string;
  archetype: string;
  homeNode: string;
  isEditing: boolean;
  isSaved: boolean;
  editName: string;
  editPosition: string;
  editHeight: string;
  editWeight: string;
  editWingspan: string;
  editGender: Gender;
  editArchetype: string;
  editNode: string;
  editPicPreview: string | null;
  onStartEditing: () => void;
  onCancelEditing: () => void;
  onSave: () => void | Promise<void>;
  onNameChange: (value: string) => void;
  onPositionChange: (value: string) => void;
  onHeightChange: (value: string) => void;
  onWeightChange: (value: string) => void;
  onWingspanChange: (value: string) => void;
  onGenderChange: (value: Gender) => void;
  onArchetypeChange: (value: string) => void;
  onNodeChange: (value: string) => void;
  onPhotoChange: (value: string | null) => void;
  highlightClips: HighlightClip[];
  clipsLoading: boolean;
  clipBusyId: string | null;
  uploadProgress: number | null;
  clipError: string;
  onClipUpload: (file: File, replace?: HighlightClip) => void;
  onClipRemove: (clip: HighlightClip) => void;
  supportNotifications?: Array<{
    id: string;
    fanName: string;
    points: number;
    createdAt: string;
  }>;
  badgeNotifications?: ProfileNotification[];
  onBackToCommunity?: () => void;
};

const badgeLabels = [
  'Calibration',
  'Telemetry Link',
  'First Run',
  'Node Sync',
  'Five Runs',
  'East Run',
  'Ten Runs',
  'Floor General',
  'Court Vision',
  'Merit Rise',
  'Node Loyalist',
  'UBA Verified',
];

function normalizeHandle(handle: string) {
  return `@${handle.replace(/^#|^@/, '').replace(/\s+/g, '').toUpperCase() || 'PLAYER'}`;
}

function formatNotificationTime(value: string) {
  const timestamp = Date.parse(value);
  if (Number.isNaN(timestamp)) return 'Recently';

  const elapsedMinutes = Math.max(0, Math.floor((Date.now() - timestamp) / 60_000));
  if (elapsedMinutes < 1) return 'Just now';
  if (elapsedMinutes < 60) return `${elapsedMinutes}m ago`;
  const elapsedHours = Math.floor(elapsedMinutes / 60);
  if (elapsedHours < 24) return `${elapsedHours}h ago`;
  const elapsedDays = Math.floor(elapsedHours / 24);
  return `${elapsedDays}d ago`;
}

export default function AscenderProfileHud({
  playerName,
  playerHandle,
  profilePic,
  level,
  meritScore,
  ascendPoints,
  height,
  position,
  wingspan,
  archetype,
  homeNode,
  isEditing,
  isSaved,
  editName,
  editPosition,
  editHeight,
  editWeight,
  editWingspan,
  editGender,
  editArchetype,
  editNode,
  editPicPreview,
  onStartEditing,
  onCancelEditing,
  onSave,
  onNameChange,
  onPositionChange,
  onHeightChange,
  onWeightChange,
  onWingspanChange,
  onGenderChange,
  onArchetypeChange,
  onNodeChange,
  onPhotoChange,
  highlightClips,
  clipsLoading,
  clipBusyId,
  uploadProgress,
  clipError,
  onClipUpload,
  onClipRemove,
  supportNotifications = [],
  badgeNotifications = [],
  onBackToCommunity = () => undefined,
}: AscenderProfileHudProps) {
  const [walletOpen, setWalletOpen] = useState(false);
  const [isNotiOpen, setIsNotiOpen] = useState(false);
  const [broadcast, setBroadcast] = useState<LiveBroadcastState>(getLiveBroadcastState);
  const notificationButtonRef = useRef<HTMLButtonElement>(null);
  const notificationPanelRef = useRef<HTMLDivElement>(null);
  const notificationStorageKey = `uba_profile_read_notifications_${playerHandle}`;
  const [readNotificationIds, setReadNotificationIds] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(notificationStorageKey) || '[]') as string[];
    } catch (error) {
      console.error('Could not load read profile notifications:', error);
      return [];
    }
  });
  const today = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());
  const notifications = useMemo(() => [
    ...supportNotifications.flatMap((support) => [
      {
        id: `support-${support.id}-hype`,
        type: 'hype' as const,
        title: `+${support.points} Hype Received!`,
        description: `Fan ${support.fanName} sent you a support boost.`,
        createdAt: support.createdAt,
      },
      {
        id: `support-${support.id}-xp`,
        type: 'xp' as const,
        title: `+${support.points} Merit XP Earned`,
        description: `Your support boost from ${support.fanName} added to your Merit.`,
        createdAt: support.createdAt,
      },
    ]),
    ...badgeNotifications,
  ].sort((a, b) => b.createdAt.localeCompare(a.createdAt)), [supportNotifications, badgeNotifications]);
  const unreadCount = notifications.filter((notification) => !readNotificationIds.includes(notification.id)).length;

  useEffect(() => subscribeToLiveBroadcast(setBroadcast), []);

  useEffect(() => {
    if (!isNotiOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!notificationPanelRef.current?.contains(target) && !notificationButtonRef.current?.contains(target)) {
        setIsNotiOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsNotiOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isNotiOpen]);

  const toggleNotifications = () => {
    const opening = !isNotiOpen;
    setIsNotiOpen(opening);
    if (opening && unreadCount > 0) {
      const nextReadIds = [...new Set([...readNotificationIds, ...notifications.map((notification) => notification.id)])];
      setReadNotificationIds(nextReadIds);
      try {
        localStorage.setItem(notificationStorageKey, JSON.stringify(nextReadIds));
      } catch (error) {
        console.error('Could not save read profile notifications:', error);
      }
    }
  };

  return (
    <div className="animate-fade-in font-mono text-slate-100">
      <div className="relative overflow-hidden rounded-2xl border border-cyan-400/25 bg-[#071016] p-3 shadow-[0_0_50px_rgba(34,211,238,0.08)] sm:p-5">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(rgba(34,211,238,.045) 1px, transparent 1px),linear-gradient(90deg,rgba(34,211,238,.045) 1px,transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        <div className="relative z-10">
          <header className="relative z-20 mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-cyan-500/20 px-1 pb-3 text-[9px] font-bold uppercase tracking-[0.16em] text-slate-500">
            <div className="flex items-center gap-2 text-cyan-300">
              <Shield className="h-4 w-4" />
              <span>UBA Player Central</span>
              <span className="text-slate-600">//</span>
              <span className="text-white">Player Profile</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline">{homeNode} / {today}</span>
              <span className={`flex items-center gap-2 rounded-xl border px-3 py-1.5 ${broadcast.isLive ? 'border-rose-500/30 bg-rose-500/10 text-rose-200' : 'border-neutral-800 bg-neutral-900 text-neutral-300'}`}>
                <span className="relative flex h-2 w-2">
                  <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${broadcast.isLive ? 'bg-rose-400' : 'bg-cyan-400'}`} />
                  <span className={`relative inline-flex h-2 w-2 rounded-full ${broadcast.isLive ? 'bg-rose-500' : 'bg-cyan-500'}`} />
                </span>
                {broadcast.isLive ? 'LIVE' : 'STANDBY'}
                {broadcast.isLive && (
                  <span
                    aria-label={`${broadcast.viewerCount} viewers`}
                    className="inline-flex items-center gap-1 border-l border-rose-300/20 pl-2 transition-all duration-300"
                  >
                    <Eye className="h-3 w-3" />
                    <span aria-live="polite">{broadcast.viewerCount}</span>
                  </span>
                )}
              </span>
              <div className="relative">
                <button
                  ref={notificationButtonRef}
                  type="button"
                  onClick={toggleNotifications}
                  aria-label={`Player notifications${unreadCount ? `, ${unreadCount} unread` : ''}`}
                  aria-haspopup="dialog"
                  aria-expanded={isNotiOpen}
                  className={`relative rounded-xl border p-2.5 transition ${isNotiOpen ? 'border-cyan-400 bg-cyan-500/20 text-cyan-300 shadow-lg shadow-cyan-500/20' : 'border-cyan-500/30 bg-[#02060D] text-cyan-400 hover:border-cyan-400 hover:text-white'}`}
                >
                  <Bell className="h-4 w-4" />
                  {unreadCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-cyan-400 px-1 text-[9px] font-black text-black">
                      {unreadCount > 99 ? '99+' : unreadCount}
                    </span>
                  )}
                </button>
                {isNotiOpen && (
                  <div
                    ref={notificationPanelRef}
                    role="dialog"
                    aria-label="Player activity alerts"
                    className="fixed right-4 top-20 z-[100] w-[min(24rem,calc(100vw-2rem))] rounded-2xl border border-cyan-500/40 bg-[#050B14]/95 p-4 font-mono normal-case tracking-normal text-white shadow-2xl shadow-cyan-950/60 backdrop-blur-xl"
                  >
                    <div className="mb-3 flex items-center justify-between border-b border-cyan-500/20 pb-3">
                      <div className="flex items-center gap-2">
                        <Bell className="h-4 w-4 text-cyan-400" />
                        <span className="text-xs font-bold uppercase tracking-wider text-cyan-100">Player Activity Alerts</span>
                      </div>
                      <button type="button" onClick={() => setIsNotiOpen(false)} aria-label="Close notifications" className="text-neutral-500 transition hover:text-white">
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    {notifications.length ? (
                      <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
                        {notifications.map((notification) => (
                          <article key={notification.id} className="space-y-1 rounded-xl border border-cyan-500/20 bg-[#02060D] p-3 transition hover:border-cyan-400/50">
                            <div className="flex items-start justify-between gap-2">
                              <span className="flex min-w-0 items-center gap-1.5 text-xs font-bold text-cyan-400">
                                {notification.type === 'hype' && <Flame className="h-3.5 w-3.5 shrink-0 fill-amber-400 text-amber-400" />}
                                {notification.type === 'xp' && <Zap className="h-3.5 w-3.5 shrink-0 text-cyan-400" />}
                                {notification.type === 'badge' && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-yellow-400" />}
                                <span className="truncate">{notification.title}</span>
                              </span>
                              <time className="shrink-0 text-[10px] text-neutral-500">{formatNotificationTime(notification.createdAt)}</time>
                            </div>
                            <p className="text-[11px] leading-tight text-neutral-300">{notification.description}</p>
                          </article>
                        ))}
                        {!badgeNotifications.length && (
                          <p className="px-2 py-1 text-[10px] text-neutral-500">No badge unlock alerts yet.</p>
                        )}
                      </div>
                    ) : (
                      <div className="flex flex-col items-center py-7 text-center">
                        <Bell className="h-6 w-6 text-slate-600" />
                        <p className="mt-2 text-xs font-bold text-slate-300">You’re all caught up</p>
                        <p className="mt-1 text-[10px] text-slate-500">Player activity alerts will appear here.</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </header>

          <BroadcastControlCenter onBackToCommunity={onBackToCommunity} />

          <section className="mb-4 flex flex-col items-start justify-between gap-5 rounded-xl border border-cyan-900/40 bg-[#121c23] p-5 shadow-xl md:flex-row md:items-center">
            <div className="flex min-w-0 items-center gap-4">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-cyan-400/50 bg-slate-900 text-slate-400 shadow-inner">
                {profilePic ? (
                  <img src={profilePic} alt={`${playerName} profile`} className="h-full w-full object-cover" />
                ) : (
                  <UserRound className="h-10 w-10" />
                )}
              </div>
              <div className="min-w-0">
                <h1 className="truncate text-2xl font-extrabold tracking-wide text-white uppercase sm:text-3xl">{normalizeHandle(playerHandle)}</h1>
                <p className="mt-1 truncate text-xs font-bold uppercase tracking-wider text-slate-400">{playerName}</p>
                <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-medium text-slate-300">
                  <Shield className="h-3.5 w-3.5 text-cyan-400" />
                  <span>LVL {level} · {meritScore > 0 ? 'Ranked' : 'Unranked'}</span>
                </div>
              </div>
            </div>
            <div className="grid w-full gap-3 rounded-lg border border-cyan-900/30 bg-[#0c1318] p-4 sm:grid-cols-2 md:w-auto md:min-w-[360px]">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-slate-400">Total Merit</p>
                <p className="mt-1 text-lg font-bold text-cyan-200">{meritScore.toLocaleString()} <span className="text-xs font-normal text-slate-500">XP</span></p>
              </div>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-slate-400">AP Balance</p>
                  <p className="mt-1 text-lg font-bold text-cyan-200">{ascendPoints.toLocaleString()}</p>
                </div>
                <button onClick={() => setWalletOpen(true)} className="flex items-center gap-1.5 rounded-lg border border-cyan-300/50 px-3 py-2 text-[9px] font-black uppercase text-cyan-200 transition hover:bg-cyan-300/10" aria-haspopup="dialog">
                  <Wallet className="h-3.5 w-3.5" /> Wallet
                </button>
              </div>
            </div>
          </section>

          {walletOpen && (
            <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="player-wallet-title">
              <section className="w-full max-w-lg overflow-hidden rounded-2xl border border-cyan-400/30 bg-[#071016] shadow-[0_0_45px_rgba(34,211,238,0.18)]">
                <header className="flex items-start justify-between border-b border-cyan-500/20 p-5">
                  <div>
                    <p className="text-[9px] font-black uppercase tracking-[0.25em] text-cyan-400">UBA Player Wallet</p>
                    <h2 id="player-wallet-title" className="mt-1 text-2xl font-black uppercase tracking-tight text-white">Wallet & AP</h2>
                    <p className="mt-1 text-[10px] text-slate-500">{normalizeHandle(playerHandle)}</p>
                  </div>
                  <button onClick={() => setWalletOpen(false)} className="rounded-lg border border-slate-700 p-2 text-slate-500 transition hover:border-cyan-400/40 hover:text-cyan-300" aria-label="Close wallet"><X className="h-4 w-4" /></button>
                </header>

                <div className="space-y-4 p-5">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-cyan-400/35 bg-cyan-400/[0.07] p-4">
                      <div className="flex items-center justify-between"><span className="text-[9px] font-black uppercase tracking-widest text-slate-500">Current AP</span><Wallet className="h-4 w-4 text-cyan-300" /></div>
                      <p className="mt-4 text-4xl font-black text-cyan-300">{ascendPoints.toLocaleString()}</p>
                      <p className="mt-1 text-[9px] uppercase tracking-wider text-slate-600">Available Ascend Points</p>
                    </div>
                    <div className="rounded-xl border border-blue-400/30 bg-blue-400/[0.06] p-4">
                      <div className="flex items-center justify-between"><span className="text-[9px] font-black uppercase tracking-widest text-slate-500">Merit Points</span><BadgeCheck className="h-4 w-4 text-blue-300" /></div>
                      <p className="mt-4 text-4xl font-black text-blue-300">{meritScore.toLocaleString()}</p>
                      <p className="mt-1 text-[9px] uppercase tracking-wider text-slate-600">Verified progression score</p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-amber-400/25 bg-amber-400/[0.05] p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10"><LockKeyhole className="h-4 w-4 text-amber-300" /></div>
                      <div className="min-w-0 flex-1"><p className="text-[9px] font-black uppercase tracking-widest text-amber-300">Locked Earnings</p><p className="mt-1 text-xs text-slate-500">Performance earnings remain locked until verified earning opportunities launch.</p></div>
                      <div className="text-right"><p className="text-2xl font-black text-white">0</p><p className="text-[8px] font-bold uppercase tracking-wider text-slate-600">AP Locked</p></div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                    <p className="text-[9px] font-black uppercase tracking-widest text-slate-500">Wallet Status</p>
                    <div className="mt-3 flex items-center justify-between gap-3"><span className="flex items-center gap-2 text-[10px] font-bold text-slate-400"><span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,.8)]" /> Progression wallet active</span><span className="rounded-full border border-amber-400/25 bg-amber-400/10 px-2 py-1 text-[8px] font-black uppercase text-amber-300">Earnings Locked</span></div>
                  </div>
                </div>
              </section>
            </div>
          )}

          <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <HudPanel title="Player Identification">
                <div className="mb-1 rounded-lg border border-slate-800 bg-[#0c1318] p-5 text-center">
                  <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full border border-cyan-400/25 bg-slate-900 text-cyan-300 shadow-md">
                    <Award className="h-8 w-8" />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-300">{meritScore > 0 ? 'Ranked Competitor' : 'Unranked Competitor'}</p>
                </div>
                <div className="space-y-3 rounded-lg border border-cyan-950 bg-[#0a1014] p-4 text-sm">
                  <ProfileDetail label="Specs" value={`${height} · ${position || 'Position not set'}`} />
                  <ProfileDetail label="Location" value={homeNode} />
                  <ProfileDetail label="Archetype" value={archetype || 'Not set'} highlight />
                  <ProfileDetail label="Wingspan" value={wingspan || 'Not set'} />
                </div>
                <div className="mt-auto grid grid-cols-2 gap-2 rounded-lg border border-slate-800 bg-slate-900/50 p-3 text-center">
                  <div><p className="text-[10px] uppercase text-slate-400">Merit</p><p className="text-xl font-extrabold text-cyan-200">{meritScore.toLocaleString()}</p></div>
                  <div><p className="text-[10px] uppercase text-slate-400">Level</p><p className="text-xl font-extrabold text-cyan-200">{level}</p></div>
                </div>
                <button
                  type="button"
                  onClick={isEditing ? onCancelEditing : onStartEditing}
                  className="flex w-full items-center justify-center gap-2 rounded border border-cyan-300/70 py-3 text-[10px] font-black uppercase tracking-widest text-cyan-200 transition hover:bg-cyan-300/10"
                >
                  {isEditing ? <X className="h-4 w-4" /> : <Pencil className="h-4 w-4" />}
                  {isEditing ? 'Close Calibration' : 'Edit Player Profile'}
                </button>
              </HudPanel>

              <section className="rounded-xl border border-cyan-900/40 bg-[#121c23] p-4" aria-label="XP progress">
                <div className="mb-3 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[9px] font-black uppercase tracking-[0.18em] text-slate-500">XP Progress</p>
                    <p className="mt-1 text-xs font-bold uppercase text-cyan-300">Level {level}</p>
                  </div>
                  <p className="text-xs font-bold text-slate-300">
                    <span className="text-cyan-300">{Math.min(meritScore, 1000).toLocaleString()}</span>
                    <span className="text-slate-600"> / 1,000 XP</span>
                  </p>
                </div>
                <div
                  className="h-2 overflow-hidden rounded-full border border-cyan-500/30 bg-slate-950"
                >
                  <div
                    className="h-full rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.75)] transition-all"
                    style={{ width: `${Math.min(100, Math.max(0, (meritScore / 1000) * 100))}%` }}
                  />
                </div>
              </section>

              <HudPanel title="Active Player Objectives">
                <div className="space-y-3">
                  <ObjectiveCard title="Start Your First Live Broadcast" detail="Use the Broadcast Control Center above to go live." progress={broadcast.isLive ? 1 : 0} total={1} complete={broadcast.isLive} />
                  <ObjectiveCard title="Upload Your First Highlight" detail="Save a stream clip to your player highlight reel." progress={highlightClips.length > 0 ? 1 : 0} total={1} complete={highlightClips.length > 0} />
                  <ObjectiveCard title="Complete Player Calibration" detail="Set your position, height, wingspan, archetype, and home node." progress={[position, height, wingspan, archetype, homeNode].filter((value) => (value || '').trim() && value !== 'Not set').length} total={5} complete={[position, height, wingspan, archetype, homeNode].every((value) => (value || '').trim() && value !== 'Not set')} />
                </div>
              </HudPanel>
            </div>

            <div className="space-y-5 lg:col-span-7">
              <HudPanel title="Archetype Badges">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {badgeLabels.map((label) => (
                    <div key={label} className="flex items-start gap-3 rounded-lg border border-gray-800/80 bg-[#0c1318] p-3 opacity-75">
                      <div className="rounded-lg bg-gray-800 p-2 text-gray-500"><LockKeyhole className="h-5 w-5" /></div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-bold text-gray-300">{label}</span>
                          <span className="rounded bg-gray-800 px-1.5 py-0.5 text-[9px] text-gray-400">LOCKED</span>
                        </div>
                        <p className="mt-1 text-[11px] text-gray-500">Complete verified runs and player objectives to unlock this badge.</p>
                      </div>
                    </div>
                  ))}
                </div>
              </HudPanel>

              <HudPanel title="Stream Runs & Highlights">
                <div className="flex items-center justify-between border-b border-cyan-300/20 pb-3">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Highlight Gallery</p>
                  <span className="text-[11px] text-slate-500">{highlightClips.length} / {MAX_HIGHLIGHT_CLIPS} clips</span>
                </div>
              {clipsLoading ? (
                <div className="flex min-h-48 flex-1 items-center justify-center text-xs uppercase text-slate-400">Loading reel…</div>
              ) : highlightClips.length ? (
                <div className="min-h-48 flex-1 space-y-3 overflow-y-auto">
                  {highlightClips.map((clip) => (
                    <div key={clip.id} className="overflow-hidden rounded-lg border border-cyan-400/25 bg-black/30">
                      <video src={clip.url} controls preload="metadata" className="aspect-video w-full bg-black object-contain" />
                      <div className="flex items-center gap-2 p-2">
                        <p className="min-w-0 flex-1 truncate text-[9px] font-bold text-slate-300" title={clip.name}>{clip.name}</p>
                        <label className="cursor-pointer rounded border border-cyan-400/40 p-1.5 text-cyan-300 hover:bg-cyan-400/10" title="Replace clip" aria-label={`Replace ${clip.name}`}>
                          <RefreshCw className="h-3.5 w-3.5" />
                          <input type="file" accept="video/mp4,video/webm,video/quicktime,.mov" className="hidden" disabled={clipBusyId !== null} onChange={(event) => {
                            const file = event.target.files?.[0];
                            if (file) onClipUpload(file, clip);
                            event.currentTarget.value = '';
                          }} />
                        </label>
                        <button type="button" aria-label={`Remove ${clip.name}`} disabled={clipBusyId !== null} onClick={() => onClipRemove(clip)} className="rounded border border-red-400/40 p-1.5 text-red-300 hover:bg-red-400/10 disabled:opacity-40" title="Remove clip">
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex min-h-48 flex-1 flex-col items-center justify-center rounded-lg border border-dashed border-slate-500 bg-black/15 p-6 text-center">
                  <Camera className="mb-3 h-7 w-7 text-slate-400" />
                  <p className="text-sm uppercase leading-snug text-slate-300">No highlight clips<br />uploaded yet</p>
                </div>
              )}
              {clipError && <p role="alert" aria-live="assertive" className="text-[9px] leading-relaxed text-red-300">{clipError}</p>}
              {uploadProgress !== null && (
                <div role="progressbar" aria-label={`Clip upload progress: ${uploadProgress}%`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={uploadProgress} className="h-1.5 overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full bg-cyan-300 transition-all" style={{ width: `${uploadProgress}%` }} />
                </div>
              )}
              <label className={`flex w-full items-center justify-center gap-2 rounded border border-cyan-300/70 py-3 text-[10px] font-black uppercase tracking-widest text-cyan-200 transition hover:bg-cyan-300/10 ${clipBusyId !== null || highlightClips.length >= MAX_HIGHLIGHT_CLIPS ? 'pointer-events-none opacity-40' : 'cursor-pointer'}`}>
                <Upload className="h-4 w-4" />
                {uploadProgress !== null ? `Uploading ${uploadProgress}%` : highlightClips.length >= MAX_HIGHLIGHT_CLIPS ? `${MAX_HIGHLIGHT_CLIPS} Clip Limit Reached` : 'Upload Stream Clip'}
                <input type="file" accept="video/mp4,video/webm,video/quicktime,.mov" className="hidden" disabled={clipBusyId !== null || highlightClips.length >= MAX_HIGHLIGHT_CLIPS} onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) onClipUpload(file);
                  event.currentTarget.value = '';
                }} />
              </label>
              <p className="text-center text-[8px] uppercase text-slate-500">MP4, WebM or MOV · 100 MB max · {MAX_HIGHLIGHT_CLIPS} clips</p>
              </HudPanel>
            </div>
          </section>

          {isEditing && (
            <section className="mt-3 rounded-xl border border-cyan-300/50 bg-[#09141c]/95 p-4 shadow-[0_0_24px_rgba(34,211,238,.1)] sm:p-6">
              <div className="mb-5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.24em] text-cyan-400">Calibration Console</p>
                  <h2 className="mt-1 text-lg font-black uppercase text-white">Edit Player Profile</h2>
                </div>
                <button onClick={onCancelEditing} className="rounded border border-slate-700 p-2 text-slate-500 hover:text-white" aria-label="Close editor">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid gap-4 lg:grid-cols-[180px_1fr]">
                <div>
                  <label className="mb-2 block text-[8px] font-black uppercase tracking-widest text-cyan-400">Profile Image</label>
                  <div className="flex aspect-square items-center justify-center overflow-hidden rounded-lg border border-cyan-400/30 bg-slate-950">
                    {editPicPreview ? (
                      <img src={editPicPreview} alt="Profile preview" className="h-full w-full object-cover" />
                    ) : (
                      <UserRound className="h-12 w-12 text-slate-700" />
                    )}
                  </div>
                  <label className="mt-2 flex cursor-pointer items-center justify-center gap-2 rounded border border-cyan-400/50 py-2.5 text-[9px] font-black uppercase text-cyan-300 hover:bg-cyan-400/10">
                    <Camera className="h-3.5 w-3.5" />
                    Select Image
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(event) => {
                        const file = event.target.files?.[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = () => onPhotoChange(typeof reader.result === 'string' ? reader.result : null);
                        reader.readAsDataURL(file);
                      }}
                    />
                  </label>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <ProfileInput label="Display Name" value={editName} onChange={onNameChange} placeholder="Player name" />
                  <ProfileInput label="Position" value={editPosition} onChange={onPositionChange} placeholder="PG / SG / SF" />
                  <ProfileInput label="Height" value={editHeight} onChange={onHeightChange} placeholder={'6\'4"'} />
                  <ProfileInput label="Wingspan" value={editWingspan} onChange={onWingspanChange} placeholder={'6\'8"'} />
                  <ProfileInput label="Weight" value={editWeight} onChange={onWeightChange} placeholder="185 LBS" />
                  <ProfileInput label="Archetype" value={editArchetype} onChange={onArchetypeChange} placeholder="POA Lockdown" />
                  <div className="sm:col-span-2">
                    <ProfileInput label="Home Node" value={editNode} onChange={onNodeChange} placeholder="Centura Parc" />
                  </div>
                  <div className="sm:col-span-2">
                    <span className="mb-2 block text-[8px] font-black uppercase tracking-widest text-cyan-400">Gender</span>
                    <div className="grid grid-cols-2 gap-2">
                      {(['male', 'female'] as const).map((gender) => (
                        <button
                          key={gender}
                          type="button"
                          onClick={() => onGenderChange(gender)}
                          className={`rounded border py-2.5 text-[9px] font-black uppercase tracking-widest transition ${
                            editGender === gender
                              ? 'border-cyan-300 bg-cyan-300 text-slate-950'
                              : 'border-slate-700 bg-slate-950 text-slate-500 hover:border-cyan-400/50'
                          }`}
                        >
                          {gender}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap justify-end gap-2 border-t border-cyan-500/15 pt-4">
                <button onClick={onCancelEditing} className="rounded border border-slate-700 px-5 py-3 text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-white">
                  Cancel
                </button>
                <button
                  onClick={onSave}
                  disabled={isSaved}
                  className="flex items-center gap-2 rounded bg-cyan-300 px-6 py-3 text-[9px] font-black uppercase tracking-widest text-slate-950 shadow-[0_0_16px_rgba(34,211,238,.35)] disabled:opacity-70"
                >
                  <BadgeCheck className="h-4 w-4" />
                  {isSaved ? 'Profile Synchronized' : 'Save Profile Edits'}
                </button>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

function HudPanel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <article className="flex flex-col gap-3 rounded-lg border border-cyan-300/65 bg-cyan-300/[0.035] p-3 shadow-[inset_0_0_22px_rgba(34,211,238,.06)]">
      <h2 className="-mx-3 -mt-3 border-b border-cyan-300/35 bg-cyan-300/[0.06] px-3 py-2 text-xs font-black uppercase tracking-wide text-slate-200">
        {title}
      </h2>
      {children}
    </article>
  );
}

function ProfileDetail({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <p className="shrink-0 text-[10px] font-bold uppercase tracking-wider text-slate-500">{label}</p>
      <p className={`text-right text-xs font-bold ${highlight ? 'text-cyan-300' : 'text-slate-200'}`}>{value || 'Not set'}</p>
    </div>
  );
}

function ObjectiveCard({
  title,
  detail,
  progress,
  total,
  complete,
}: {
  title: string;
  detail: string;
  progress: number;
  total: number;
  complete: boolean;
}) {
  const progressPercent = Math.min(100, Math.round((progress / total) * 100));

  return (
    <article className="rounded-lg border border-gray-800/80 bg-[#0c1318] p-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-2">
          <Target className={`mt-0.5 h-4 w-4 shrink-0 ${complete ? 'text-emerald-400' : 'text-cyan-400'}`} />
          <div>
            <h3 className="text-xs font-bold text-white">{title}</h3>
            <p className="mt-1 text-[10px] leading-relaxed text-slate-400">{detail}</p>
          </div>
        </div>
        {complete && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-label="Complete" />}
      </div>
      <div className="mt-3 flex items-center gap-2">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800">
          <div className={`h-full transition-all ${complete ? 'bg-emerald-400' : 'bg-cyan-400'}`} style={{ width: `${progressPercent}%` }} />
        </div>
        <span className="text-[9px] font-bold text-slate-400">{progress}/{total}</span>
      </div>
    </article>
  );
}

function ProfileInput({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <label>
      <span className="mb-2 block text-[8px] font-black uppercase tracking-widest text-cyan-400">{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded border border-slate-700 bg-slate-950 px-3 py-3 text-xs font-bold text-white outline-none transition placeholder:text-slate-700 focus:border-cyan-300"
      />
    </label>
  );
}