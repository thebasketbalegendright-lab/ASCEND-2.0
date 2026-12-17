import { TabType } from '../../App';
import { ArrowUpRight, CircleUserRound, Download, Grid2X2, Home, Info, Radio, TrendingUp, UserRoundPlus, Users } from 'lucide-react';
import CyberCourt from './CyberCourt';

interface CyberCourtHomeProps {
  setActiveTab: (tab: TabType) => void;
  onStartCareer: () => void;
  onBecomeFan: () => void;
}

const navigationItems = [
  { label: 'Home', tab: 'home', icon: Home },
  { label: 'Sectors', tab: 'ascension-playground', icon: Grid2X2 },
  { label: 'Register Profile', tab: 'register', icon: UserRoundPlus },
  { label: 'Fan Progression', tab: 'fans', icon: Users },
  { label: 'Player Progression', tab: 'players', icon: TrendingUp },
  { label: 'Live Network', tab: 'rising-network', icon: Radio },
  { label: 'About UBA', tab: 'about', icon: Info },
] as const;

export function CyberCourtHome({ setActiveTab, onStartCareer, onBecomeFan }: CyberCourtHomeProps) {
  return (
    <section className="relative h-[100svh] min-h-[480px] overflow-hidden bg-[#02050d] font-sans text-white selection:bg-cyan-400 selection:text-black">
      <CyberCourt />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(2,5,13,.4),transparent_24%,transparent_68%,rgba(2,5,13,.55))]" />

      <aside className="absolute inset-y-0 left-0 z-20 w-16 border-r border-cyan-300/20 bg-[#030812]/90 shadow-[8px_0_30px_rgba(0,0,0,.4)] backdrop-blur-sm sm:w-52">
        <div className="flex h-16 items-center justify-center border-b border-cyan-300/15 px-2 sm:justify-start sm:px-5">
          <span className="font-mono text-[9px] font-black uppercase tracking-[0.16em] text-cyan-200 sm:text-xs">ASCEND SECTORS</span>
        </div>
        <nav aria-label="Main navigation" className="flex flex-col gap-1 px-2 py-4 sm:px-3">
          {navigationItems.map(({ label, tab, icon: Icon }) => (
            <button
              key={tab}
              type="button"
              title={label}
              aria-label={label}
              aria-current={tab === 'home' ? 'page' : undefined}
              onClick={() => setActiveTab(tab)}
              className={`flex h-11 items-center justify-center gap-3 border-l-2 px-2 text-left text-[10px] font-bold uppercase tracking-wider transition sm:justify-start sm:px-3 ${tab === 'home' ? 'border-cyan-300 bg-cyan-300/10 text-cyan-100' : 'border-transparent text-slate-400 hover:border-cyan-400/50 hover:bg-white/5 hover:text-cyan-100'}`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </nav>
      </aside>

      <header className="absolute inset-x-16 top-5 z-10 text-center sm:inset-x-52 sm:top-6">
        <h1 className="font-black uppercase leading-none tracking-[0.16em] text-cyan-100 drop-shadow-[0_0_18px_rgba(103,232,249,.8)] text-4xl sm:text-5xl">ASCEND</h1>
        <p className="mt-2 font-mono text-[8px] font-bold uppercase tracking-[0.36em] text-cyan-200 sm:text-[10px]">NEXT GEN OF B-BALL</p>
      </header>

      <div className="absolute inset-x-16 bottom-6 z-20 flex justify-center px-3 sm:inset-x-52 sm:bottom-8">
        <div className="flex w-full max-w-[540px] flex-col items-center gap-2">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('uba:install-app'))}
            className="flex min-h-12 w-full max-w-[220px] items-center justify-center gap-2 border border-cyan-100 bg-cyan-400 px-5 text-xs font-black uppercase tracking-[0.12em] text-slate-950 shadow-[0_0_28px_rgba(34,211,238,.65)] transition hover:bg-cyan-200"
          >
            <Download className="h-4 w-4" /> DOWNLOAD THE GAME
          </button>
          <div className="flex w-full flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={onStartCareer}
              className="flex min-h-12 flex-1 items-center justify-center gap-2 border border-cyan-200/80 bg-cyan-400/90 px-4 text-[10px] font-black uppercase tracking-[0.12em] text-slate-950 shadow-[0_0_22px_rgba(34,211,238,.38)] transition hover:bg-cyan-200 sm:text-xs"
            >
              <ArrowUpRight className="h-4 w-4" /> START YOUR OWN CAREER
            </button>
            <button
              type="button"
              onClick={onBecomeFan}
              className="flex min-h-12 flex-1 items-center justify-center gap-2 border border-cyan-100/40 bg-[#06101d]/85 px-4 text-[10px] font-black uppercase tracking-[0.12em] text-cyan-100 shadow-[0_0_16px_rgba(34,211,238,.14)] transition hover:border-cyan-200 hover:bg-cyan-950/90 sm:text-xs"
            >
              <CircleUserRound className="h-4 w-4" /> BECOME A FAN
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}