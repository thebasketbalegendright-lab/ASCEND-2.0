import React, { useState } from 'react';
import { 
  Trophy, 
  Target, 
  Flame, 
  CheckCircle2, 
  Sparkles, 
  Zap, 
  Crown, 
  ChevronRight,
  Gift
} from 'lucide-react';

interface Objective {
  id: string;
  title: string;
  description: string;
  category: 'daily' | 'weekly' | 'milestone';
  progress: number;
  maxProgress: number;
  xpReward: number;
  completed: boolean;
  iconType: 'hype' | 'watch' | 'voice' | 'community';
}

export const FanProfileObjectives: React.FC = () => {
  // Fan Level & XP State
  const [fanLevel, setFanLevel] = useState(4);
  const [currentXP, setCurrentXP] = useState(1350);
  const [nextLevelXP] = useState(2000);

  // Objectives Data
  const [objectives, setObjectives] = useState<Objective[]>([
    {
      id: 'obj-1',
      title: 'Send 50 Hypes in Live Broadcasts',
      description: 'Support local court hoopers during live runs.',
      category: 'daily',
      progress: 35,
      maxProgress: 50,
      xpReward: 100,
      completed: false,
      iconType: 'hype',
    },
    {
      id: 'obj-2',
      title: 'Join a Squad Voice Room for 15 Mins',
      description: 'Hang out in LiveKit audio watch parties with other fans.',
      category: 'daily',
      progress: 15,
      maxProgress: 15,
      xpReward: 150,
      completed: true,
      iconType: 'voice',
    },
    {
      id: 'obj-3',
      title: 'Watch 3 Different Centura Court Runs',
      description: 'Catch live action across multiple broadcasts this week.',
      category: 'weekly',
      progress: 2,
      maxProgress: 3,
      xpReward: 300,
      completed: false,
      iconType: 'watch',
    },
    {
      id: 'obj-4',
      title: 'Community Contributor',
      description: 'Post 5 comments or posts in the Fan Community Feed.',
      category: 'weekly',
      progress: 4,
      maxProgress: 5,
      xpReward: 250,
      completed: false,
      iconType: 'community',
    },
  ]);

  // Claim Completed Objective Reward
  const handleClaimReward = (id: string, rewardXP: number) => {
    setCurrentXP((prev) => prev + rewardXP);
    setObjectives((prev) =>
      prev.map((obj) => (obj.id === id ? { ...obj, completed: true } : obj))
    );
  };

  const xpPercentage = Math.min((currentXP / nextLevelXP) * 100, 100);

  return (
    <div className="w-full bg-[#050B14] border border-cyan-500/30 rounded-2xl p-4 md:p-6 shadow-2xl font-mono text-white space-y-6">
      
      {/* FAN PROGRESS & LEVEL HEADER */}
      <div className="bg-[#02060D] border border-cyan-500/20 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 border border-cyan-400 flex items-center justify-center font-black text-cyan-400 text-xl shadow-lg shadow-cyan-500/10">
              LVL {fanLevel}
            </div>
            <Crown className="w-5 h-5 text-amber-400 absolute -top-2 -right-2 transform rotate-12 animate-pulse" />
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-sm uppercase tracking-wider text-white">
                Fan Merit Rank
              </h3>
              <span className="text-[10px] bg-amber-500/20 text-amber-400 border border-amber-500/40 px-2 py-0.5 rounded-full font-bold">
                VIP Supporter
              </span>
            </div>
            <p className="text-xs text-neutral-400">
              {currentXP.toLocaleString()} / {nextLevelXP.toLocaleString()} XP to Level {fanLevel + 1}
            </p>
          </div>
        </div>

        {/* PROGRESS BAR */}
        <div className="w-full md:w-64 space-y-1.5">
          <div className="flex justify-between text-[10px] text-neutral-400 font-bold uppercase">
            <span>Level Progress</span>
            <span className="text-cyan-400">{Math.round(xpPercentage)}%</span>
          </div>
          <div className="w-full h-3 bg-neutral-900 border border-neutral-800 rounded-full overflow-hidden p-0.5">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-amber-400 rounded-full transition-all duration-500"
              style={{ width: `${xpPercentage}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* OBJECTIVES HEADER */}
      <div className="flex items-center justify-between pb-2 border-b border-neutral-800">
        <div className="flex items-center gap-2">
          <Target className="w-5 h-5 text-cyan-400" />
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">
            Fan Objectives & Quests
          </h2>
        </div>
        <span className="text-xs text-neutral-400">
          Earn XP to unlock profile badges & perks
        </span>
      </div>

      {/* OBJECTIVES LIST */}
      <div className="space-y-3">
        {objectives.map((obj) => {
          const isReadyToClaim = obj.progress >= obj.maxProgress && !obj.completed;

          return (
            <div
              key={obj.id}
              className={`p-4 rounded-xl border transition flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                obj.completed
                  ? 'bg-neutral-950/40 border-neutral-800/60 opacity-60'
                  : isReadyToClaim
                  ? 'bg-amber-500/10 border-amber-500/50 shadow-lg shadow-amber-500/10'
                  : 'bg-[#02060D] border-cyan-500/20 hover:border-cyan-500/40'
              }`}
            >
              {/* ICON & DETAILS */}
              <div className="flex items-start gap-3">
                <div
                  className={`p-2.5 rounded-xl border mt-0.5 ${
                    obj.completed
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                      : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400'
                  }`}
                >
                  {obj.iconType === 'hype' && <Flame className="w-5 h-5 text-amber-400 fill-amber-400" />}
                  {obj.iconType === 'watch' && <Zap className="w-5 h-5 text-cyan-400" />}
                  {obj.iconType === 'voice' && <Sparkles className="w-5 h-5 text-purple-400" />}
                  {obj.iconType === 'community' && <Trophy className="w-5 h-5 text-emerald-400" />}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">{obj.title}</span>
                    <span className="text-[9px] uppercase px-2 py-0.5 rounded bg-neutral-800 text-neutral-400 border border-neutral-700">
                      {obj.category}
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-400 leading-tight">
                    {obj.description}
                  </p>

                  {/* PROGRESS BAR IN OBJECTIVE CARD */}
                  <div className="flex items-center gap-2 pt-1">
                    <div className="w-32 h-1.5 bg-neutral-900 rounded-full overflow-hidden border border-neutral-800">
                      <div
                        className={`h-full transition-all duration-300 ${
                          obj.completed ? 'bg-emerald-400' : 'bg-cyan-400'
                        }`}
                        style={{
                          width: `${Math.min(
                            (obj.progress / obj.maxProgress) * 100,
                            100
                          )}%`,
                        }}
                      ></div>
                    </div>
                    <span className="text-[10px] text-neutral-400 font-bold">
                      {obj.progress}/{obj.maxProgress}
                    </span>
                  </div>
                </div>
              </div>

              {/* REWARD & ACTION BUTTON */}
              <div className="flex items-center justify-between md:justify-end gap-3 pt-2 md:pt-0 border-t md:border-t-0 border-neutral-800">
                <div className="text-right">
                  <span className="text-[10px] text-neutral-500 uppercase block">Reward</span>
                  <span className="text-xs font-bold text-amber-400 flex items-center gap-1">
                    <Gift className="w-3.5 h-3.5" /> +{obj.xpReward} XP
                  </span>
                </div>

                {obj.completed ? (
                  <span className="flex items-center gap-1 text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-xl">
                    <CheckCircle2 className="w-4 h-4" /> Claimed
                  </span>
                ) : isReadyToClaim ? (
                  <button
                    onClick={() => handleClaimReward(obj.id, obj.xpReward)}
                    className="flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-black px-4 py-2 rounded-xl text-xs font-black uppercase transition shadow-lg shadow-amber-400/20 active:scale-95"
                  >
                    <span>Claim XP</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <span className="text-[11px] font-bold text-neutral-500 bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-xl">
                    In Progress
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};