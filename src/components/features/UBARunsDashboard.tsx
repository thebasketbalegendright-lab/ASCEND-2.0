import { useEffect, useMemo, useState } from 'react';
import { Activity, CalendarDays, Check, Clock3, ExternalLink, FileText, History, MapPin, QrCode, ScanLine, Save, Settings2, ShieldCheck, X } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { ARENAS, resolveArenaFromScan, submitCheckIn, subscribeToPlayerCheckIns, type CheckIn } from '@/lib/checkins';
import { QRScanner } from '../../../Lib/qrcodescanner';

const QR_MATRIX = [
  '1111111001011111111',
  '1000001011011000001',
  '1011101000011011101',
  '1011101011111011101',
  '1011101001001011101',
  '1000001010111000001',
  '1111111010101111111',
  '0000000011010000000',
  '1010111110011101001',
  '0101100011110010110',
  '1110011010101110011',
  '0011110101010001110',
  '1111111011101010101',
  '1000001000111110011',
  '1011101011010110101',
  '1011101001110001110',
  '1011101010011110101',
  '1000001011101001011',
  '1111111010111111101',
];

const RUN_TABS = [
  { id: 'upcoming', label: 'Upcoming', icon: CalendarDays },
  { id: 'active', label: 'Active', icon: Activity },
  { id: 'my-runs', label: 'My Runs', icon: ShieldCheck },
  { id: 'history', label: 'Run History', icon: History },
  { id: 'records', label: 'Run Records', icon: FileText },
  { id: 'admin', label: 'Admin', icon: Settings2 },
] as const;

type RunTab = (typeof RUN_TABS)[number]['id'];

interface UBARunsDashboardProps {
  userName?: string;
  onCheckInComplete?: (data: { pointsAwarded: number; arenaId: string; arenaName: string }) => void;
}

function formatTimestamp(checkIn: CheckIn): string {
  if (!checkIn.timestamp?.seconds) return 'Just now';
  return new Date(checkIn.timestamp.seconds * 1000).toLocaleString(undefined, {
    month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit',
  });
}

