import React, { useEffect, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  ChevronRight,
  CircleDot,
  Clock3,
  Crosshair,
  Database,
  Filter,
  HeartPulse,
  MapPin,
  MessageSquare,
  Play,
  Radio,
  Search,
  Shield,
  Target,
  TrendingUp,
  Trophy,
  Users,
  Wallet,
  Zap,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TABS = ['HOME', 'LOBBY', 'EXP', 'SUPPORT', 'PROFILE'];

const TEAM_FILTERS = [
  { id: 'ALL', label: 'ALL NODES' },
  { id: 'UBA', label: 'UBA' },
  { id: 'CC', label: 'CREEK CITY' },
  { id: 'SB', label: 'SOUTH BAY' },
];

const TEAMS = [
  { id: 'UBA', short: 'UBA', name: 'UBA Ascend', color: '#22d3ee', active: true },
  { id: 'CC', short: 'CC', name: 'Creek City', color: '#a78bfa', active: true },
  { id: 'SB', short: 'SB', name: 'South Bay', color: '#fb923c', active: false },
  { id: 'NR', short: 'NR', name: 'North Ridge', color: '#4ade80', active: true },
];

const EVENTS = [
  { name: 'Centura Dome Open Run', location: 'Centura Dome', seconds: 18 * 60 + 32, players: 14 },
  { name: 'Creek City Skill Lab', location: 'Coconut Creek', seconds: 42 * 60 + 8, players: 8 },
  { name: 'South Bay 5v5', location: 'South Florida Node', seconds: 71 * 60 + 54, players: 10 },
];

function Panel({ children, className = '' }) {
  return (
    <section className={`rounded-2xl border border-cyan-500/20 bg-slate-950/80 p-4 shadow-[0_0_24px_rgba(8,145,178,0.08)] ${className}`}>
      {children}
    </section>
  );
}

function PanelTitle({ eyebrow, title, icon: Icon, action }) {
  return (
    <div className="mb-4 flex items-start justify-between gap-3">
      <div className="flex items-start gap-2.5">
        {Icon && (
          <div className="mt-0.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 p-1.5 text-cyan-300">
            <Icon className="h-3.5 w-3.5" />
          </div>
        )}
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-cyan-400">{eyebrow}</p>
          <h2 className="mt-1 text-sm font-black uppercase tracking-wider text-white">{title}</h2>
        </div>
      </div>
      {action}
    </div>
  );
}

function Metric({ label, value, suffix = '', icon: Icon, accent = 'text-white' }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#030712]/80 p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[9px] font-bold uppercase tracking-widest text-slate-500">{label}</span>
        {Icon && <Icon className="h-3.5 w-3.5 text-cyan-500/70" />}
      </div>
      <p className={`mt-2 text-2xl font-black tracking-tight ${accent}`}>
        {value}<span className="ml-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">{suffix}</span>
      </p>
    </div>
  );
}

function IsometricMap() {
  return (
    <div className="relative h-32 overflow-hidden rounded-xl border border-cyan-500/20 bg-[#05111d]">
      <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(34,211,238,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.18)_1px,transparent_1px)] [background-size:24px_24px]" />
      <div className="absolute left-1/2 top-1/2 h-32 w-52 -translate-x-1/2 -translate-y-1/2 rotate-[-7deg] skew-y-[-15deg] border border-cyan-400/60 bg-cyan-500/5 shadow-[0_0_22px_rgba(34,211,238,0.2)]">
        <div className="absolute left-5 top-5 h-14 w-16 border border-cyan-300/50 bg-cyan-400/10" />
        <div className="absolute right-5 top-8 h-10 w-20 border border-cyan-300/40 bg-cyan-400/10" />
        <div className="absolute bottom-5 left-12 h-8 w-28 border border-cyan-300/40 bg-cyan-400/10" />
      </div>
      <span className="absolute left-[22%] top-[28%] h-2 w-2 animate-pulse rounded-full bg-cyan-300 shadow-[0_0_12px_5px_rgba(34,211,238,0.45)]" />
      <span className="absolute right-[25%] top-[42%] h-2 w-2 rounded-full bg-violet-300 shadow-[0_0_12px_5px_rgba(167,139,250,0.35)]" />
      <span className="absolute bottom-3 left-3 font-mono text-[9px] font-bold uppercase tracking-widest text-cyan-400/80">NODE MAP // LIVE</span>
      <span className="absolute bottom-3 right-3 font-mono text-[9px] text-slate-500">26.2712° N</span>
    </div>
  );
}

