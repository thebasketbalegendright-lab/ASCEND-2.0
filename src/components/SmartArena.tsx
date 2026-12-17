import React, { useState } from 'react';
import { MapPin, Activity, Flame, Users, Radio, Shield, ChevronRight, Zap } from 'lucide-react';

const arenaNodes = [
  {
    id: 'centura-parc',
    name: 'Centura Parc Node',
    location: 'Coconut Creek, FL',
    status: 'ACTIVE RUN IN PROGRESS',
    playersCount: 12,
    intensity: 'HIGH INTENSITY',
    courtType: 'Outdoor Full Court',
    leader: 'Lockdown_Nick',
    activeArchetypes: ['2-Way Perimeter Lock', 'Slashing Playmaker', 'Stretch Five'],
  },
  {
    id: 'pine-trails',
    name: 'Pine Trails Node',
    location: 'Parkland, FL',
    status: 'inactive',
    playersCount: 0,
    intensity: 'MODERATE',
    courtType: 'Covered Main Court',
    leader: 'Apex_Scorer',
    activeArchetypes: ['3-Level Scorer', 'Rim Protector'],
  },
];

export const SmartArena = () => {
  const [internalTab, setInternalTab] = useState<'NODES' | 'LIVE_FEED' | 'ANALYTICS'>('NODES');
  const [selectedNode, setSelectedNode] = useState(arenaNodes[0]);

  return (
    <div className="w-full space-y-6 p-6 text-white font-mono bg-slate-950/80 rounded-xl border border-[#00ffcc]/20 backdrop-blur-md">
      
      {/* Outer Header Section */}
      <div className="border-b border-[#00ffcc]/20 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs text-[#00ffcc] tracking-widest uppercase">// PHYSICAL NODE NETWORK</span>
          <h2 className="text-2xl font-black text-white tracking-wide mt-1 flex items-center space-x-2">
            <span>SMART ARENA GRID</span>
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00ffcc] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00ffcc]"></span>
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Real-world court synchronization, live run telemetry, and node activity feeds.
          </p>
        </div>

        {/* Internal Navigation Tabs */}
        <div className="flex bg-slate-900/80 p-1 rounded border border-slate-800 space-x-1 self-start sm:self-auto">
          <button
            onClick={() => setInternalTab('NODES')}
            className={`px-3 py-1.5 rounded text-[11px] font-bold transition-all ${
              internalTab === 'NODES'
                ? 'bg-[#00ffcc]/20 border border-[#00ffcc] text-[#00ffcc] shadow-[0_0_10px_rgba(0,255,204,0.15)]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            ACTIVE NODES
          </button>
          <button
            onClick={() => setInternalTab('LIVE_FEED')}
            className={`px-3 py-1.5 rounded text-[11px] font-bold transition-all ${
              internalTab === 'LIVE_FEED'
                ? 'bg-[#00ffcc]/20 border border-[#00ffcc] text-[#00ffcc] shadow-[0_0_10px_rgba(0,255,204,0.15)]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            LIVE FEED
          </button>
          <button
            onClick={() => setInternalTab('ANALYTICS')}
            className={`px-3 py-1.5 rounded text-[11px] font-bold transition-all ${
              internalTab === 'ANALYTICS'
                ? 'bg-[#00ffcc]/20 border border-[#00ffcc] text-[#00ffcc] shadow-[0_0_10px_rgba(0,255,204,0.15)]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            GRID METRICS
          </button>
        </div>
      </div>

      {/* Internal Tab 1: ACTIVE NODES */}
      {internalTab === 'NODES' && (
        <div className="space-y-5">
          {/* Node Selection List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {arenaNodes.map((node) => (
              <div
                key={node.id}
                onClick={() => setSelectedNode(node)}
                className={`cursor-pointer p-4 rounded-lg border transition-all ${
                  selectedNode.id === node.id
                    ? 'bg-slate-900/80 border-[#00ffcc] shadow-[0_0_15px_rgba(0,255,204,0.1)]'
                    : 'bg-slate-900/40 border-slate-800 hover:border-[#00ffcc]/40'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-[#00ffcc]" />
                    <h3 className="text-sm font-bold text-white">{node.name}</h3>
                  </div>
                  <span className="text-[10px] bg-[#00ffcc]/10 text-[#00ffcc] px-2 py-0.5 rounded border border-[#00ffcc]/30 font-bold">
                    {node.status}
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] text-slate-300">
                  <div>
                    <span className="text-slate-500 block text-[9px] uppercase">LOCATION</span>
                    {node.location}
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[9px] uppercase">ON COURT</span>
                    <strong className="text-white">{node.playersCount} Athletes</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Active Selected Node Focus Card */}
          <div className="border border-[#00ffcc]/30 bg-slate-900/60 p-5 rounded-lg space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] text-[#00ffcc] uppercase tracking-widest">// NODE TELEMETRY FOCUS</span>
                <h3 className="text-lg font-black text-white">{selectedNode.name}</h3>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 block">NODE ANCHOR</span>
                <span className="text-xs font-bold text-[#00ffcc]">{selectedNode.leader}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-slate-950/60 p-3 rounded border border-slate-800">
                <span className="text-[9px] text-slate-400 uppercase block">Court Setup</span>
                <span className="text-xs font-bold text-white mt-1 block">{selectedNode.courtType}</span>
              </div>
              <div className="bg-slate-950/60 p-3 rounded border border-slate-800">
                <span className="text-[9px] text-slate-400 uppercase block">Run Intensity</span>
                <span className="text-xs font-bold text-[#00ffcc] mt-1 block">{selectedNode.intensity}</span>
              </div>
              <div className="bg-slate-950/60 p-3 rounded border border-slate-800">
                <span className="text-[9px] text-slate-400 uppercase block">Active Merit Boost</span>
                <span className="text-xs font-bold text-[#00ffcc] mt-1 block">1.5x Multiplier</span>
              </div>
            </div>

            <div className="pt-2">
              <span className="text-[10px] text-slate-400 uppercase tracking-widest block mb-2">// ACTIVE ATHLETE ARCHETYPES ON COURT</span>
              <div className="flex flex-wrap gap-2">
                {selectedNode.activeArchetypes.map((arch, index) => (
                  <span key={index} className="text-[10px] bg-slate-950 text-slate-300 border border-slate-800 px-2.5 py-1 rounded">
                    {arch}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Internal Tab 2: LIVE FEED */}
      {internalTab === 'LIVE_FEED' && (
        <div className="space-y-4">
          <div className="border border-[#00ffcc]/20 bg-slate-900/40 p-4 rounded-lg space-y-3">
            <span className="text-[10px] text-[#00ffcc] uppercase tracking-widest block">// REAL-TIME COURT LOG</span>
            
            <div className="space-y-2 text-xs">
              <div className="bg-slate-950/80 p-3 rounded border border-slate-800 flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <Flame className="w-4 h-4 text-[#00ffcc]" />
                  <span><strong className="text-[#00ffcc]">Lockdown_Nick</strong> logged 3 consecutive defensive stops at <strong>Centura Parc</strong>.</span>
                </div>
                <span className="text-[10px] text-slate-500">2m ago</span>
              </div>

              <div className="bg-slate-950/80 p-3 rounded border border-slate-800 flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <Zap className="w-4 h-4 text-[#00ffcc]" />
                  <span><strong className="text-white">Apex_Scorer</strong> earned +50 AP from Scout VIP hype reaction.</span>
                </div>
                <span className="text-[10px] text-slate-500">5m ago</span>
              </div>

              <div className="bg-slate-950/80 p-3 rounded border border-slate-800 flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <Shield className="w-4 h-4 text-[#00ffcc]" />
                  <span>5v5 High-Plex run initiated at <strong>Pine Trails Node</strong>.</span>
                </div>
                <span className="text-[10px] text-slate-500">12m ago</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Internal Tab 3: GRID METRICS */}
      {internalTab === 'ANALYTICS' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-slate-900/60 p-4 rounded-lg border border-[#00ffcc]/20 text-center">
            <span className="text-[10px] text-slate-400 uppercase block">Total Connected Nodes</span>
            <span className="text-2xl font-black text-[#00ffcc] mt-1 block">2 ACTIVE</span>
            <span className="text-[10px] text-slate-500 mt-1 block">Centura Parc & Pine Trails</span>
          </div>

          <div className="bg-slate-900/60 p-4 rounded-lg border border-[#00ffcc]/20 text-center">
            <span className="text-[10px] text-slate-400 uppercase block">Weekly Local Runs</span>
            <span className="text-2xl font-black text-white mt-1 block">48 GAMES</span>
            <span className="text-[10px] text-[#00ffcc] mt-1 block">+18% vs Last Week</span>
          </div>

          <div className="bg-slate-900/60 p-4 rounded-lg border border-[#00ffcc]/20 text-center">
            <span className="text-[10px] text-slate-400 uppercase block">Total AP Generated</span>
            <span className="text-2xl font-black text-[#00ffcc] mt-1 block">142,500 AP</span>
            <span className="text-[10px] text-slate-500 mt-1 block">Across Network Hoopers</span>
          </div>
        </div>
      )}

      {/* Footer Tagline */}
      <div className="text-center pt-2">
        <p className="text-xs text-[#00ffcc] font-bold tracking-widest uppercase">
          "Where players grow, earn, and achieve."
        </p>
      </div>

    </div>
  );
};

export default SmartArena;