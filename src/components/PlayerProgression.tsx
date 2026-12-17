import React, { useState } from 'react';
import { Shield, Zap, Award, Target, Activity, Flame, ChevronRight, LockKeyhole } from 'lucide-react';

const archetypes = {
  PERIMETER_LOCK: {
    id: 'PERIMETER_LOCK',
    label: '2-WAY PERIMETER LOCK',
    role: 'GUARD / WING',
    icon: Shield,
    vibe: 'The ultimate floor general stopper. Guarding 1 through 4, cutting off driving lanes, and locking down the primary option.',
    telemetry: {
      "DEFENSIVE DISCIPLINE": 92,
      "LATERAL SPEED": 88,
      "STEAL RATING": 85,
      "CONTEST EFFECTIVENESS": 90,
    },
    meritPerk: 'Bonus merit points earned for lockdown defensive sequences, deflections, and holding opponents to low efficiency.'
  },
  SLASHING_PLAYMAKER: {
    id: 'SLASHING_PLAYMAKER',
    label: 'SLASHING PLAYMAKER',
    role: 'POINT GUARD',
    icon: Activity,
    vibe: 'Pacing the floor, breaking down defenses off the bounce, and dropping dimes to create easy buckets.',
    telemetry: {
      "BALL HANDLING": 95,
      "PASSING IQ": 91,
      "ACCELERATION": 93,
      "FINISHING AT RIM": 87,
    },
    meritPerk: 'Bonus merit points earned for high assist-to-turnover ratios and creating high-efficiency paint touches.'
  },
  THREE_LEVEL_SCORER: {
    id: 'THREE_LEVEL_SCORER',
    label: '3-LEVEL SCORER',
    role: 'WING / FORWARD',
    icon: Target,
    vibe: 'A constant offensive threat. Pulling up from deep, creating in the mid-range, and finishing through contact.',
    telemetry: {
      "3-POINT ACCURACY": 94,
      "MID-RANGE EFFICIENCY": 90,
      "SHOT CREATION": 89,
      "OFF-BALL MOVEMENT": 92,
    },
    meritPerk: 'Bonus merit points earned for clean shooting splits and clutch scoring performances.'
  },
  STRETCH_BIG: {
    id: 'STRETCH_BIG',
    label: 'STRETCH FIVE',
    role: 'CENTER / FORWARD',
    icon: Zap,
    vibe: 'Spacing the floor while anchoring the glass. Keeping defenses honest from deep and protecting the paint.',
    telemetry: {
      "PICK & POP SPACING": 91,
      "REBOUNDING": 86,
      "BLOCK TIMING": 84,
      "FLOOR AWARENESS": 89,
    },
    meritPerk: 'Bonus merit points earned for pick-and-pop efficiency, box-outs, and defensive glass control.'
  },
  RIM_PROTECTOR: {
    id: 'RIM_PROTECTOR',
    label: 'RIM PROTECTOR / GLASS CLEANER',
    role: 'CENTER',
    icon: Award,
    vibe: 'The anchor of the defense. Denying everything at the rim and dominating both backboards.',
    telemetry: {
      "INTERIOR DEFENSE": 96,
      "REBOUNDING DOMINANCE": 93,
      "SHOT BLOCKING": 95,
      "POST SCORING": 82,
    },
    meritPerk: 'Bonus merit points earned for interior blocks, contested rebounds, and shutting down paint scoring.'
  }
};

type ArchetypeKey = keyof typeof archetypes;
const ARCHETYPE_STORAGE_KEY = 'uba_player_progression_archetype';