function ActivityFeed({ icon: Icon, title, detail, time, tone = 'cyan' }) {
  return (
    <div className="flex items-center gap-3 border-b border-slate-800/80 py-3 last:border-0 last:pb-0">
      <div className={`rounded-lg border p-2 ${tone === 'violet' ? 'border-violet-400/30 bg-violet-400/10 text-violet-300' : 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300'}`}>
        <Icon className="h-3.5 w-3.5" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[11px] font-black uppercase tracking-wider text-slate-200">{title}</p>
        <p className="mt-1 truncate text-[10px] text-slate-500">{detail}</p>
      </div>
      <span className="shrink-0 font-mono text-[9px] text-slate-600">{time}</span>
    </div>
  );
}

function NetworkGraph() {
  return (
    <div className="relative h-36 overflow-hidden rounded-xl border border-slate-800 bg-[#030712]">
      <svg viewBox="0 0 420 150" className="absolute inset-0 h-full w-full" aria-label="Player network graph">
        <defs>
          <linearGradient id="network-line" x1="0" x2="1">
            <stop offset="0" stopColor="#164e63" />
            <stop offset="0.5" stopColor="#22d3ee" />
            <stop offset="1" stopColor="#164e63" />
          </linearGradient>
        </defs>
        <path d="M60 108L130 42L210 85L284 30L370 98M130 42L170 122L284 30M210 85L350 45" fill="none" stroke="url(#network-line)" strokeDasharray="4 5" strokeWidth="1.5" />
        <path d="M60 108L210 85L370 98" fill="none" stroke="#0e7490" strokeWidth="1" />
        {[['60', '108', '#22d3ee'], ['130', '42', '#a78bfa'], ['210', '85', '#22d3ee'], ['284', '30', '#4ade80'], ['370', '98', '#fb923c'], ['170', '122', '#64748b'], ['350', '45', '#22d3ee']].map(([cx, cy, color], index) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r={index < 5 ? '8' : '5'} fill="#030712" stroke={color} strokeWidth="2" />
            <circle cx={cx} cy={cy} r="2.5" fill={color} />
          </g>
        ))}
      </svg>
      <div className="absolute left-3 top-3 text-[9px] font-bold uppercase tracking-widest text-cyan-400">NODE RELATIONSHIP MAP</div>
      <div className="absolute bottom-2 right-3 font-mono text-[9px] text-slate-600">7 CONNECTED // 3 ACTIVE</div>
    </div>
  );
}

function TrendLine() {
  return (
    <div className="relative h-28 rounded-xl border border-slate-800 bg-[#030712]/70 p-2">
      <svg viewBox="0 0 420 105" className="h-full w-full" preserveAspectRatio="none" aria-label="Ascend Points upward trend graph">
        <defs>
          <linearGradient id="ap-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#22d3ee" stopOpacity="0.3" />
            <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
          </linearGradient>
          <filter id="ap-glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <path d="M8 88H412M8 58H412M8 28H412" stroke="#164e63" strokeDasharray="3 7" />
        <path d="M8 88L78 84L145 86L210 67L275 70L340 38L412 20V100H8Z" fill="url(#ap-fill)" />
        <path d="M8 88L78 84L145 86L210 67L275 70L340 38L412 20" fill="none" filter="url(#ap-glow)" stroke="#22d3ee" strokeWidth="3" />
        <circle cx="412" cy="20" fill="#a5f3fc" r="4" />
      </svg>
      <span className="absolute bottom-1 left-2 font-mono text-[8px] text-slate-600">START</span>
      <span className="absolute right-2 top-1 font-mono text-[8px] text-cyan-400">PROJECTED TRAJECTORY</span>
    </div>
  );
}

