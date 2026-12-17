// /src/components/onboarding/OnboardingStep2.jsx
import React, { useState } from 'react';
import { Dumbbell, ArrowRight, CheckCircle2 } from 'lucide-react';

const ARCHETYPES = [
  { id: 'lockdown', name: 'Lockdown Defender' },
  { id: 'high_flying', name: 'High-Flying Athlete' },
  { id: 'sharpshooter', name: 'Sharp-Shooter' },
  { id: 'enforcer', name: 'Grid-Iron Enforcer' },
  { id: 'playmaker', name: 'Playmaker' }
];

const DRILLS_BY_ARCHETYPE = {
  lockdown: [
    { id: 'd1', name: 'Drill 1: Closeout Reflexes (EXP)', difficulty: 'High', status: 'Ready' },
    { id: 'd2', name: 'Drill 2: Lateral Shadowing (EXP)', difficulty: 'Medium', status: 'Ready' },
    { id: 'd3', name: 'Drill 3: Paint Protection (EXP)', difficulty: 'High', status: 'Ready' }
  ],
  high_flying: [
    { id: 'd4', name: 'Drill 1: Vertical Leap Training (EXP)', difficulty: 'High', status: 'Ready' },
    { id: 'd5', name: 'Drill 2: Fast-Break Acceleration (EXP)', difficulty: 'Medium', status: 'Ready' },
    { id: 'd6', name: 'Drill 3: Rim Attack Agility (EXP)', difficulty: 'High', status: 'Ready' }
  ],
  sharpshooter: [
    { id: 'd7', name: 'Drill 1: Spot-Up Consistency (EXP)', difficulty: 'High', status: 'Ready' },
    { id: 'd8', name: 'Drill 2: Off-Screen Release (EXP)', difficulty: 'Medium', status: 'Ready' },
    { id: 'd9', name: 'Drill 3: Deep Range Mechanics (EXP)', difficulty: 'High', status: 'Ready' }
  ],
  enforcer: [
    { id: 'd10', name: 'Drill 1: Impact Control (EXP)', difficulty: 'High', status: 'Ready' },
    { id: 'd11', name: 'Drill 2: Contact Balance (EXP)', difficulty: 'Medium', status: 'Ready' },
    { id: 'd12', name: 'Drill 3: Box-Out Dominance (EXP)', difficulty: 'High', status: 'Ready' }
  ],
  playmaker: [
    { id: 'd13', name: 'Drill 1: Court Vision Reading (EXP)', difficulty: 'High', status: 'Ready' },
    { id: 'd14', name: 'Drill 2: Combo Dribble Execution (EXP)', difficulty: 'Medium', status: 'Ready' },
    { id: 'd15', name: 'Drill 3: Pick & Roll Timing (EXP)', difficulty: 'High', status: 'Ready' }
  ]
};

