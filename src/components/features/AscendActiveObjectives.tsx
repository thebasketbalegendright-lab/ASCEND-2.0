import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getProtectedSupabaseClient } from '@/lib/supabase/sessionBridge';

type ActiveObjective = {
  id: string;
  title: string;
  description: string;
  target_count: number;
  ap_reward: number;
  merit_reward: number;
  role_path: string;
  current_progress: number;
  completed: boolean;
};

type ObjectiveRow = Omit<ActiveObjective, 'current_progress' | 'completed'>;
type UserObjectiveRow = Pick<ActiveObjective, 'current_progress' | 'completed'> & {
  objective_id: string;
};

const LOCAL_ACTIVE_OBJECTIVES: ActiveObjective[] = [
  {
    id: 'local-dome-run-performance',
    title: 'Dome Run Performance',
    description: 'Log a qualifying performance in a Dome Run.',
    target_count: 1,
    ap_reward: 10,
    merit_reward: 0,
    role_path: 'player',
    current_progress: 0,
    completed: false,
  },
  {
    id: 'local-training-specialist',
    title: 'Training Specialist',
    description: 'Complete two training modules.',
    target_count: 2,
    ap_reward: 10,
    merit_reward: 0,
    role_path: 'player',
    current_progress: 0,
    completed: false,
  },
  {
    id: 'local-node-supporter',
    title: 'Node Supporter',
    description: 'Check into Centura Dome and log a session.',
    target_count: 1,
    ap_reward: 10,
    merit_reward: 0,
    role_path: 'player',
    current_progress: 0,
    completed: false,
  },
];

function clampProgress(progress: number, target: number) {
  if (target <= 0) return 0;
  return Math.min(100, Math.max(0, Math.round((progress / target) * 100)));
}

export default function AscendActiveObjectives() {
  const { user } = useAuth();
  const [objectives, setObjectives] = useState(LOCAL_ACTIVE_OBJECTIVES);
  const [usingLocalObjectives, setUsingLocalObjectives] = useState(true);

  useEffect(() => {
    let active = true;

    const loadObjectives = async () => {
      if (!user?.id) {
        setObjectives(LOCAL_ACTIVE_OBJECTIVES);
        setUsingLocalObjectives(true);
        return;
      }

      try {
        const supabase = await getProtectedSupabaseClient();
        const { data: profileId, error: profileIdError } = await supabase.rpc('get_current_profile_id');
        if (profileIdError) throw profileIdError;
        if (!profileId) throw new Error('Supabase profile mapping is missing.');

        const [objectiveResult, userObjectiveResult] = await Promise.all([
          supabase
            .from('objectives')
            .select('id,title,description,target_count,ap_reward,merit_reward,role_path'),
          supabase
            .from('user_objectives')
            .select('objective_id,current_progress,completed')
            .eq('user_id', profileId),
        ]);
        if (objectiveResult.error) throw objectiveResult.error;
        if (userObjectiveResult.error) throw userObjectiveResult.error;

        const progressByObjective = new Map(
          ((userObjectiveResult.data || []) as UserObjectiveRow[])
            .map((row) => [row.objective_id, row]),
        );
        const activeObjectives = ((objectiveResult.data || []) as ObjectiveRow[])
          .filter((objective) => objective.role_path === 'all' || objective.role_path === 'player')
          .map((objective) => {
            const progress = progressByObjective.get(objective.id);
            const currentProgress = Number(progress?.current_progress) || 0;
            return {
              ...objective,
              current_progress: currentProgress,
              completed: Boolean(progress?.completed) || currentProgress >= objective.target_count,
            };
          });

        if (!activeObjectives.length) {
          if (active) {
            setObjectives(LOCAL_ACTIVE_OBJECTIVES);
            setUsingLocalObjectives(true);
          }
          return;
        }

        if (active) {
          setObjectives(activeObjectives);
          setUsingLocalObjectives(false);
        }
      } catch (error) {
        console.warn('Live Ascend objectives unavailable; using local objectives:', error);
        if (active) {
          setObjectives(LOCAL_ACTIVE_OBJECTIVES);
          setUsingLocalObjectives(true);
        }
      }
    };

    void loadObjectives();
    return () => {
      active = false;
    };
  }, [user?.id]);

  return (
    <section className="space-y-3 rounded-2xl border border-cyan-500/20 bg-[#080d17] p-4 text-white sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-cyan-400">Road to Legend</p>
          <h3 className="text-sm font-black uppercase tracking-wider">Active Objectives</h3>
        </div>
        {usingLocalObjectives && (
          <span role="status" className="text-[9px] font-bold uppercase tracking-wider text-cyan-300/70">
            Local objectives
          </span>
        )}
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {objectives.map((objective) => {
          const progress = clampProgress(objective.current_progress, objective.target_count);
          return (
            <article key={objective.id} className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
              <div className="flex items-center gap-2">
                <h4 className="min-w-0 flex-1 truncate text-xs font-bold">{objective.title}</h4>
                {objective.completed && <span className="rounded-full bg-cyan-500/20 px-2 py-0.5 text-[8px] font-black text-cyan-300">DONE</span>}
              </div>
              <p className="mt-1 min-h-8 text-[10px] text-slate-500">{objective.description}</p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-800">
                <div className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all" style={{ width: `${progress}%` }} />
              </div>
              <div className="mt-2 flex items-center justify-between gap-2 text-[9px]">
                <span className="text-slate-500">{objective.current_progress} / {objective.target_count}</span>
                <span className="text-right font-bold text-cyan-300">
                  +{objective.ap_reward} AP{objective.merit_reward > 0 ? ` · +${objective.merit_reward} Merit` : ''}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