function Sparkline({ color = '#22d3ee' }) {
  return (
    <svg viewBox="0 0 90 28" className="h-7 w-full" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 22H90" stroke="#1e293b" strokeWidth="1" />
      <path d="M0 22L13 22L26 22L39 22L52 22L65 22L78 22L90 22" fill="none" stroke={color} strokeDasharray="2 3" strokeWidth="1.5" />
    </svg>
  );
}

function HexBadge({ icon: Icon, label, color }) {
  return (
    <div className="group flex flex-col items-center gap-2">
      <div
        className="relative flex h-14 w-14 items-center justify-center [clip-path:polygon(25%_6%,75%_6%,100%_50%,75%_94%,25%_94%,0_50%)]"
        style={{ background: `linear-gradient(145deg, ${color}55, #030712 70%)`, filter: `drop-shadow(0 0 8px ${color}66)` }}
      >
        <div className="flex h-11 w-11 items-center justify-center [clip-path:polygon(25%_6%,75%_6%,100%_50%,75%_94%,25%_94%,0_50%)] bg-[#07111e]">
          <Icon className="h-5 w-5" style={{ color }} />
        </div>
      </div>
      <span className="text-center text-[8px] font-black uppercase tracking-wider text-slate-500 group-hover:text-cyan-300">{label}</span>
    </div>
  );
}