export const PlayerProgression = () => {
  const [selectedArchetypeKey, setSelectedArchetypeKey] = useState<ArchetypeKey>(() => {
    const storedArchetype = localStorage.getItem(ARCHETYPE_STORAGE_KEY) as ArchetypeKey | null;
    return storedArchetype && storedArchetype in archetypes ? storedArchetype : 'PERIMETER_LOCK';
  });
  const archetype = archetypes[selectedArchetypeKey];
  const ArchetypeIcon = archetype.icon;
  const selectArchetype = (archetypeKey: ArchetypeKey) => {
    setSelectedArchetypeKey(archetypeKey);
    localStorage.setItem(ARCHETYPE_STORAGE_KEY, archetypeKey);
  };
  const badges = [
    { title: 'Lockdown Anchor', icon: Shield, unlocked: true, detail: 'Defensive impact verified' },
    { title: 'Clutch Stopper', icon: Target, unlocked: true, detail: 'Key stops in close games' },
    { title: 'Node Veteran', icon: Award, unlocked: false, detail: 'Complete 25 node runs' },
    { title: 'Floor General', icon: Activity, unlocked: false, detail: 'Create 100 assists' },
  ];

  return (
    <div className="w-full space-y-6 p-6 text-white font-mono bg-slate-950/80 rounded-xl border border-[#00ffcc]/20 backdrop-blur-md">
      
      {/* Header Section */}
      <div className="border-b border-[#00ffcc]/20 pb-4">
        <span className="text-xs text-[#00ffcc] tracking-widest uppercase">// ATHLETE ROADMAP</span>
        <h2 className="text-2xl font-black text-white tracking-wide mt-1">
          PLAYER PROGRESSION
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Choose your style on the court. How your hard work translates into permanent status and network rewards.
        </p>
      </div>

      {/* Archetype Selector Tabs */}
      <div className="bg-slate-900/50 p-2 rounded-lg border border-[#00ffcc]/10">
        <span className="text-[10px] text-slate-400 uppercase tracking-widest block mb-2 px-1">// CHOOSE YOUR PLAYSTYLE</span>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {Object.values(archetypes).map((arch) => (
            <button
              key={arch.id}
              onClick={() => selectArchetype(arch.id as ArchetypeKey)}
              aria-pressed={selectedArchetypeKey === arch.id}
              className={`text-[11px] font-bold px-3 py-2 rounded border transition-all duration-200 text-center flex flex-col items-center justify-center space-y-1 ${
                selectedArchetypeKey === arch.id
                  ? 'bg-[#00ffcc]/20 border-[#00ffcc] text-[#00ffcc] shadow-[0_0_12px_rgba(0,255,204,0.2)]'
                  : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:border-[#00ffcc]/50 hover:text-white'
              }`}
            >
              <span>{arch.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Active Archetype & Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Main Archetype Card (Takes 2 cols) */}
        <div className="md:col-span-2 border border-[#00ffcc]/30 bg-slate-900/60 p-5 rounded-lg shadow-[0_0_15px_rgba(0,255,204,0.08)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#00ffcc] uppercase tracking-widest font-bold">ROLE: {archetype.role}</span>
              <ArchetypeIcon className="w-6 h-6 text-[#00ffcc]" />
            </div>
            
            <h3 className="text-xl font-black text-white mt-1 tracking-wide">{archetype.label}</h3>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed italic">
              "{archetype.vibe}"
            </p>

            <div className="mt-4 pt-4 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {Object.entries(archetype.telemetry).map(([statName, statValue]) => (
                <div key={statName} className="bg-slate-950/60 p-2.5 rounded border border-slate-800/80">
                  <div className="flex items-start justify-between gap-1">
                    <span className="text-[9px] text-slate-400 uppercase">{statName}</span>
                    <span className="text-sm font-black text-[#00ffcc]">{statValue}</span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label={statName}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={statValue}
                    className="mt-2 h-1.5 overflow-hidden rounded-full border border-[#00ffcc]/50 bg-slate-900"
                  >
                    <div className="h-full rounded-full bg-[#00ffcc] shadow-[0_0_10px_#00ffcc]" style={{ width: `${statValue}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
            <span>MERIT FOCUS: <strong className="text-white">{archetype.meritPerk}</strong></span>
          </div>
        </div>

        {/* Player Standing Card */}
        <div className="border border-[#00ffcc]/30 bg-slate-900/60 p-5 rounded-lg shadow-[0_0_15px_rgba(0,255,204,0.08)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 uppercase tracking-widest">// ACCUMULATED MERIT POINTS</span>
              <Award className="w-5 h-5 text-[#00ffcc]" />
            </div>
            
            <div className="mt-3">
              <span className="text-3xl font-black text-white">1,450</span>
              <span className="text-xs text-[#00ffcc] font-bold ml-1.5">MERIT POINTS</span>
            </div>

            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              Permanent record of your game wins, defensive stops, and consistency across local park runs. Never resets.
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 space-y-1 text-[11px] text-slate-400">
            <div className="flex justify-between">
              <span>TIER:</span>
              <strong className="text-[#00ffcc]">ELITE NODE HOOPER</strong>
            </div>
            <div className="flex justify-between">
              <span>STANDING:</span>
              <strong className="text-white">TOP 5% LOCAL</strong>
            </div>
          </div>
        </div>

      </div>

      {/* AP Balance Widget */}
      <div className="flex flex-col gap-4 rounded-lg border border-[#00ffcc]/50 bg-[#00ffcc]/[0.06] p-5 shadow-[0_0_20px_rgba(0,255,204,0.12)] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#00ffcc]">SPENDABLE AP BALANCE</span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-4xl font-black text-white">3,280</span>
            <span className="text-xs font-bold text-[#00ffcc]">ASCEND POINTS</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:min-w-64">
          <div className="rounded border border-[#00ffcc]/20 bg-slate-950/60 p-3">
            <span className="block text-[9px] uppercase text-slate-400">PER GAME</span>
            <span className="mt-1 block text-sm font-black text-[#00ffcc]">+25 AP</span>
          </div>
          <div className="rounded border border-[#00ffcc]/20 bg-slate-950/60 p-3">
            <span className="block text-[9px] uppercase text-slate-400">PER NODE RUN</span>
            <span className="mt-1 block text-sm font-black text-[#00ffcc]">+10 AP</span>
          </div>
        </div>
      </div>

      {/* AP (Ascend Points) Section */}
      <div className="border border-[#00ffcc]/30 bg-slate-900/40 p-5 rounded-lg space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Zap className="w-5 h-5 text-[#00ffcc]" />
            <h4 className="text-md font-bold text-white tracking-wide">HOW AP (ASCEND POINTS) WORK</h4>
          </div>
          <span className="text-[10px] bg-[#00ffcc]/10 border border-[#00ffcc]/40 text-[#00ffcc] px-2 py-0.5 rounded font-bold uppercase">
            ACTIVE CURRENCY
          </span>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed">
          While <strong className="text-[#00ffcc]">Merit Points</strong> show your lifetime grind, <strong className="text-[#00ffcc]">AP</strong> is your active momentum currency used for seasonal perks, community backing, and unlocking exclusive showcase runs.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          <div className="bg-slate-950/60 border border-slate-800 p-3 rounded">
            <span className="text-[10px] text-[#00ffcc] uppercase font-bold block mb-1">1. Put In Work</span>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              Show up at local nodes like Centura Parc, put in solid minutes, and stack wins.
            </p>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 p-3 rounded">
            <span className="text-[10px] text-[#00ffcc] uppercase font-bold block mb-1">2. Earn Community Hype</span>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              Get backed by fans and scouts watching the feeds who drop live reactions to your plays.
            </p>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 p-3 rounded">
            <span className="text-[10px] text-[#00ffcc] uppercase font-bold block mb-1">3. Level Up Status</span>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              Use your AP to unlock special badges, boost profile visibility, and enter elite showcase lobbies.
            </p>
          </div>
        </div>
      </div>

      {/* Earned & Unlockable Badges */}
      <section className="space-y-3">
        <div className="flex items-center justify-between border-b border-[#00ffcc]/20 pb-2">
          <h3 className="text-sm font-black uppercase tracking-widest text-white">Earned &amp; Unlockable Badges</h3>
          <span className="text-[9px] font-bold uppercase text-[#00ffcc]">PLAYER DOSSIER</span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {badges.map(({ title, icon: BadgeIcon, unlocked, detail }) => (
            <div key={title} className={`flex min-h-24 items-center gap-3 rounded-lg border p-3 ${unlocked ? 'border-[#00ffcc]/40 bg-[#00ffcc]/[0.06]' : 'border-slate-800 bg-slate-950/50 opacity-75'}`}>
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded border ${unlocked ? 'border-[#00ffcc]/40 bg-[#00ffcc]/10 text-[#00ffcc]' : 'border-slate-700 text-slate-500'}`}>
                {unlocked ? <BadgeIcon className="h-5 w-5" /> : <LockKeyhole className="h-4 w-4" />}
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-black uppercase text-white">{title}</p>
                <p className="mt-1 text-[9px] text-slate-400">{unlocked ? 'EARNED' : detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default PlayerProgression;