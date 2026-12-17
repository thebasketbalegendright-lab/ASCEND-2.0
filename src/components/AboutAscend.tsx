import React from 'react';
import { Shield, Zap, Award, Target, Activity, Network, Users } from 'lucide-react';

export const AboutAscend = () => {
  return (
    <div className="w-full space-y-6 p-6 text-white font-mono bg-slate-950/80 rounded-xl border border-[#00ffcc]/20 backdrop-blur-md">
      
      {/* Header Section */}
      <div className="border-b border-[#00ffcc]/20 pb-4">
        <span className="text-xs text-[#00ffcc] tracking-widest uppercase">// SYSTEM ARCHITECTURE & LORE</span>
        <h2 className="text-2xl font-black text-white tracking-wide mt-1">
          ABOUT THE ASCEND NETWORK
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          The sports operating system bridging real-world athletic performance with an interactive digital ecosystem.
        </p>
      </div>

      {/* Core Directive / Mission Banner */}
      <div className="border border-[#00ffcc]/30 bg-slate-900/60 p-5 rounded-lg shadow-[0_0_15px_rgba(0,255,204,0.08)] relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Network className="w-24 h-24 text-[#00ffcc]" />
        </div>
        <span className="text-xs text-slate-400 uppercase tracking-widest">// CORE DIRECTIVE</span>
        <h3 className="text-xl font-black text-[#00ffcc] mt-2 tracking-wide uppercase">
          "Where players grow, earn, and achieve."
        </h3>
        <p className="text-xs text-slate-300 mt-3 leading-relaxed max-w-2xl">
          The Ascend Network is a performance-driven sports platform designed to record, elevate, and reward dedication on the court. Whether locking down opponents on the perimeter, spacing the floor, or backing local talent as a scout, every run feeds directly into a transparent, athlete-first network.
        </p>
      </div>

      {/* Core Network Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Real World Node Sync */}
        <div className="border border-[#00ffcc]/20 bg-slate-900/40 p-4 rounded-lg flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 text-[#00ffcc] mb-2">
              <Activity className="w-5 h-5" />
              <h4 className="text-sm font-bold uppercase tracking-wide">REAL-WORLD TELEMETRY</h4>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed mt-2">
              On-court impact from connected node runs (like Centura Parc and Pine Trails) is recorded and integrated directly into your digital profile. Real defense and game wins translate into verified archetype progression.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800 text-[10px] text-slate-400 flex justify-between items-center">
            <span>GRID TELEMETRY:</span>
            <strong className="text-[#00ffcc]">LIVE & CONNECTED</strong>
          </div>
        </div>

        {/* Community & Scout Backing */}
        <div className="border border-[#00ffcc]/20 bg-slate-900/40 p-4 rounded-lg flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 text-[#00ffcc] mb-2">
              <Users className="w-5 h-5" />
              <h4 className="text-sm font-bold uppercase tracking-wide">COMMUNITY & SCOUT BACKING</h4>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed mt-2">
              Connect athletes, local fans, and talent scouts within an interactive loop. Fans back players with hype and AP, driving community engagement and elevating local hoop recognition.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800 text-[10px] text-slate-400 flex justify-between items-center">
            <span>NETWORK STATUS:</span>
            <strong className="text-white">ACTIVE SYNC</strong>
          </div>
        </div>

      </div>

      {/* Dual Currency Ecosystem Breakdown */}
      <div className="border border-[#00ffcc]/30 bg-slate-900/40 p-5 rounded-lg space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Zap className="w-5 h-5 text-[#00ffcc]" />
            <h4 className="text-md font-bold text-white tracking-wide">THE DUAL-CURRENCY ECOSYSTEM</h4>
          </div>
          <span className="text-[10px] bg-[#00ffcc]/10 border border-[#00ffcc]/40 text-[#00ffcc] px-2 py-0.5 rounded font-bold uppercase">
            VERIFIED LEDGER
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          
          {/* Merit Points */}
          <div className="bg-slate-950/60 border border-slate-800 p-4 rounded">
            <div className="flex items-center space-x-2 mb-2">
              <Award className="w-4 h-4 text-[#00ffcc]" />
              <span className="text-xs font-bold text-white uppercase">Merit Points (Lifetime)</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              A permanent, non-devaluing metric of your total career achievement, game wins, defensive discipline, and sportsmanship across node runs.
            </p>
          </div>

          {/* Ascend Points */}
          <div className="bg-slate-950/60 border border-slate-800 p-4 rounded">
            <div className="flex items-center space-x-2 mb-2">
              <Zap className="w-4 h-4 text-[#00ffcc]" />
              <span className="text-xs font-bold text-white uppercase">Ascend Points (AP)</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Dynamic spendable network momentum generated through game activity, fan hype, and community backing. Used to unlock perks and showcase access.
            </p>
          </div>

        </div>
      </div>

      {/* Footer Tagline */}
      <div className="text-center pt-2">
        <p className="text-xs text-[#00ffcc] font-bold tracking-widest uppercase">
          "Where players grow, earn, and achieve."
        </p>
      </div>

    </div>
  );
};

export default AboutAscend;