function formatCountdown(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function formatDuration(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${hours ? `${String(hours).padStart(2, '0')}:` : ''}${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export default function PlayerCentralEngine({
  user,
  meritScore = 0,
  ascendPoints = 0,
  profilePic = null,
  position = 'Not set',
  height = 'Not set',
  nodeSector = 'CENTURA DOME',
  onNavigate,
}) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('HOME');
  const [teamFilter, setTeamFilter] = useState('ALL');
  const [countdownTick, setCountdownTick] = useState(0);
  const [walletNotice, setWalletNotice] = useState('');
  const [checkInNotice, setCheckInNotice] = useState('');

  useEffect(() => {
    const timer = window.setInterval(() => setCountdownTick((tick) => tick + 1), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const filteredTeams = teamFilter === 'ALL' ? TEAMS : TEAMS.filter((team) => team.id === teamFilter);
  const displayName = user?.fullName || 'Ascender';
  const firstName = displayName.trim().split(/\s+/)[0] || 'Ascender';
  const playerHandle = `@${firstName.replace(/[^a-z0-9_-]/gi, '')}`;
  const accessNode = `${playerHandle}_R11`;
  const initial = firstName.charAt(0).toUpperCase();
  const currentXp = Math.max(0, Number(ascendPoints) || 0);
  const xpGoal = Math.max(1000, Math.ceil((currentXp + 1) / 1000) * 1000);
  const xpPercent = Math.min(100, (currentXp / xpGoal) * 100);

  const handleNavigation = (tab) => {
    setActiveTab(tab);
    onNavigate?.(tab.toLowerCase());
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#030712] px-4 pb-20 pt-32 text-white sm:px-6">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(34,211,238,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.08)_1px,transparent_1px)] [background-size:38px_38px]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_50%_0%,rgba(8,145,178,0.22),transparent_68%)]" />

      <main className="relative mx-auto flex w-full max-w-[1500px] flex-col gap-5">
        <header className="flex flex-col gap-4 border-b border-cyan-500/20 pb-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/50 bg-cyan-500/10 text-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.25)]">
              <Crosshair className="h-5 w-5" />
            </div>
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-400">UBA PLAYER CENTRAL <span className="text-slate-600">[ ACCESS NODE: <span className="text-white">{accessNode}</span> ]</span></p>
            </div>
            <span className="ml-2 hidden items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-emerald-300 sm:flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" /> SESSION ACTIVE
            </span>
          </div>

          <div className="min-w-0 xl:w-[410px]">
            <div className="mb-2 flex items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">Welcome back, <span className="text-cyan-400">{playerHandle}!</span></h1>
                <p className="mt-1 text-[10px] font-mono uppercase tracking-widest text-slate-500">Level 01 // Player progression online</p>
              </div>
              <span className="shrink-0 text-xs font-black text-cyan-300">{currentXp.toLocaleString()} / {xpGoal.toLocaleString()} XP</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full border border-cyan-500/30 bg-slate-900">
              <div className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-cyan-300 to-blue-400 shadow-[0_0_14px_rgba(34,211,238,0.75)]" style={{ width: `${xpPercent}%` }} />
            </div>
            <div className="mt-1 flex justify-between text-[9px] font-mono uppercase tracking-wider text-slate-600">
              <span>Current XP</span><span>{Math.max(0, xpGoal - currentXp).toLocaleString()} XP to Level 02</span>
            </div>
          </div>
        </header>

        <nav className="flex overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/85 p-1" aria-label="Player Central navigation">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => handleNavigation(tab)}
              className={`min-w-[100px] flex-1 rounded-lg px-4 py-3 text-[10px] font-black uppercase tracking-[0.2em] transition ${
                activeTab === tab
                  ? 'bg-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.35)]'
                  : 'text-slate-500 hover:bg-slate-900 hover:text-cyan-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>

        <div className="grid items-start gap-5 xl:grid-cols-[minmax(250px,0.85fr)_minmax(420px,1.3fr)_minmax(280px,0.95fr)]">
          <div className="space-y-5">
            <Panel>
              <PanelTitle eyebrow="Live player telemetry" title="Status & feeds" icon={Activity} action={<span className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-widest text-emerald-300"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" /> LIVE</span>} />
              <div className="grid grid-cols-2 gap-2">
                <Metric label="Heart rate" value="0" suffix="BPM" icon={HeartPulse} accent="text-rose-300" />
                <Metric label="Biomechanics" value="0" suffix="KPH" icon={Zap} accent="text-cyan-300" />
              </div>
              <div className="mt-3">
                <IsometricMap />
              </div>
              <div className="mt-3 flex items-end justify-between rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-3">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-widest text-slate-500">Merit Score</p>
                  <p className="mt-1 text-3xl font-black text-cyan-300">{meritScore}</p>
                </div>
                <div className="text-right">
                  <p className="text-[9px] font-bold uppercase tracking-widest text-slate-500">Current Rank</p>
                  <p className="mt-1 text-sm font-black uppercase tracking-wider text-slate-300">UNRANKED</p>
                </div>
              </div>
            </Panel>

            <Panel>
              <PanelTitle eyebrow="Court relay" title="Live activity feed" icon={Radio} action={<span className="font-mono text-[9px] text-slate-600">0 EVENTS</span>} />
              <ActivityFeed icon={MapPin} title="No active check-ins" detail="Your live court activity will appear here" time="--:--" />
              <ActivityFeed icon={Users} title="Network scan ready" detail="Connect to a node to begin tracking" time="NOW" tone="violet" />
              {checkInNotice && <p className="mt-3 rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-cyan-300">{checkInNotice}</p>}
              <button
                type="button"
                onClick={() => {
                  setCheckInNotice('Opening Centura Dome check-in...');
                  navigate('/checkin/centura-dome');
                }}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-cyan-500/40 bg-cyan-500/10 py-3 text-[10px] font-black uppercase tracking-widest text-cyan-300 transition hover:bg-cyan-400 hover:text-slate-950"
              >
                <MapPin className="h-3.5 w-3.5" /> NODE CHECK-IN <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </Panel>

            <Panel className="border-cyan-400/30 bg-gradient-to-br from-cyan-950/40 to-slate-950/80">
              <PanelTitle eyebrow="Local discovery" title="Pickup games" icon={Target} />
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-black uppercase tracking-wider text-white">Find your next run</p>
                  <p className="mt-1 text-[10px] leading-relaxed text-slate-500">Scan nearby nodes for open court sessions.</p>
                </div>
                <div className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 p-2 text-cyan-300"><Search className="h-4 w-4" /></div>
              </div>
              <button type="button" onClick={() => handleNavigation('LOBBY')} className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-cyan-400 py-3 text-[10px] font-black uppercase tracking-widest text-slate-950 shadow-[0_0_16px_rgba(34,211,238,0.35)] transition hover:bg-cyan-300">
                ENTER NODE HUB <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </Panel>
          </div>

          <div className="space-y-5">
            <Panel>
              <PanelTitle eyebrow="Connected ecosystem" title="Network analytics" icon={Database} action={<button type="button" className="text-slate-500 transition hover:text-cyan-300" aria-label="Filter network"><Filter className="h-4 w-4" /></button>} />
              <div className="mb-3 flex gap-1.5 overflow-x-auto pb-1">
                {TEAM_FILTERS.map((filter) => (
                  <button key={filter.id} type="button" onClick={() => setTeamFilter(filter.id)} className={`whitespace-nowrap rounded-md border px-2.5 py-1.5 text-[9px] font-black uppercase tracking-wider transition ${teamFilter === filter.id ? 'border-cyan-400/60 bg-cyan-400/15 text-cyan-300' : 'border-slate-800 text-slate-600 hover:border-cyan-500/30 hover:text-slate-400'}`}>
                    {filter.label}
                  </button>
                ))}
              </div>
              <div className="mb-3 flex gap-2">
                {filteredTeams.map((team) => (
                  <div key={team.id} className="flex items-center gap-2 rounded-lg border border-slate-800 bg-[#030712]/70 px-2.5 py-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border text-[8px] font-black" style={{ borderColor: `${team.color}99`, color: team.color, backgroundColor: `${team.color}14` }}>{team.short}</span>
                    <span className="hidden text-[9px] font-bold uppercase tracking-wider text-slate-400 sm:block">{team.name}</span>
                    {team.active && <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />}
                  </div>
                ))}
              </div>
              <NetworkGraph />
              <div className="mt-3 overflow-hidden rounded-xl border border-slate-800">
                <div className="grid grid-cols-[1fr_55px_55px_55px] border-b border-slate-800 bg-slate-900/80 px-3 py-2 text-[8px] font-black uppercase tracking-widest text-slate-600">
                  <span>Standings // Live nodes</span><span className="text-right">W</span><span className="text-right">L</span><span className="text-right">NET</span>
                </div>
                {[['Creek City', '08', '02', '+18'], ['UBA Select', '06', '03', '+12'], ['South Bay', '04', '05', '-02']].map(([name, wins, losses, net], index) => (
                  <div key={name} className="grid grid-cols-[1fr_55px_55px_55px] items-center border-b border-slate-800/70 px-3 py-2.5 last:border-0">
                    <span className="flex items-center gap-2 text-[10px] font-bold text-slate-300"><span className="font-mono text-[9px] text-cyan-500">{String(index + 1).padStart(2, '0')}</span>{name}</span>
                    <span className="text-right font-mono text-[10px] text-slate-400">{wins}</span><span className="text-right font-mono text-[10px] text-slate-500">{losses}</span><span className={`text-right font-mono text-[10px] ${net.startsWith('+') ? 'text-emerald-300' : 'text-rose-300'}`}>{net}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 rounded-xl border border-slate-800 bg-[#030712]/60 p-3">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-[9px] font-black uppercase tracking-widest text-cyan-400">Featured node grid</p>
                  <span className="text-[8px] font-mono uppercase tracking-wider text-slate-600">4 SIGNALS</span>
                </div>
                <div className="grid grid-cols-4">
                  <HexBadge icon={Radio} label="LIVE" color="#22d3ee" />
                  <HexBadge icon={Crosshair} label="TRACK" color="#a78bfa" />
                  <HexBadge icon={Users} label="TEAM" color="#4ade80" />
                  <HexBadge icon={Database} label="DATA" color="#fb923c" />
                </div>
              </div>
            </Panel>

            <Panel>
              <PanelTitle eyebrow="Progression signal" title="Ascend Points (AP)" icon={TrendingUp} action={<span className="text-right"><span className="block text-2xl font-black text-cyan-300">{currentXp.toLocaleString()}</span><span className="text-[8px] font-bold uppercase tracking-widest text-slate-600">CURRENT AP</span></span>} />
              <TrendLine />
              <div className="mt-2 flex items-center justify-between text-[9px] font-mono uppercase tracking-wider text-slate-600"><span>Baseline</span><span className="flex items-center gap-1 text-cyan-400"><ArrowUpRight className="h-3 w-3" /> Upward trajectory ready</span></div>
            </Panel>

            <Panel>
              <PanelTitle eyebrow="Progression matrix" title="Accomplishments" icon={Trophy} action={<span className="text-[9px] font-bold uppercase tracking-widest text-emerald-300">05 UNLOCKED</span>} />
              <div className="grid grid-cols-5 gap-2">
                <HexBadge icon={Zap} label="First Step" color="#22d3ee" />
                <HexBadge icon={Target} label="Target Lock" color="#a78bfa" />
                <HexBadge icon={Users} label="Team Link" color="#4ade80" />
                <HexBadge icon={Shield} label="Court Guard" color="#fb923c" />
                <HexBadge icon={Trophy} label="Node Ready" color="#facc15" />
              </div>
            </Panel>

            <Panel>
              <PanelTitle eyebrow="Performance telemetry" title="Stats tracker" icon={BarChart3} action={<span className="text-[9px] font-bold uppercase tracking-widest text-slate-600">BASELINE</span>} />
              <div className="grid grid-cols-2 gap-2">
                {[['PPG', '#22d3ee'], ['RPG', '#a78bfa'], ['APG', '#4ade80'], ['DEF RATING', '#fb923c']].map(([label, color]) => (
                  <div key={label} className="rounded-xl border border-slate-800 bg-[#030712]/70 p-3">
                    <div className="flex items-center justify-between"><span className="text-[9px] font-black uppercase tracking-widest text-slate-500">{label}</span><span className="text-sm font-black text-white">0</span></div>
                    <div className="mt-2"><Sparkline color={color} /></div>
                    <span className="text-[8px] font-mono uppercase tracking-wider text-slate-600">NO GAMES LOGGED</span>
                  </div>
                ))}
              </div>
            </Panel>
          </div>

          <div className="space-y-5">
            <Panel>
              <PanelTitle eyebrow="Open court discovery" title="Discover games" icon={Search} action={<span className="text-[9px] font-bold uppercase tracking-widest text-cyan-400">03 LIVE</span>} />
              <div className="space-y-2">
                {EVENTS.map((event, index) => (
                  <div key={event.name} className="rounded-xl border border-slate-800 bg-[#030712]/70 p-3 transition hover:border-cyan-500/40">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex min-w-0 items-start gap-2">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-cyan-400/10 text-cyan-300"><CircleDot className="h-3 w-3" /></span>
                        <div className="min-w-0"><p className="truncate text-[10px] font-black uppercase tracking-wider text-slate-200">{event.name}</p><p className="mt-1 flex items-center gap-1 truncate text-[9px] text-slate-600"><MapPin className="h-2.5 w-2.5" />{event.location}</p></div>
                      </div>
                      <span className="shrink-0 rounded bg-rose-400/10 px-1.5 py-1 text-[8px] font-black uppercase tracking-wider text-rose-300">LIVE</span>
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-slate-800 pt-2"><span className="flex items-center gap-1 text-[9px] font-mono text-slate-500"><Clock3 className="h-3 w-3" />{formatCountdown(Math.max(0, event.seconds - countdownTick))}</span><span className="text-[9px] font-bold uppercase tracking-wider text-cyan-400">{event.players} PLAYERS <ChevronRight className="inline h-3 w-3" /></span></div>
                  </div>
                ))}
              </div>
            </Panel>

            <Panel>
              <PanelTitle eyebrow="Personal progression" title="Active Ascend activity" icon={Clock3} action={<span className="text-[9px] font-bold uppercase tracking-widest text-emerald-300">TRACKING</span>} />
              <div className="space-y-1">
                {[['Profile calibration', 'SYNCING', formatDuration(12 * 60 + 44 + countdownTick), Zap], ['Node discovery scan', 'ACTIVE', formatDuration(4 * 60 + 18 + countdownTick), Search], ['Merit baseline', 'READY', formatDuration(countdownTick), Target]].map(([title, status, duration, Icon]) => (
                  <div key={title} className="flex items-center gap-3 border-b border-slate-800/80 py-3 last:border-0">
                    <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/10 p-2 text-cyan-300"><Icon className="h-3.5 w-3.5" /></div>
                    <div className="min-w-0 flex-1"><p className="truncate text-[10px] font-black uppercase tracking-wider text-slate-300">{title}</p><p className="mt-1 text-[9px] font-bold uppercase tracking-widest text-cyan-500/70">{status}</p></div>
                    <span className="font-mono text-[10px] text-slate-500">{duration}</span>
                  </div>
                ))}
              </div>
            </Panel>

            <Panel className="border-cyan-500/30 bg-gradient-to-br from-cyan-950/30 via-slate-950/90 to-violet-950/20">
              <PanelTitle eyebrow="Identity node" title="Player profile" icon={Users} action={<span className="rounded border border-emerald-400/30 bg-emerald-400/10 px-1.5 py-1 text-[8px] font-black uppercase tracking-wider text-emerald-300">VERIFIED</span>} />
              <div className="flex items-start gap-3">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-cyan-400/50 bg-cyan-400/10 text-xl font-black text-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.25)]">
                  {profilePic ? <img src={profilePic} alt={`${displayName} profile`} className="h-full w-full object-cover" /> : initial}
                </div>
                <div className="min-w-0"><h3 className="text-lg font-black text-white">{playerHandle}</h3><p className="text-[9px] font-bold uppercase tracking-widest text-cyan-400">Two-Way Ascender</p><p className="mt-2 text-[10px] leading-relaxed text-slate-500">Building a verified game profile from every run, drill, and connection.</p></div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2 border-y border-slate-800 py-3 text-[9px] font-bold uppercase tracking-wider"><span className="text-slate-500">Position <strong className="ml-1 text-white">{position}</strong></span><span className="truncate text-slate-500">Node <strong className="ml-1 text-white">{nodeSector}</strong></span><span className="text-slate-500">Height <strong className="ml-1 text-white">{height}</strong></span><span className="text-slate-500">Status <strong className="ml-1 text-emerald-300">READY</strong></span></div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {['#0b2033', '#132342', '#201538'].map((background, index) => <div key={background} className="relative flex aspect-video items-center justify-center overflow-hidden rounded-lg border border-cyan-500/20" style={{ background }}><Play className="h-4 w-4 text-cyan-300/80" /><span className="absolute bottom-1 left-1 text-[7px] font-mono text-cyan-400/80">REEL 0{index + 1}</span></div>)}
              </div>
              {walletNotice && <p className="mt-3 text-[9px] font-bold uppercase tracking-wider text-cyan-300">{walletNotice}</p>}
              <button type="button" onClick={() => setWalletNotice('Wallet console ready for setup.')} className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-cyan-500/40 bg-slate-900/80 py-3 text-[10px] font-black uppercase tracking-widest text-cyan-300 transition hover:border-cyan-300 hover:bg-cyan-400 hover:text-slate-950"><Wallet className="h-3.5 w-3.5" /> MANAGE WALLET</button>
            </Panel>
          </div>
        </div>

        <button type="button" onClick={() => handleNavigation('LOBBY')} className="group flex w-full flex-col items-center justify-center rounded-2xl border border-cyan-300/60 bg-cyan-400 py-4 text-slate-950 shadow-[0_0_28px_rgba(34,211,238,0.35)] transition hover:bg-cyan-300 sm:flex-row sm:gap-4">
          <span className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em]">ENTER NODE NETWORK HUB <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
          <span className="text-[9px] font-black uppercase tracking-[0.18em] text-slate-800/70">STREAM <span className="mx-1">·</span> PREDICT <span className="mx-1">·</span> TRADE</span>
        </button>
      </main>
    </section>
  );
}