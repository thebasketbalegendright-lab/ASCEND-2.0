import React, { useEffect, useState } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';

type LeaderboardPlayer = {
  id: string;
  handle: string;
  merit_points: number;
  ap_balance: number;
  is_founder: boolean;
};

function scoreValue(value: unknown) {
  const score = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(score) && score > 0 ? score : 0;
}

function readLeaderboardPlayer(id: string, data: Record<string, unknown>): LeaderboardPlayer | null {
  const meritScore = scoreValue(data.meritScore ?? data.merit ?? data.merit_points);
  if (meritScore <= 0) return null;

  const handle = [
    data.ubaHandle,
    data.handle,
    data.displayName,
    data.username,
    data.fullName,
  ].find((value): value is string => typeof value === 'string' && value.trim().length > 0);

  return {
    id,
    handle: handle?.trim() || 'UBA Player',
    merit_points: meritScore,
    ap_balance: scoreValue(data.ascendPoints ?? data.ap ?? data.ap_balance),
    is_founder: data.is_founder === true || data.isFounder === true,
  };
}

const TrophyIcon: React.FC = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
    <path d="M4 22h16"/>
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/>
  </svg>
);

const MedalIcon: React.FC<{ colorClass: string }> = ({ colorClass }) => (
  <svg className={`w-4 h-4 ${colorClass}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15"/>
    <path d="M11 12 5.12 2.2"/>
    <path d="m13 12 5.88-9.8"/>
    <path d="M8 7h8"/>
    <circle cx="12" cy="17" r="5"/>
    <path d="M12 18v-2"/>
  </svg>
);

export const LeaderboardWidget: React.FC = () => {
  const [leaders, setLeaders] = useState<LeaderboardPlayer[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const unsubscribe = onSnapshot(
      collection(db, 'playerDirectory'),
      (snapshot) => {
        if (!active) return;
        const players = snapshot.docs
          .map((playerDoc) => readLeaderboardPlayer(playerDoc.id, playerDoc.data()))
          .filter((player): player is LeaderboardPlayer => player !== null)
          .sort((left, right) =>
            right.merit_points - left.merit_points
            || left.handle.localeCompare(right.handle),
          );
        setLeaders(players);
        setError('');
        setLoading(false);
      },
      (listenerError) => {
        if (!active) return;
        setError(listenerError instanceof Error ? listenerError.message : 'Leaderboard could not be loaded.');
        setLoading(false);
      },
    );
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  return (
    <div className="w-full bg-[#090d16] border border-cyan-900/40 rounded-2xl p-6 font-mono text-white shadow-2xl">
      
      {/* Header and Filter Navigation */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-800 pb-4 gap-4">
        <div>
          <span className="text-[10px] font-bold text-[#00ffcc] tracking-widest uppercase flex items-center gap-1">
            <TrophyIcon /> // NETWORK RANKINGS
          </span>
          <h3 className="text-xl font-black uppercase text-white tracking-wide mt-0.5">
            LIVE PLAYER LEADERBOARD
          </h3>
        </div>
      </div>

      {/* Leaderboard Table Data */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-[10px] text-slate-500 uppercase tracking-wider">
              <th className="py-3 px-2">RANK</th>
              <th className="py-3 px-2">PLAYER HANDLE</th>
              <th className="py-3 px-2 text-right">MERIT</th>
              <th className="py-3 px-2 text-right">AP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50 text-xs">
            {leaders.map((player, idx) => (
              <tr key={player.id} className="hover:bg-slate-900/50 transition-colors">
                <td className="py-3 px-2 font-black text-slate-300 flex items-center space-x-1">
                  {idx === 0 && <MedalIcon colorClass="text-yellow-400" />}
                  {idx === 1 && <MedalIcon colorClass="text-slate-300" />}
                  {idx === 2 && <MedalIcon colorClass="text-amber-600" />}
                  <span>#{idx + 1}</span>
                </td>
                <td className="py-3 px-2 font-bold text-white tracking-wide">
                  <span className="inline-flex items-center gap-1.5">
                    {player.handle}
                    {player.is_founder && (
                      <img
                        src="/badges/founders-season-zero.png"
                        alt="Founders // Season Zero"
                        title="Founders // Season Zero"
                        className="h-4 w-4 object-contain"
                      />
                    )}
                  </span>
                </td>
                <td className="py-3 px-2 text-right font-bold text-[#00ffcc]">
                  {player.merit_points}
                </td>
                <td className="py-3 px-2 text-right font-bold text-pink-500">
                  {player.ap_balance} AP
                </td>
              </tr>
            ))}
            {!loading && !error && leaders.length === 0 && (
              <tr><td colSpan={4} className="py-6 text-center text-slate-500">No players are ranked yet.</td></tr>
            )}
            {loading && <tr><td colSpan={4} className="py-6 text-center text-slate-400">Loading leaderboard…</td></tr>}
            {error && <tr><td colSpan={4} role="alert" className="py-6 text-center text-rose-300">{error}</td></tr>}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default LeaderboardWidget;