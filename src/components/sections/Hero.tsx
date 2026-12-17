import React from 'react';
import { ArrowRight, Target, UserPlus } from 'lucide-react';
import { TabType } from '../../App';
import { useNavigate } from 'react-router-dom';

interface HeroProps {
  setActiveTab: (tab: TabType) => void;
}

export function Hero({ setActiveTab }: HeroProps) {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex flex-col bg-[#0a0a0f] overflow-hidden">
      {/* Neon Court Background */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-40" 
        style={{ backgroundImage: "url('/hero-bg.jpg')" }} 
      />
      {/* Dark Gradient Overlay for Readability */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#0a0a0f]/60 via-[#0a0a0f]/80 to-[#0a0a0f]" />

      <div className="relative z-10 flex-1 flex flex-col px-5 pt-20 pb-8 max-w-md mx-auto w-full">
        {/* START REGISTRATION BUTTON */}
        <button
          onClick={() => setActiveTab('register')}
          className="w-full py-3.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black font-black text-sm tracking-[0.15em] uppercase transition-all shadow-[0_0_16px_rgba(6,182,212,0.3)] active:scale-95 mb-8 flex items-center justify-center gap-2"
        >
          <ArrowRight className="w-4 h-4" />
          Start Registration
        </button>

        {/* Elite Athlete Mission Briefing label */}
        <div className="text-center mb-3">
          <span className="text-[10px] font-black tracking-[0.25em] uppercase text-zinc-500">
            Elite Athlete Mission Briefing
          </span>
        </div>

        {/* Main Headline */}
        <div className="text-center mb-6">
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-[1.1]">
            <span className="text-white block">Excel Your</span>
            <span className="text-white block">Game.</span>
            <span className="block text-cyan-400 mt-1">Elevate Your</span>
            <span className="block text-cyan-400">Future.</span>
          </h1>
        </div>

        {/* MISSION OVERVIEW CARD */}
        <div className="rounded-xl bg-[#111118]/80 backdrop-blur-md border border-cyan-500/15 p-5 mb-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-5 h-5 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center">
              <Target className="w-3 h-3 text-cyan-400" />
            </div>
            <span className="text-[10px] font-black tracking-[0.2em] uppercase text-cyan-400">
              Mission Overview
            </span>
          </div>
          <p className="text-zinc-400 text-sm leading-relaxed text-center">
            Where sports development and personal growth converge. The Ascend Network is where local talent develop and grow through merit-based tech, empowering players to excel on and off the court.
          </p>
        </div>

        {/* SIGN IN TO ASCEND */}
        <button
          onClick={() => navigate('/auth')}
          className="w-full py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-black text-sm tracking-[0.15em] uppercase transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)] active:scale-95 mb-4 flex items-center justify-center gap-3"
        >
          <UserPlus className="w-5 h-5" />
          Sign In to Ascend
          <ArrowRight className="w-5 h-5" />
        </button>

        {/* Footer text */}
        <p className="text-center text-[10px] text-zinc-600 tracking-wider">
          UBA Ascend Progression Platform · Phase 1 Beta
        </p>
      </div>

      {/* Scanline Effect */}
      <div 
        className="absolute inset-0 pointer-events-none z-20 opacity-[0.03]" 
        style={{ background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(6, 182, 212, 0.1) 2px, rgba(6, 182, 212, 0.1) 4px)' }} 
      />
    </section>
  );
}