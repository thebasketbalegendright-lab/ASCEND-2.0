import React, { useState } from 'react';
export default function PlayerCentralEngine() {
  const [activeTab, setActiveTab] = useState('HOME');

  return (
    <div className="w-full min-h-screen bg-[#030712] text-white font-mono p-4 md:p-6 relative overflow-hidden selection:bg-cyan-400 selection:text-black">
      
      {/* BACKGROUND CITY GRID EFFECT */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-950/20 via-slate-950/90 to-black pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#082f49_1px,transparent_1px),linear-gradient(to_bottom,#082f49_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-4 relative z-10">
        
        {/* TOP SYSTEM BAR & HEADER */}
        <div className="bg-slate-950/80 border border-cyan-500/30 rounded-2xl p-4 flex flex-col md:flex-row justify-between items-center gap-4 shadow-[0_0_20px_rgba(34,211,238,0.1)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-950 border border-cyan-400 flex items-center justify-center font-black text-cyan-400 text-lg">
              A
            </div>
            <div>
              <span className="text-[9px] text-cyan-400 font-bold block tracking-widest">
                UBA PLAYER CENTRAL [ACCESS NODE: @NEW_USER]
              </span>
              <h1 className="text-xl font-black text-white tracking-wide">
                Welcome, <span className="text-cyan-400">@Player!</span> 🏀
              </h1>
              <p className="text-[10px] text-gray-400">Your Ascension begins here. Let's get to work.</p>
            </div>
          </div>

          {/* XP BAR */}
          <div className="w-full md:w-64 space-y-1">
            <div className="flex justify-between text-[9px] font-bold text-cyan-400">
              <span>XP LEVEL 0</span>
              <span>0 / 1000 XP</span>
            </div>
            <div className="w-full h-2 bg-slate-900 border border-cyan-500/30 rounded-full overflow-hidden">
              <div className="bg-cyan-400 h-full w-0 transition-all duration-500" />
            </div>
          </div>
        </div>

        {/* NAVIGATION SYSTEM TABS */}
        <nav className="grid grid-cols-5 gap-2 text-xs font-black">
          {[
            { id: 'HOME', label: '🏠 HOME' },
            { id: 'LOBBY', label: '🎮 LOBBY' },
            { id: 'EXPLORE', label: '🔎 EXPLORE' },
            { id: 'SUPPORT', label: '🏆 SUPPORT' },
            { id: 'PROFILE', label: '👤 PROFILE' }
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2.5 rounded-xl border transition cursor-pointer flex items-center justify-center ${
                  isActive
                    ? 'bg-cyan-400 text-black border-cyan-300 font-black shadow-[0_0_15px_rgba(34,211,238,0.4)]'
                    : 'bg-slate-950/80 hover:bg-slate-900 text-gray-400 hover:text-white border-slate-800'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* MAIN DASHBOARD GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* COLUMN 1: STATUS & HUB ACTIVATION */}
          <div className="space-y-4">
            
            {/* YOUR STATUS CARD */}
            <div className="bg-slate-950/80 border border-cyan-500/30 rounded-2xl p-4 space-y-3">
              <span className="text-[10px] text-cyan-400 font-bold tracking-widest block uppercase">
                YOUR STATUS
              </span>
              
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-slate-900/80 border border-slate-800 p-2.5 rounded-xl">
                  <span className="text-[9px] text-gray-500 block">HEART RATE</span>
                  <span className="text-lg font-black text-rose-500">0 <span className="text-[10px] text-gray-400">BPM</span></span>
                </div>
                <div className="bg-slate-900/80 border border-slate-800 p-2.5 rounded-xl">
                  <span className="text-[9px] text-gray-500 block">BIOMECHANICAL</span>
                  <span className="text-lg font-black text-cyan-400">0 <span className="text-[10px] text-gray-400">KPH</span></span>
                </div>
              </div>

              {/* MERIT SCORE DISPLAY (ZEROED) */}
              <div className="bg-gradient-to-b from-slate-900 to-slate-950 border border-cyan-500/40 p-4 rounded-xl text-center space-y-1 relative overflow-hidden">
                <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block">
                  MERIT SCORE
                </span>
                <span className="text-4xl font-black text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)] block">
                  0
                </span>
                <span className="text-[9px] bg-slate-900 text-cyan-300 px-2 py-0.5 rounded-full border border-cyan-900 font-bold inline-block">
                  CURRENT RANK: UNRANKED
                </span>
              </div>
            </div>

            {/* LIVE FEEDS */}
            <div className="bg-slate-950/80 border border-cyan-500/30 rounded-2xl p-4 space-y-3">
              <div className="space-y-1">
                <span className="text-[9px] text-cyan-400 font-bold block uppercase">LIVE ACTIVITY FEED</span>
                <p className="text-xs text-gray-500">NO ACTIVE NODE FEEDS AVAILABLE</p>
              </div>

              <button className="w-full py-2 bg-slate-900 hover:bg-slate-800 border border-cyan-500/40 text-cyan-400 font-black rounded-xl text-xs uppercase tracking-wider transition cursor-pointer">
                NODE CHECK-IN
              </button>

              <div className="pt-2 space-y-1">
                <span className="text-[9px] text-cyan-400 font-bold block uppercase">LOCAL PICKUP ACTIVE</span>
                <p className="text-xs text-gray-500">NO ACTIVE RUNS IN RANGE</p>
              </div>

              <button className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-cyan-400 hover:from-cyan-400 hover:to-cyan-300 text-black font-black rounded-xl text-xs uppercase tracking-wider shadow-[0_0_15px_rgba(34,211,238,0.3)] transition cursor-pointer">
                ENTER NODE HUB &gt;
              </button>
            </div>

            {/* NETWORK DATA */}
            <div className="bg-slate-950/80 border border-cyan-500/30 rounded-2xl p-4 space-y-2">
              <span className="text-[10px] text-cyan-400 font-bold tracking-widest block uppercase">NETWORK</span>
              <div className="bg-slate-900/60 border border-slate-800 p-3 rounded-xl text-center text-xs text-gray-500">
                NO TEAMS OR FEATURED NODES DISCOVERED YET
              </div>
            </div>

          </div>

          {/* COLUMN 2: PROGRESS & ZERO STATS TRACKER */}
          <div className="space-y-4">
            
            {/* PROGRESS & AP GRAPH */}
            <div className="bg-slate-950/80 border border-cyan-500/30 rounded-2xl p-4 space-y-3">
              <span className="text-[10px] text-cyan-400 font-bold tracking-widest block uppercase">
                PROGRESS
              </span>

              <div className="bg-slate-900/80 border border-slate-800 p-3 rounded-xl space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400 font-bold">ASCEND POINTS (AP)</span>
                  <span className="text-cyan-400 font-black">0 AP</span>
                </div>
                {/* Flatline graph for zero AP */}
                <div className="h-16 w-full border-b border-slate-800 flex items-end">
                  <div className="w-full h-0.5 bg-cyan-500/40" />
                </div>
              </div>

              {/* ACCOMPLISHMENTS & BADGES */}
              <div className="space-y-2">
                <span className="text-[9px] text-gray-400 font-bold uppercase block">
                  ACCOMPLISHMENTS & ACHIEVEMENT BADGES
                </span>
                <div className="grid grid-cols-5 gap-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center opacity-30 text-xs">
                      🔒
                    </div>
                  ))}
                </div>
              </div>

              {/* STATS TRACKER (ZERO VALUES) */}
              <div className="space-y-2 pt-2">
                <span className="text-[9px] text-cyan-400 font-bold uppercase block">STATS TRACKER</span>
                
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-slate-900/80 border border-slate-800 p-2.5 rounded-xl text-center">
                    <span className="text-[9px] text-gray-500 block">PPG</span>
                    <span className="text-base font-black text-white">0.0</span>
                  </div>
                  <div className="bg-slate-900/80 border border-slate-800 p-2.5 rounded-xl text-center">
                    <span className="text-[9px] text-gray-500 block">RPG</span>
                    <span className="text-base font-black text-white">0.0</span>
                  </div>
                  <div className="bg-slate-900/80 border border-slate-800 p-2.5 rounded-xl text-center">
                    <span className="text-[9px] text-gray-500 block">APG</span>
                    <span className="text-base font-black text-white">0.0</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div className="bg-slate-900/80 border border-slate-800 p-2.5 rounded-xl text-center">
                    <span className="text-[9px] text-gray-500 block">PLAYMAKING</span>
                    <span className="text-base font-black text-cyan-400">0.0</span>
                  </div>
                  <div className="bg-slate-900/80 border border-slate-800 p-2.5 rounded-xl text-center">
                    <span className="text-[9px] text-gray-500 block">DEF RATING</span>
                    <span className="text-base font-black text-cyan-400">0.0</span>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* COLUMN 3: DISCOVERY, CHALLENGES & PROFILE */}
          <div className="space-y-4">
            
            {/* DISCOVER GAMES & EVENTS */}
            <div className="bg-slate-950/80 border border-cyan-500/30 rounded-2xl p-4 space-y-3">
              <span className="text-[10px] text-cyan-400 font-bold tracking-widest block uppercase">
                DISCOVER GAMES
              </span>
              <div className="bg-slate-900/60 border border-slate-800 p-3 rounded-xl text-center text-xs text-gray-500">
                NO ACTIVE GAMES OR EVENTS SCHEDULED
              </div>
            </div>

            {/* ACTIVE ASCEND ACTIVITY */}
            <div className="bg-slate-950/80 border border-cyan-500/30 rounded-2xl p-4 space-y-2">
              <span className="text-[10px] text-cyan-400 font-bold tracking-widest block uppercase">
                ACTIVE ASCEND ACTIVITY
              </span>
              <div className="bg-slate-900/60 border border-slate-800 p-3 rounded-xl text-center text-xs text-gray-500">
                NO ACTIVE CHALLENGES ENTERED
              </div>
            </div>

            {/* PROFILE CARD */}
            <div className="bg-slate-950/80 border border-cyan-500/30 rounded-2xl p-4 space-y-3">
              <span className="text-[10px] text-cyan-400 font-bold tracking-widest block uppercase">
                PROFILE & IDENTITY
              </span>

              <div className="flex items-center gap-3 bg-slate-900/80 border border-slate-800 p-3 rounded-xl">
                <div className="w-12 h-12 rounded-xl bg-slate-950 border border-cyan-400 flex items-center justify-center text-xl font-bold">
                  👤
                </div>
                <div>
                  <h3 className="text-sm font-black text-white">@Player</h3>
                  <span className="text-[9px] text-cyan-400 font-bold block">NEW ASCENDER</span>
                </div>
              </div>

              <div className="space-y-1 text-xs text-gray-400">
                <span className="text-[9px] text-gray-500 block font-bold uppercase">HIGHLIGHT REEL</span>
                <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl text-center text-[10px] text-gray-500">
                  NO HIGHLIGHT CLIPS UPLOADED YET
                </div>
              </div>

              {/* BIO & PHYSICALS */}
              <div className="bg-slate-900/80 border border-slate-800 p-3 rounded-xl space-y-1 text-[10px]">
                <span className="text-gray-500 font-bold block uppercase">BIO & PHYSICALS</span>
                <div className="flex justify-between text-gray-300 font-bold">
                  <span>HEIGHT: --</span>
                  <span>WINGSPAN: --</span>
                </div>
              </div>

              {/* HISTORY & WALLET */}
              <div className="bg-slate-900/80 border border-slate-800 p-3 rounded-xl flex justify-between items-center text-xs">
                <div>
                  <span className="text-[9px] text-gray-500 block font-bold">MERIT CREDITS BALANCE</span>
                  <span className="font-black text-white">0.00 MC</span>
                </div>
                <button className="px-2.5 py-1 bg-slate-800 border border-slate-700 text-cyan-400 rounded-lg text-[9px] font-bold uppercase">
                  MANAGE WALLET
                </button>
              </div>

              <button className="w-full py-2 bg-cyan-950 border border-cyan-500/50 text-cyan-400 font-bold rounded-xl text-xs uppercase">
                PUBLIC ASCEND PROFILE
              </button>
            </div>

          </div>

        </div>

        {/* BOTTOM GLOBAL NETWORK ACCESS PORT */}
        <div className="pt-2">
          <button className="w-full py-4 bg-gradient-to-r from-cyan-500 via-sky-400 to-cyan-500 hover:from-cyan-400 hover:to-cyan-300 text-black font-black text-sm uppercase tracking-widest rounded-2xl shadow-[0_0_25px_rgba(34,211,238,0.4)] transition cursor-pointer">
            ENTER NODE NETWORK HUB &gt;
            <span className="block text-[9px] font-bold uppercase tracking-normal opacity-80">(STREAM, PREDICT, TRADE)</span>
          </button>
        </div>

      </div>
    </div>
  );
}