export default function OnboardingStep2({ onComplete }) {
  // Step 1: Biometrics & Archetype Setup state
  const [gender, setGender] = useState('Male');
  const [heightFeet, setHeightFeet] = useState(5);
  const [heightInches, setHeightInches] = useState(7);
  const [weightLbs, setWeightLbs] = useState(160);
  const [selectedArchetype, setSelectedArchetype] = useState('high_flying');

  // Direct EXP Tab state
  const [activeTab, setActiveTab] = useState('EXP');
  const [isDirectedToExpTab, setIsDirectedToExpTab] = useState(false);

  const currentDrills = DRILLS_BY_ARCHETYPE[selectedArchetype] || [];
  const selectedArchetypeObj = ARCHETYPES.find(a => a.id === selectedArchetype);

  // Direct user straight to EXP tab view after picking biometrics & archetype
  const handleProceedToExpTab = () => {
    setIsDirectedToExpTab(true);
    setActiveTab('EXP');
  };

  const handleFinalize = () => {
    onComplete({
      gender,
      height: `${heightFeet}'${heightInches}"`,
      weight: `${weightLbs} lbs`,
      archetype: selectedArchetypeObj.name,
      initialExpDrills: currentDrills
    });
  };

  return (
    <div className="p-6 bg-[#080d14] font-mono text-slate-100 rounded-xl border border-[#142334] max-w-5xl mx-auto shadow-2xl">
      
      {/* HEADER */}
      <div className="mb-6 pb-4 border-b border-[#142334]">
        <p className="text-xs font-bold text-cyan-400 tracking-widest uppercase">
          SIGNUP STEP 2 — PLAYER PROFILE & ARCHETYPE
        </p>
        <h1 className="text-2xl font-black text-white tracking-wider">
          {isDirectedToExpTab ? 'EXP TAB — ARCHETYPE DRILLS ASSIGNED' : 'SELECT BIOMETRICS & ARCHETYPE'}
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          {isDirectedToExpTab 
            ? 'Review your initial locked EXP training drills calibrated specifically to your archetype.'
            : 'Enter gender, height, weight, and archetype to auto-lock your EXP tab drills.'}
        </p>
      </div>

      {!isDirectedToExpTab ? (
        /* STAGE A: GENDER -> HEIGHT -> WEIGHT -> ARCHETYPE */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          
          {/* BIOMETRICS FORM */}
          <div className="bg-[#0c1622] p-5 rounded-xl border border-[#1b2f46] space-y-4">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">1. BIOMETRIC DETAILS</h3>
            
            {/* Gender */}
            <div>
              <label className="text-xs font-bold text-slate-400 block mb-1">GENDER</label>
              <div className="grid grid-cols-2 gap-2">
                {['Male', 'Female'].map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGender(g)}
                    className={`py-2 text-xs font-bold rounded border transition-all ${
                      gender === g 
                        ? 'bg-cyan-500 text-black border-cyan-400' 
                        : 'bg-[#070c14] border-[#142334] text-slate-400 hover:text-white'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            {/* Height */}
            <div>
              <label className="text-xs font-bold text-slate-400 block mb-1">HEIGHT</label>
              <div className="flex gap-2">
                <select 
                  value={heightFeet} 
                  onChange={(e) => setHeightFeet(e.target.value)}
                  className="w-full bg-[#070c14] border border-[#142334] p-2 rounded text-xs text-white"
                >
                  {[4, 5, 6, 7].map(ft => <option key={ft} value={ft}>{ft} ft</option>)}
                </select>
                <select 
                  value={heightInches} 
                  onChange={(e) => setHeightInches(e.target.value)}
                  className="w-full bg-[#070c14] border border-[#142334] p-2 rounded text-xs text-white"
                >
                  {[...Array(12).keys()].map(inVal => <option key={inVal} value={inVal}>{inVal} in</option>)}
                </select>
              </div>
            </div>

            {/* Weight */}
            <div>
              <label className="text-xs font-bold text-slate-400 block mb-1">WEIGHT (LBS)</label>
              <input 
                type="number" 
                value={weightLbs}
                onChange={(e) => setWeightLbs(e.target.value)}
                className="w-full bg-[#070c14] border border-[#142334] p-2 rounded text-xs text-white focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          {/* ARCHETYPE SELECTION */}
          <div className="bg-[#0c1622] p-5 rounded-xl border border-[#1b2f46] flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">2. CHOOSE PLAYSTYLE ARCHETYPE</h3>
              <div className="space-y-2">
                {ARCHETYPES.map((arch) => (
                  <button
                    key={arch.id}
                    type="button"
                    onClick={() => setSelectedArchetype(arch.id)}
                    className={`w-full p-2.5 rounded border text-left text-xs font-bold flex justify-between items-center transition-all ${
                      selectedArchetype === arch.id
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                        : 'bg-[#070c14] border-[#142334] text-slate-400 hover:border-slate-600'
                    }`}
                  >
                    <span>{arch.name}</span>
                    {selectedArchetype === arch.id && <CheckCircle2 className="w-4 h-4 text-cyan-400" />}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleProceedToExpTab}
              className="mt-4 w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-extrabold text-xs uppercase tracking-wider rounded-lg transition-all flex items-center justify-center gap-2"
            >
              <span>Load EXP Tab Drills</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      ) : (
        /* STAGE B: DIRECTED STRAIGHT TO EXP TAB WITH ARCHETYPE DRILLS */
        <div className="bg-[#0c1622] p-6 rounded-xl border border-[#1b2f46] mb-6">
          
          {/* EXP TAB NAVIGATION HEADER */}
          <div className="flex items-center justify-between pb-4 border-b border-[#142334] mb-4">
            <div className="flex gap-2">
              {['SKILLS', 'EXP', 'PHYSICAL'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 text-xs font-bold rounded transition-all ${
                    activeTab === tab
                      ? 'bg-cyan-500 text-black shadow-md'
                      : 'bg-[#070c14] text-slate-400 border border-[#142334]'
                  }`}
                >
                  {tab} TAB
                </button>
              ))}
            </div>
            
            <span className="text-xs font-bold text-amber-400 border border-amber-400/30 px-3 py-1 rounded bg-amber-400/10">
              ARCHETYPE: {selectedArchetypeObj.name.toUpperCase()}
            </span>
          </div>

          {/* EXP DRILLS DISPLAY */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {currentDrills.map((drill) => (
              <div key={drill.id} className="p-4 bg-[#070c14] border border-[#142334] rounded-lg">
                <div className="p-2 bg-cyan-500/10 rounded border border-cyan-500/30 text-cyan-400 w-fit mb-3">
                  <Dumbbell className="w-5 h-5" />
                </div>
                <h4 className="text-xs font-bold text-white mb-2">{drill.name}</h4>
                <div className="text-[10px] text-slate-400 space-y-1">
                  <p>Difficulty: <span className="text-amber-400 font-bold">{drill.difficulty}</span></p>
                  <p>Status: <span className="text-emerald-400 font-bold">{drill.status}</span></p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-[#142334]">
            <button
              onClick={() => setIsDirectedToExpTab(false)}
              className="text-xs text-slate-400 underline hover:text-white"
            >
              ← Edit Biometrics & Archetype
            </button>

            <button
              onClick={handleFinalize}
              className="px-8 py-3 bg-amber-400 hover:bg-amber-300 text-black font-black text-xs uppercase tracking-wider rounded-lg transition-all shadow-lg shadow-amber-400/20"
            >
              Confirm & Launch Portal
            </button>
          </div>

        </div>
      )}

    </div>
  );
}