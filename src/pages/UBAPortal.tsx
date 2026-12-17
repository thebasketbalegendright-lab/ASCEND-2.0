import { useState, useEffect } from 'react';

export default function UBAPortal() {
  const [activeTab, setActiveTab] = useState('accomplishments');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showDownloadBanner, setShowDownloadBanner] = useState(true);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowDownloadBanner(true);
    };
    const installedHandler = () => {
      setDeferredPrompt(null);
      setShowDownloadBanner(false);
    };
    window.addEventListener('beforeinstallprompt', handler);
    window.addEventListener('appinstalled', installedHandler);
    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
      window.removeEventListener('appinstalled', installedHandler);
    };
  }, []);

  const handleDownloadClick = async () => {
    if (!deferredPrompt) {
      alert("To install: Tap the browser share menu (iOS Safari) or options menu (Chrome) and select 'Add to Home Screen'.");
      return;
    }
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    setShowDownloadBanner(false);
  };

  const playerData = {
    name: "NICK",
    role: "TWO-WAY ASCENDER",
    id: "#WRIGHTNICK913",
    position: "SG / SF",
    height: "6'4\"",
    weight: "185 LBS",
    node: "CENTURA DOME",
    ascensionScore: 87.6,
    rank: "ELITE",
    progress: 78,
    stats: [
      { label: 'PPG', val: '20.4' },
      { label: 'APG', val: '5.6' },
      { label: 'RPG', val: '6.2' },
      { label: 'FG%', val: '52.1%' },
      { label: '3PT%', val: '41.7%' },
      { label: 'STL', val: '1.8' },
      { label: 'BLK', val: '0.7' },
      { label: 'TO', val: '2.1' },
      { label: '+/-', val: '+6.3', isGreen: true }
    ]
  };

  const navigationTabs = [
    { id: 'ascendilab', label: 'ASCENDILAB', icon: '\ud83c\udfe0' },
    { id: 'accomplishments', label: 'ACCOMPLISHMENTS', icon: '\ud83d\udc64' },
    { id: 'progression', label: 'PROGRESSION', icon: '\ud83d\udce6' },
    { id: 'training', label: 'NODE TRAINING', icon: '\ud83c\udfaf' },
    { id: 'map', label: 'NODE MAP', icon: '\ud83d\uddfa\ufe0f' },
    { id: 'ascendipalace', label: 'ASCENDIPALACE', icon: '\ud83c\udff0' },
    { id: 'settings', label: 'SETTINGS', icon: '\u2699\ufe0f' }
  ];

  return (
    <div className="w-full min-h-screen bg-zinc-950 font-sans text-white relative overflow-x-hidden">

      {/* PWA Download Banner */}
      {showDownloadBanner && (
        <div className="fixed top-0 inset-x-0 z-[60] bg-zinc-950/95 border-b border-cyan-500/40 px-4 py-3 shadow-[0_4px_20px_rgba(6,182,212,0.15)] backdrop-blur-md">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-lg animate-pulse shrink-0">\ud83d\udcf2</span>
              <div className="min-w-0">
                <h4 className="text-xs font-black tracking-wider text-white uppercase font-sans truncate">UBA ECOSYSTEM</h4>
                <p className="text-[10px] text-cyan-400 font-mono tracking-tight truncate">Bypass App Stores. Install Instantly.</p>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={handleDownloadClick}
                className="bg-cyan-500 hover:bg-cyan-400 text-black text-[10px] font-black tracking-widest uppercase px-3.5 py-2 rounded-md transition-all shadow-[0_0_12px_rgba(6,182,212,0.3)] active:scale-95"
              >
                [ DOWNLOAD UBA APP ]
              </button>
              <button
                onClick={() => setShowDownloadBanner(false)}
                className="text-zinc-500 hover:text-white font-mono text-sm p-1 transition-colors"
                aria-label="Close banner"
              >
                \u2715
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SIDEBAR */}
      <div className={`fixed inset-y-0 left-0 z-40 w-72 bg-zinc-950 border-r border-zinc-900/80 p-5 transform transition-transform duration-300 ease-in-out flex flex-col justify-between ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
        <div className="space-y-8">
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-2">
              <span className="text-xl font-black tracking-tighter text-cyan-400 italic">UBA</span>
              <span className="text-xs font-mono text-zinc-600 tracking-widest">// V1</span>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="md:hidden text-zinc-500 font-mono text-[10px] uppercase tracking-wider">
              [ close ]
            </button>
          </div>

          <div className="flex items-center gap-3 p-3 bg-zinc-900/20 rounded-xl border border-zinc-900">
            <div className="w-8 h-8 rounded-full border border-cyan-500/30 bg-zinc-950 flex items-center justify-center text-xs">
              \u26a1
            </div>
            <div>
              <h3 className="font-black text-xs text-white uppercase tracking-wide">Nick</h3>
              <p className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">Two-Way Ascender</p>
            </div>
          </div>

          <nav className="space-y-1">
            {navigationTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => { setActiveTab(tab.id); setIsSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3.5 px-4 py-2.5 rounded-lg font-bold text-[11px] tracking-wider uppercase text-left transition-all ${
                    isActive
                      ? 'bg-cyan-950/30 border border-cyan-500/30 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.05)]'
                      : 'text-zinc-500 hover:text-white border border-transparent'
                  }`}
                >
                  <span className="text-xs shrink-0 opacity-70">{tab.icon}</span>
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
        <div className="text-[8px] font-mono text-zinc-700 tracking-widest uppercase">
          UBA PROG ENGINE V1 // BETA
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div onClick={() => setIsSidebarOpen(false)} className="fixed inset-0 bg-black/70 backdrop-blur-sm z-30 md:hidden" />
      )}

      {/* MAIN HUB */}
      <div className="md:pl-72 min-h-screen flex flex-col">

        <header className={`w-full border-b border-zinc-900 bg-zinc-950/80 px-4 py-4 sticky top-0 backdrop-blur-md z-20 flex items-center justify-between transition-all ${showDownloadBanner ? 'mt-[53px]' : 'mt-0'}`}>
          <div className="flex items-center gap-3">
            <button onClick={() => setIsSidebarOpen(true)} className="md:hidden text-base p-2 bg-zinc-900 rounded-md border border-zinc-800">
              \u2630
            </button>
            <h1 className="text-[10px] font-mono font-black tracking-[0.2em] text-cyan-400 uppercase">
              {navigationTabs.find(t => t.id === activeTab)?.label}
            </h1>
          </div>
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        </header>

        <main className="flex-1 max-w-md w-full mx-auto px-4 py-6 space-y-6">

          {activeTab === 'accomplishments' && (
            <>
              {/* BRAND EMBLEM SHIELD CONTAINER */}
              <div className="relative border border-zinc-900 bg-gradient-to-b from-zinc-900/30 to-zinc-950 rounded-2xl p-6 flex flex-col items-center justify-center overflow-hidden shadow-2xl">
                <div className="relative w-40 h-40 flex items-center justify-center select-none z-10">
                  <div className="absolute inset-0 rounded-full border-2 border-t-cyan-400 border-r-cyan-500 border-b-zinc-800 border-l-zinc-900 animate-[spin_12s_linear_infinite]" />
                  <div className="absolute inset-1.5 rounded-full bg-zinc-950 border border-zinc-900 flex flex-col items-center justify-center">
                    <h3 className="text-3xl font-black tracking-tighter text-white italic bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent">
                      UBA
                    </h3>
                    <span className="text-[6px] font-mono font-black tracking-[0.3em] text-cyan-400 uppercase mt-0.5">
                      Ecosystem
                    </span>
                  </div>
                </div>

                <div className="w-full text-center mt-5 space-y-1">
                  <span className="text-[8px] font-mono text-zinc-600 tracking-widest font-bold block uppercase">
                    OFFICIAL PLAYER PORTAL
                  </span>
                  <div className="flex items-center justify-center gap-1.5">
                    <h2 className="text-xl font-black tracking-tight italic text-white uppercase">{playerData.name}</h2>
                    <span className="text-cyan-400 text-xs">\u2713</span>
                  </div>
                  <p className="text-[9px] font-mono text-cyan-400 uppercase tracking-wider font-bold">
                    ID: {playerData.id}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 w-full pt-4 mt-4 border-t border-zinc-900 text-center text-[9px] font-medium text-zinc-500">
                  <div>POSITION: <span className="text-white font-black block text-xs mt-0.5">{playerData.position}</span></div>
                  <div>HEIGHT: <span className="text-white font-black block text-xs mt-0.5">{playerData.height}</span></div>
                  <div>WEIGHT: <span className="text-white font-black block text-xs mt-0.5">{playerData.weight}</span></div>
                  <div className="col-span-3 text-center text-[10px] pt-2 text-cyan-400 font-bold uppercase tracking-widest font-mono">
                    \ud83d\udccd NODE: {playerData.node}
                  </div>
                </div>
              </div>

              {/* Assessment Metrics */}
              <div className="grid grid-cols-2 gap-3">
                <div className="border border-zinc-900 bg-zinc-950 p-4 rounded-xl flex flex-col items-center justify-center text-center">
                  <span className="text-zinc-600 font-mono text-[8px] font-bold tracking-widest block uppercase">RANK</span>
                  <span className="text-sm font-black italic tracking-wider text-white mt-1 uppercase">{playerData.rank}</span>
                </div>
                <div className="border border-cyan-500/10 bg-zinc-950 p-4 rounded-xl text-center">
                  <span className="text-[8px] font-mono font-bold text-zinc-600 block uppercase tracking-wider">MERIT SCORE</span>
                  <span className="text-2xl font-black font-mono text-cyan-400 tracking-tighter block mt-0.5">{playerData.ascensionScore}</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-2 border border-zinc-900 bg-zinc-900/10 p-4 rounded-xl">
                <div className="flex justify-between items-center text-[8px] font-bold font-mono tracking-widest text-zinc-600">
                  <span className="text-cyan-400">STATUS</span>
                  <span>{playerData.progress}% ACTIVE</span>
                </div>
                <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.6)]" style={{ width: `${playerData.progress}%` }} />
                </div>
              </div>

              {/* Fixed Horizontal Stats Engine */}
              <div className="border border-zinc-900 bg-zinc-950 p-4 rounded-xl">
                <div className="overflow-x-auto pb-1">
                  <div className="flex items-center gap-5 min-w-max px-1">
                    {playerData.stats.map((stat, idx) => (
                      <div key={idx} className="flex flex-col items-center text-center pr-4 last:pr-0 border-r border-zinc-900 last:border-0">
                        <span className="text-[8px] font-mono text-zinc-600 font-bold tracking-widest uppercase">{stat.label}</span>
                        <span className={`text-sm font-black font-mono mt-0.5 tracking-tight ${(stat as any).isGreen ? 'text-emerald-400' : 'text-white'}`}>{stat.val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* TAB FALLBACKS */}
          {activeTab !== 'accomplishments' && (
            <div className="border border-zinc-900 bg-zinc-900/10 rounded-xl p-8 text-center space-y-2">
              <div className="text-lg opacity-40">\ud83d\udd12</div>
              <h3 className="text-[10px] font-black uppercase tracking-widest text-zinc-500 font-mono">
                {navigationTabs.find(t => t.id === activeTab)?.label} // CORE SECURE
              </h3>
            </div>
          )}

        </main>
        <footer className="w-full h-16 bg-transparent shrink-0" aria-hidden="true" />
      </div>
    </div>
  );
}