export function UBARunsDashboard({ userName = 'nicholas right', onCheckInComplete }: UBARunsDashboardProps) {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<RunTab>('upcoming');
  const [isScanning, setIsScanning] = useState(false);
  const [isQrOpen, setIsQrOpen] = useState(false);
  const [checkIns, setCheckIns] = useState<CheckIn[]>([]);
  const [showArenaPicker, setShowArenaPicker] = useState(false);
  const [checkInMessage, setCheckInMessage] = useState<string | null>(null);
  const displayName = (user?.fullName || userName).trim() || 'nicholas right';

  useEffect(() => {
    if (!user?.id) return;
    const unsubscribe = subscribeToPlayerCheckIns(user.id, setCheckIns);
    return unsubscribe;
  }, [user?.id]);

  const stats = useMemo(() => {
    const now = Date.now();
    const threeHoursMs = 3 * 60 * 60 * 1000;
    const activeCount = checkIns.filter((c) => c.timestamp?.seconds && now - c.timestamp.seconds * 1000 < threeHoursMs).length;
    return {
      attended: checkIns.length,
      active: activeCount,
      upcoming: 0,
    };
  }, [checkIns]);

  const doCheckIn = async (arenaId: string, arenaName: string) => {
    if (!user?.id) return;
    try {
      await submitCheckIn({ playerId: user.id, playerName: user.fullName, arenaId, arenaName });
      onCheckInComplete?.({ pointsAwarded: 10, arenaId, arenaName });
      setCheckInMessage(`Checked in at ${arenaName}. +10 Merit Points.`);
    } catch (error) {
      console.error('Check-in failed:', error);
      setCheckInMessage(error instanceof Error ? error.message : 'Check-in verification failed. Please try again.');
    }
    setShowArenaPicker(false);
    setIsScanning(false);
    setTimeout(() => setCheckInMessage(null), 4000);
  };

  const handleScan = (decodedText: string) => {
    const arena = resolveArenaFromScan(decodedText);
    if (!arena) {
      setCheckInMessage('Unrecognized QR code for this arena.');
      setTimeout(() => setCheckInMessage(null), 3000);
      return;
    }
    doCheckIn(arena.id, arena.name);
  };

  const handleSaveQr = () => {
    const qrRects = QR_MATRIX.flatMap((row, y) =>
      [...row].flatMap((cell, x) => cell === '1'
        ? [`<rect x="${x + 2}" y="${y + 2}" width="1" height="1"/>`]
        : [])
    ).join('');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 23 23"><rect width="23" height="23" fill="white"/>${qrRects}</svg>`;
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'uba-permanent-qr.svg';
    link.click();
    URL.revokeObjectURL(url);
  };

  const recentCheckIns = checkIns.slice(0, 8);

  return (
    <div className="min-h-[680px] rounded-2xl border border-cyan-500/20 bg-[#07070e] p-4 text-white shadow-[0_0_35px_rgba(6,182,212,0.08)] sm:p-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.35em] text-cyan-400">Ascendilab // UBA Runs</p>
          <h2 className="mt-1 text-xl font-black uppercase tracking-tight text-white sm:text-2xl">Run Command Center</h2>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-1.5 text-[9px] font-black uppercase tracking-widest text-emerald-400">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          Live System
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
        <section className="relative overflow-hidden rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0d1020] via-[#0a0a14] to-[#07070e] p-5 sm:p-7">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="relative flex h-full flex-col justify-between gap-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.35em] text-zinc-500">Total</p>
                <p className="mt-1 text-6xl font-black leading-none tracking-tighter text-cyan-400 drop-shadow-[0_0_16px_rgba(6,182,212,0.55)] sm:text-7xl">{stats.attended}</p>
                <p className="mt-3 text-xs font-bold lowercase tracking-[0.15em] text-zinc-300">{displayName}</p>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-emerald-400/25 bg-emerald-400/5 px-2.5 py-2 text-[9px] font-black uppercase tracking-widest text-emerald-400">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                Live Sync
              </div>
            </div>
            <div className="flex items-end justify-between gap-4">
              <p className="text-xs leading-relaxed text-zinc-500">Your UBA Run activity is synced to your player profile in real time.</p>
              <Activity className="hidden h-10 w-10 shrink-0 text-cyan-500/40 sm:block" />
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-zinc-800 bg-[#0b0b14] p-4">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.25em] text-zinc-500">Permanent QR</p>
              <p className="mt-1 text-xs font-bold text-white">UBA RUN PASS</p>
            </div>
            <QrCode className="h-5 w-5 text-cyan-400" />
          </div>
          <button onClick={() => setIsQrOpen(true)} className="group mx-auto block rounded-lg bg-white p-3 transition-transform hover:scale-[1.02]" aria-label="Open permanent QR code">
            <svg viewBox="0 0 23 23" className="h-32 w-32" shapeRendering="crispEdges">
              <rect width="23" height="23" fill="white" />
              {QR_MATRIX.map((row, y) => [...row].map((cell, x) => cell === '1' && (
                <rect key={`${x}-${y}`} x={x + 2} y={y + 2} width="1" height="1" fill="#07070e" />
              )))}
            </svg>
          </button>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button onClick={handleSaveQr} className="flex items-center justify-center gap-1.5 rounded-lg border border-cyan-500/30 py-2 text-[10px] font-black uppercase tracking-widest text-cyan-400 transition-colors hover:bg-cyan-500/10">
              <Save className="h-3.5 w-3.5" /> Save
            </button>
            <button onClick={() => setIsQrOpen(true)} className="flex items-center justify-center gap-1.5 rounded-lg border border-zinc-700 py-2 text-[10px] font-black uppercase tracking-widest text-zinc-300 transition-colors hover:border-cyan-500/30 hover:text-cyan-400">
              <ExternalLink className="h-3.5 w-3.5" /> Open
            </button>
          </div>
        </section>
      </div>

      {checkInMessage && (
        <div className="mt-4 rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-3 text-center text-xs font-bold text-cyan-300">
          {checkInMessage}
        </div>
      )}

      {!isScanning ? (
        <button
          onClick={() => setIsScanning(true)}
          className="mt-4 flex w-full items-center justify-center gap-3 rounded-xl bg-cyan-400 py-4 text-xs font-black uppercase tracking-[0.2em] text-black shadow-[0_0_28px_rgba(6,182,212,0.4)] transition-all hover:scale-[1.01] hover:bg-cyan-300 active:scale-[0.99]"
        >
          <ScanLine className="h-5 w-5" />
          SCAN QR TO CHECK IN
        </button>
      ) : (
        <div className="mt-4 rounded-xl border border-emerald-400/30 bg-[#0b0b14] p-4">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Scanner Ready</p>
            <button onClick={() => setIsScanning(false)} className="text-zinc-500 hover:text-white"><X className="h-4 w-4" /></button>
          </div>
          <QRScanner onScanSuccess={handleScan} />
          <div className="mt-3 text-center">
            <button onClick={() => setShowArenaPicker(true)} className="text-[10px] font-black uppercase tracking-widest text-cyan-400 hover:text-cyan-300">
              No camera? Check in manually
            </button>
          </div>
        </div>
      )}

      {showArenaPicker && (
        <div className="mt-4 rounded-xl border border-cyan-500/25 bg-[#0b0b14] p-4">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-[10px] font-black uppercase tracking-widest text-cyan-400">Select Arena / Node</p>
            <button onClick={() => setShowArenaPicker(false)} className="text-zinc-500 hover:text-white"><X className="h-4 w-4" /></button>
          </div>
          <div className="space-y-2">
            {ARENAS.map((arena) => (
              <button
                key={arena.id}
                onClick={() => doCheckIn(arena.id, arena.name)}
                className="flex w-full items-center justify-between rounded-lg border border-zinc-800 bg-[#07070e] px-4 py-3 text-left transition-colors hover:border-cyan-500/40"
              >
                <span className="flex items-center gap-2 text-xs font-bold text-white"><MapPin className="h-3.5 w-3.5 text-cyan-400" /> {arena.name}</span>
                <span className="text-[9px] uppercase tracking-widest text-zinc-500">{arena.location}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-4">
        {[
          { label: 'Runs Attended', value: String(stats.attended), color: 'text-cyan-400' },
          { label: 'Active Runs', value: String(stats.active), color: 'text-emerald-400' },
          { label: 'Upcoming', value: String(stats.upcoming), color: 'text-blue-400' },
        ].map(metric => (
          <div key={metric.label} className="rounded-xl border border-zinc-800 bg-[#0b0b14] p-3 sm:p-4">
            <p className="text-[8px] font-black uppercase leading-tight tracking-[0.15em] text-zinc-500 sm:text-[9px]">{metric.label}</p>
            <p className={`mt-2 text-2xl font-black ${metric.color} sm:text-3xl`}>{metric.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-zinc-800 bg-[#0b0b14] p-2">
        <div className="flex gap-1 overflow-x-auto">
          {RUN_TABS.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex min-w-[92px] flex-1 flex-col items-center gap-1.5 rounded-lg px-2 py-3 text-[8px] font-black uppercase tracking-wider transition-all sm:text-[9px] ${isActive ? 'bg-cyan-400/15 text-cyan-400 shadow-[inset_0_-2px_0_#22d3ee]' : 'text-zinc-600 hover:bg-white/5 hover:text-zinc-300'}`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {(activeTab === 'my-runs' || activeTab === 'history') && (
        <div className="mt-4 space-y-2">
          {recentCheckIns.length === 0 && (
            <p className="rounded-xl border border-zinc-800 bg-[#0b0b14]/60 p-4 text-center text-xs text-zinc-500">No check-ins yet. Scan a node's QR code to log your first run.</p>
          )}
          {recentCheckIns.map((checkIn) => (
            <div key={checkIn.id} className="flex items-center justify-between rounded-xl border border-zinc-800 bg-[#0b0b14]/60 px-4 py-3">
              <div>
                <p className="text-xs font-bold text-white">{checkIn.arenaName || checkIn.arenaId}</p>
                <p className="text-[9px] uppercase tracking-widest text-zinc-500">{formatTimestamp(checkIn)}</p>
              </div>
              <span className="text-xs font-black text-emerald-400">+{checkIn.meritPoints} MP</span>
            </div>
          ))}
        </div>
      )}

      <div className="mt-4 flex items-center justify-between rounded-xl border border-zinc-800/80 bg-[#0b0b14]/60 px-4 py-3">
        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-zinc-500">Current View</p>
          <p className="mt-1 text-xs font-bold text-white">{RUN_TABS.find(tab => tab.id === activeTab)?.label}</p>
        </div>
        <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-zinc-600">
          <Clock3 className="h-3.5 w-3.5" /> Syncing
        </div>
      </div>

      {isQrOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-5 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl border border-cyan-500/30 bg-[#0b0b14] p-6 text-center shadow-[0_0_45px_rgba(6,182,212,0.2)]">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-cyan-400">Permanent UBA Run Pass</p>
            <div className="mx-auto my-5 w-fit rounded-xl bg-white p-4">
              <svg viewBox="0 0 23 23" className="h-52 w-52" shapeRendering="crispEdges">
                <rect width="23" height="23" fill="white" />
                {QR_MATRIX.map((row, y) => [...row].map((cell, x) => cell === '1' && (
                  <rect key={`${x}-${y}`} x={x + 2} y={y + 2} width="1" height="1" fill="#07070e" />
                )))}
              </svg>
            </div>
            <p className="text-xs text-zinc-500">Use this permanent pass at any active UBA Run check-in station.</p>
            <button onClick={() => setIsQrOpen(false)} className="mt-5 w-full rounded-xl bg-cyan-400 py-3 text-xs font-black uppercase tracking-widest text-black hover:bg-cyan-300">Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
