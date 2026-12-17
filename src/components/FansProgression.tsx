import React, { useState } from 'react';
import { Users, Zap, Award, Heart, Flame, Sparkles, LockKeyhole } from 'lucide-react';

// --- FAN TIER DEFINITIONS ---
const fanTiers = {
  NODE_SUPPORTER: {
    id: 'NODE_SUPPORTER',
    label: 'NODE SUPPORTER',
    tierLevel: 'TIER 1',
    icon: Users,
    perks: [
      'Basic Hype Reactions in Node Streams',
      'Community Chat Access',
      'Profile Supporter Badge'
    ],
    description: 'Active community supporters who follow local node runs, tune into court streams, and cheer on neighborhood talent.',
    apMultiplier: '1.0x AP Earn Rate'
  },
  TALENT_BACKER: {
    id: 'TALENT_BACKER',
    label: 'TALENT BACKER',
    tierLevel: 'TIER 2',
    icon: Flame,
    perks: [
      'Custom Emote Reactions & Hype Drops',
      'Direct Athlete AP Boosting',
      'Exclusive UBA Game Live Feeds'
    ],
    description: 'Dedicated backers who invest AP and hype into specific athlete progression, accelerating their merit recognition across local courts.',
    apMultiplier: '1.5x AP Earn Rate'
  },
  SCOUT_VIP: {
    id: 'SCOUT_VIP',
    label: 'NETWORK SCOUT VIP',
    tierLevel: 'TIER 3',
    icon: Sparkles,
    perks: [
      'Advanced Player Telemetry & Stat Access',
      'Early UBA Event Pass Drops',
      'Verified Scout Badge'
    ],
    description: 'High-level network contributors who track player archetypes, analyze court telemetry, and highlight rising stars across nodes.',
    apMultiplier: '2.0x AP Earn Rate'
  }
};

type FanTierKey = keyof typeof fanTiers;
const FAN_TIER_STORAGE_KEY = 'uba_fan_progression_tier';

