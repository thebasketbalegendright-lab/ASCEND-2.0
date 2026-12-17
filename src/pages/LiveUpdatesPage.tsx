import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Target, MapPin, Calendar, Activity, ChevronDown } from 'lucide-react';
import { RegisterCard } from '../components/features/RegisterCard';

const RECENT_UPDATES = [
  {
    type: 'session',
    title: 'New Training Session Available',
    desc: 'Advanced Ball Handling Workshop at Centura Dome',
    time: '2 hours ago',
    color: 'cyan',
  },
  {
    type: 'merit',
    title: 'Merit Score Updated',
    desc: 'Player #WRIGHTNICK913 advanced to Tier 2',
    time: '5 hours ago',
    color: 'green',
  },
  {
    type: 'node',
    title: 'Node Maintenance Complete',
    desc: 'Ascension Playground systems fully operational',
    time: '1 day ago',
    color: 'cyan',
  },
];

export function LiveUpdatesPage() {
  const navigate = useNavigate();
  const [showAllUpdates, setShowAllUpdates] = useState(false);

  const visibleUpdates = showAllUpdates ? RECENT_UPDATES : RECENT_UPDATES.slice(0, 2);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex flex-col">
      {/* Top bar */}
      <div className="flex items-center justify-center pt-5 pb-2 px-5">
        <h1 className="text-xl font-black tracking-widest text-cyan-400">UBA <span className="text-lg">🚀</span></h1>
      </div>

      <div className="flex-1 flex flex-col px-5 pt-4 pb-8 max-w-md mx-auto w-full">

        {/* Section label */}
        <div className="flex items-center gap-2 mb-5">
          <ChevronDown className="w-4 h-4 text-cyan-400 rotate-[-90deg]" />
          <span className="text-[10px] font-black tracking-[0.25em] uppercase text-cyan-400">Live Updates</span>
        </div>

        {/* Standalone Registration Card */}
        <RegisterCard />

        {/* Major Announcement Card */}
        <div className="rounded-2xl border border-cyan-500/30 bg-[#0d0d15] p-5 mb-4 shadow-[0_0_16px_rgba(6,182,212,0.08)]">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0">
              <Target className="w-6 h-6 text-cyan-400" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-[10px] font-black tracking-[0.2em] uppercase text-green-400">Major Announcement</span>
              </div>
              <h3 className="text-lg font-black text-white tracking-tight">ASCENSION PLAYGROUND</h3>
            </div>
          </div>

          <p className="text-sm text-cyan-400 font-bold mb-3">Coming in June 2026</p>

          <p className="text-xs text-zinc-400 leading-relaxed mb-4">
            Get ready for the next evolution in basketball training. The Ascension Playground will feature
            cutting-edge Ascendilab technology, AI-powered performance tracking, and revolutionary
            training programs designed to elevate your game to the next level.
          </p>

          {/* Location / Launch / Status row */}
          <div className="grid grid-cols-3 gap-3 pt-3 border-t border-zinc-800">
            <div>
              <p className="text-[9px] font-black tracking-[0.15em] uppercase text-zinc-500 mb-1">Location</p>
              <div className="flex items-start gap-1">
                <MapPin className="w-3 h-3 text-zinc-400 mt-0.5 shrink-0" />
                <p className="text-xs text-white font-semibold leading-tight">Coconut Creek, FL</p>
              </div>
            </div>
            <div>
              <p className="text-[9px] font-black tracking-[0.15em] uppercase text-zinc-500 mb-1">Launch Date</p>
              <div className="flex items-start gap-1">
                <Calendar className="w-3 h-3 text-zinc-400 mt-0.5 shrink-0" />
                <p className="text-xs text-white font-semibold leading-tight">June 2026</p>
              </div>
            </div>
            <div>
              <p className="text-[9px] font-black tracking-[0.15em] uppercase text-zinc-500 mb-1">Status</p>
              <div className="flex items-start gap-1">
                <Activity className="w-3 h-3 text-green-400 mt-0.5 shrink-0" />
                <p className="text-xs text-green-400 font-semibold leading-tight">In Development</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Sign-ups & Updates */}
        <div className="rounded-2xl border border-zinc-800 bg-[#0d0d15] p-5 shadow-[0_0_16px_rgba(6,182,212,0.05)]">
          <h4 className="text-xs font-black tracking-[0.2em] uppercase text-zinc-400 mb-4 flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            Recent Sign-ups & Updates
          </h4>

          <div className="space-y-4">
            {visibleUpdates.map((update, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${update.color === 'cyan' ? 'bg-cyan-400' : 'bg-green-400'}`} />
                <div>
                  <p className="text-sm font-bold text-white">{update.title}</p>
                  <p className="text-xs text-zinc-500 mt-0.5">{update.desc}</p>
                  <p className="text-[10px] text-zinc-600 mt-1">{update.time}</p>
                </div>
              </div>
            ))}
          </div>

          {RECENT_UPDATES.length > 2 && (
            <button
              onClick={() => setShowAllUpdates(!showAllUpdates)}
              className="w-full mt-4 py-2 rounded-lg border border-zinc-800 text-zinc-500 text-xs font-bold uppercase tracking-widest hover:border-cyan-500/30 hover:text-cyan-400 transition-all"
            >
              {showAllUpdates ? 'Show Less' : 'View All Updates'}
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
