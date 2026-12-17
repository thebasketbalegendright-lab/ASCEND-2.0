import { useLocation, useNavigate } from 'react-router-dom';
import { Award, Home, Radio, Shield, UserPlus, Users } from 'lucide-react';

export default function SideNavigation() {
  const navigate = useNavigate();
  const location = useLocation();
  const activeTab = new URLSearchParams(location.search).get('tab');

  const tabs = [
    { id: 'home', label: 'Landing Portal', icon: Home, path: '/' },
    { id: 'fans', label: 'Fan Progression', icon: Users, path: '/?tab=fans' },
    { id: 'players', label: 'Player Progression', icon: Shield, path: '/?tab=players' },
    { id: 'shoot-arena', label: 'Shoot Arena', icon: Radio, path: '/rising-network' },
    { id: 'draft-arena', label: 'Draft Arena', icon: Award, path: '/register' },
    { id: 'register', label: 'Register Profile', icon: UserPlus, path: '/?tab=register' },
  ];

  return (
    <aside className="absolute left-6 top-1/2 z-30 hidden min-h-[85vh] -translate-y-1/2 flex-col justify-between rounded-2xl border border-cyan-400/30 bg-[#050b18]/80 p-3 shadow-[0_0_30px_rgba(0,229,255,0.15)] backdrop-blur-md pointer-events-auto lg:flex">
      <div className="border-b border-cyan-500/20 px-3 py-1 pb-2 font-mono text-[9px] font-black uppercase tracking-widest text-cyan-400">
        // ATHLETE PANEL
      </div>

      <div className="flex flex-1 flex-col justify-evenly py-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive =
            (tab.id === 'home' && location.pathname === '/' && !activeTab) ||
            (tab.id === 'shoot-arena' &&
              (location.pathname === '/rising-network' || activeTab === 'rising-network')) ||
            (tab.id === 'draft-arena' && location.pathname === '/register') ||
            (tab.id === 'register' && activeTab === 'register') ||
            (tab.id !== 'home' &&
              tab.id !== 'shoot-arena' &&
              tab.id !== 'draft-arena' &&
              tab.id !== 'register' &&
              activeTab === tab.id);

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => navigate(tab.path)}
              aria-current={isActive ? 'page' : undefined}
              className={`group flex items-center gap-3 rounded-xl border px-4 py-2.5 text-left font-mono text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                isActive
                  ? 'border-[#00ffcc] bg-[#00ffcc]/20 text-[#00ffcc] shadow-[0_0_15px_rgba(0,255,204,0.4)]'
                  : 'border-transparent bg-transparent text-neutral-400 hover:border-[#00ffcc] hover:bg-cyan-950/30 hover:text-[#00ffcc]'
              }`}
            >
              <Icon
                size={16}
                aria-hidden="true"
                className={isActive ? 'text-[#00ffcc]' : 'text-neutral-500 group-hover:text-[#00ffcc]'}
              />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