export const FanProgression = () => {
  const [selectedTierKey, setSelectedTierKey] = useState<FanTierKey>(() => {
    const storedTier = localStorage.getItem(FAN_TIER_STORAGE_KEY) as FanTierKey | null;
    return storedTier && storedTier in fanTiers ? storedTier : 'TALENT_BACKER';
  });
  const tier = fanTiers[selectedTierKey];
  const TierIcon = tier.icon;

  const selectTier = (tierKey: FanTierKey) => {
    setSelectedTierKey(tierKey);
    localStorage.setItem(FAN_TIER_STORAGE_KEY, tierKey);
  };

  return (
    <div className="w-full space-y-6 p-6 text-white font-mono bg-slate-950/80 rounded-xl border border-[#00ffcc]/20 backdrop-blur-md">
      
      {/* Header Section */}
      <div className="border-b border-[#00ffcc]/20 pb-4">
        <span className="text-xs text-[#00ffcc] tracking-widest uppercase">// COMMUNITY ENGINE</span>
        <h2 className="text-2xl font-black text-white tracking-wide mt-1">
          FAN PROGRESSION
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          How fans, backers, and scouts support local hoopers and fuel network momentum.
        </p>
      </div>

      {/* Fan Tier Selector */}
      <div className="border border-[#00ffcc]/10 bg-slate-900/40 p-3 rounded-lg">
        <span className="text-xs text-slate-500 uppercase block mb-3">// SELECT FAN ENGAGEMENT TIER</span>
        <div className="flex flex-wrap gap-2">
          {Object.values(fanTiers).map((t) => (
            <button
              key={t.id}
              onClick={() => selectTier(t.id as FanTierKey)}
              aria-pressed={selectedTierKey === t.id}
              className={`text-[11px] font-bold px-4 py-1.5 rounded border transition-all duration-200 ${
                selectedTierKey === t.id
                  ? 'bg-[#00ffcc]/20 border-[#00ffcc] text-[#00ffcc] shadow-[0_0_10px_rgba(0,255,204,0.2)]'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-[#00ffcc]/50 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Tier & Support Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Tier Details Card */}
        <div className="border border-[#00ffcc]/30 bg-slate-900/60 p-4 rounded-lg shadow-[0_0_12px_rgba(0,255,204,0.08)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 uppercase tracking-widest">// FAN RANK: {tier.tierLevel}</span>
              <TierIcon className="w-5 h-5 text-[#00ffcc]" />
            </div>
            <h3 className="text-lg font-bold text-[#00ffcc] mt-2 tracking-wide">{tier.label}</h3>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              {tier.description}
            </p>
            
            <div className="mt-4 bg-slate-950/40 border border-[#00ffcc]/10 p-3 rounded space-y-1.5">
              <span className="text-[10px] text-[#00ffcc] uppercase font-bold">// UNLOCKED PERKS</span>
              {tier.perks.map((perk, i) => (
                <p key={i} className="text-[11px] text-slate-300 flex items-center space-x-2">
                  <span className="text-[#00ffcc]">›</span>
                  <span>{perk}</span>
                </p>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-400">
            <span>BOOST RATE: <strong className="text-white">{tier.apMultiplier}</strong></span>
            <span>STATUS: <strong className="text-[#00ffcc]">ACTIVE NODE MEMBER</strong></span>
          </div>
        </div>

        {/* Hype Impact Card */}
        <div className="border border-[#00ffcc]/30 bg-slate-900/60 p-4 rounded-lg shadow-[0_0_12px_rgba(0,255,204,0.08)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 uppercase tracking-widest">// ATHLETE SUPPORT IMPACT</span>
              <Heart className="w-5 h-5 text-[#00ffcc]" />
            </div>
            <div className="flex items-baseline space-x-2 mt-2">
              <span className="text-3xl font-black text-white">2,850</span>
              <span className="text-xs text-[#00ffcc] font-bold">HYPE PTS GIVEN</span>
            </div>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              Every emote drop, live reaction, and athlete boost increases the player's visibility on the network leaderboards and feeds into their AP ecosystem rewards.
            </p>

            <div className="mt-4 bg-slate-950/40 border border-[#00ffcc]/10 p-3 rounded flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 uppercase block">// TOP BACKED ATHLETE</span>
                <span className="text-xs font-bold text-white mt-0.5 block">2-WAY PERIMETER LOCK</span>
              </div>
              <span className="text-xs font-bold text-[#00ffcc] bg-[#00ffcc]/10 px-2 py-1 rounded border border-[#00ffcc]/30">
                +450 HYPE
              </span>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-400">
            <span>BACKED PLAYERS: <strong className="text-white">12 ATHLETES</strong></span>
            <span>NODE COURT: <strong className="text-white">CENTURA PARC</strong></span>
          </div>
        </div>

      </div>

      {/* Fan Engagement Metrics */}
      <section className="border border-[#00ffcc]/30 bg-slate-900/40 p-5 rounded-lg space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-black uppercase tracking-widest text-white">ENGAGEMENT LEVEL</h3>
          <span className="text-[9px] font-bold uppercase tracking-widest text-[#00ffcc]">NODE TELEMETRY</span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { label: 'HYPE GENERATION RATE', value: 84 },
            { label: 'BACKING POWER', value: 72 },
            { label: 'NODE INFLUENCE', value: 91 },
          ].map(({ label, value }) => (
            <div key={label} className="rounded-lg border border-[#00ffcc]/20 bg-slate-950/60 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[9px] font-bold uppercase text-slate-400">{label}</span>
                <span className="text-sm font-black text-[#00ffcc]">{value}%</span>
              </div>
              <div
                role="progressbar"
                aria-label={label}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={value}
                className="mt-3 h-2 overflow-hidden rounded-full border border-[#00ffcc]/50 bg-slate-900"
              >
                <div className="h-full rounded-full bg-[#00ffcc] shadow-[0_0_10px_#00ffcc]" style={{ width: `${value}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AP Balance & Earnings */}
      <section className="grid gap-4 rounded-lg border border-[#00ffcc]/50 bg-[#00ffcc]/[0.06] p-5 shadow-[0_0_20px_rgba(0,255,204,0.12)] sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#00ffcc]">SPENDABLE AP BALANCE</span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-4xl font-black text-white">2,460</span>
            <span className="text-xs font-bold text-[#00ffcc]">ASCEND POINTS</span>
          </div>
          <p className="mt-1 text-[9px] uppercase text-slate-400">Available for supporter boosts and rewards</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:min-w-64">
          <div className="rounded border border-[#00ffcc]/20 bg-slate-950/60 p-3">
            <span className="block text-[9px] uppercase text-slate-400">PER GAME</span>
            <span className="mt-1 block text-sm font-black text-[#00ffcc]">+25 AP</span>
          </div>
          <div className="rounded border border-[#00ffcc]/20 bg-slate-950/60 p-3">
            <span className="block text-[9px] uppercase text-slate-400">PER NODE VISIT</span>
            <span className="mt-1 block text-sm font-black text-[#00ffcc]">+10 AP</span>
          </div>
        </div>
      </section>

      {/* How Fans Support Players Breakdown */}
      <div className="border border-[#00ffcc]/30 bg-slate-900/40 p-5 rounded-lg space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Zap className="w-5 h-5 text-[#00ffcc]" />
            <h4 className="text-md font-bold text-white tracking-wide">HOW FANS ELEVATE ATHLETES</h4>
          </div>
          <span className="text-[10px] bg-[#00ffcc]/10 border border-[#00ffcc]/40 text-[#00ffcc] px-2 py-0.5 rounded font-bold uppercase">
            ECOSYSTEM SYNERGY
          </span>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed">
          Fans are the fuel of **The Ascend Network**. By engaging in node feeds, sending custom court hype reactions, and participating in live court lobbies, supporters directly assist hoopers in gaining exposure and climbing the <strong className="text-[#00ffcc]">UBA</strong> league ladder.
        </p>

        {/* 3 Steps for Fans */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          
          <div className="bg-slate-950/60 border border-slate-800 p-3 rounded">
            <span className="text-[10px] text-slate-400 uppercase block">// 1. DISCOVER & WATCH</span>
            <span className="text-xs font-bold text-white mt-1 block">Tune Into Node Streams</span>
            <p className="text-[11px] text-slate-400 mt-1">
              Watch local court streams at nodes like Centura Parc and track real-time athlete stats.
            </p>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 p-3 rounded">
            <span className="text-[10px] text-slate-400 uppercase block">// 2. SEND LIVE HYPE</span>
            <span className="text-xs font-bold text-white mt-1 block">Drop Reactions & AP</span>
            <p className="text-[11px] text-slate-400 mt-1">
              React to high-impact defensive stops, deep 3s, and clutch plays with live chat hype.
            </p>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 p-3 rounded">
            <span className="text-[10px] text-slate-400 uppercase block">// 3. EARN RECOGNITION</span>
            <span className="text-xs font-bold text-white mt-1 block">Level Up Fan Status</span>
            <p className="text-[11px] text-slate-400 mt-1">
              Gain early scout badges, unlock custom emotes, and get recognized as an OG talent backer.
            </p>
          </div>

        </div>
      </div>

      {/* Fan & Scout Badges */}
      <section className="space-y-3">
        <div className="flex items-center justify-between border-b border-[#00ffcc]/20 pb-2">
          <h3 className="text-sm font-black uppercase tracking-widest text-white">Fan &amp; Scout Badges</h3>
          <span className="text-[9px] font-bold uppercase text-[#00ffcc]">SUPPORTER DOSSIER</span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: 'Day One Backer', icon: Heart, unlocked: true, detail: 'Joined the Ascend network' },
            { title: 'Court Scout VIP', icon: Sparkles, unlocked: true, detail: 'Scout access verified' },
            { title: 'Hype Catalyst', icon: Flame, unlocked: false, detail: 'Send 100 hype reactions' },
            { title: 'Node Legend', icon: Award, unlocked: false, detail: 'Support 10 local nodes' },
          ].map(({ title, icon: BadgeIcon, unlocked, detail }) => (
            <div key={title} className={`flex min-h-24 items-center gap-3 rounded-lg border p-3 ${unlocked ? 'border-[#00ffcc]/40 bg-[#00ffcc]/[0.06]' : 'border-slate-800 bg-slate-950/50 opacity-75'}`}>
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded border ${unlocked ? 'border-[#00ffcc]/40 bg-[#00ffcc]/10 text-[#00ffcc]' : 'border-slate-700 text-slate-500'}`}>
                {unlocked ? <BadgeIcon className="h-5 w-5" /> : <LockKeyhole className="h-4 w-4" />}
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-black uppercase text-white">{title}</p>
                <p className="mt-1 text-[9px] text-slate-400">{unlocked ? 'UNLOCKED' : detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission Footer Quote */}
      <div className="text-center pt-2">
        <p className="text-xs text-[#00ffcc] font-bold tracking-widest uppercase">
          "WHERE PLAYERS GROW, EARN, AND ACHIEVE."
        </p>
      </div>

    </div>
  );
};

export default FanProgression;