mport React, { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { Trophy, Users, Shield, Zap, Flame, ChevronRight } from 'lucide-react';

// Initialize Supabase Client (Replace with your env variables in production)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'YOUR_SUPABASE_URL';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default function FanLeaderboard({ onClose }) {
const [topFans, setTopFans] = useState([]);
const [loading, setLoading] = useState(true);
const [errorMsg, setErrorMsg] = useState('');

// Fetch top fans from Supabase on mount
useEffect(() => {
async function fetchFanLeaderboard() {
try {
setLoading(true);
// Fetching from 'profiles' table
const { data, error } = await supabase
.from('profiles')
.select('id, email, username, hype_score, created_at')
.order('hype_score', { ascending: false })
.limit(10);

    if (error) throw error;
    
    // If no data returned yet, fallback to dummy cyber leaderboard data for testing view
    if (!data || data.length === 0) {
      setTopFans([
        { id: 1, username: 'CyberBaller_99', hype_score: 4250, email: 'cyber***@gmail.com' },
        { id: 2, username: 'NeonMatrix', hype_score: 3890, email: 'matrix***@yahoo.com' },
        { id: 3, username: 'GridRunner', hype_score: 3420, email: 'runner***@outlook.com' },
        { id: 4, username: 'VaporDunk', hype_score: 2950, email: 'dunk***@gmail.com' },
        { id: 5, username: 'SyncNode', hype_score: 2600, email: 'node***@crypto.net' },
      ]);
    } else {
      setTopFans(data);
    }
  } catch (err) {
    console.error('Error fetching fan leaderboard:', err.message);
    setErrorMsg('Failed to sync fan telemetry.');
    // Fallback display data
    setTopFans([
      { id: 1, username: 'CyberBaller_99', hype_score: 4250 },
      { id: 2, username: 'NeonMatrix', hype_score: 3890 },
      { id: 3, username: 'GridRunner', hype_score: 3420 },
    ]);
  } finally {
    setLoading(false);
  }
}

fetchFanLeaderboard();


}, []);

return (


  {/* HEADER SECTION */}
  <div className="flex items-center justify-between border-b border-fuchsia-500/30 pb-4 mb-6">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-fuchsia-500/20 border border-fuchsia-400 flex items-center justify-center text-fuchsia-300 shadow-[0_0_15px_rgba(217,70,239,0.5)]">
        <Trophy className="w-5 h-5" />
      </div>
      <div>
        <h2 className="text-lg font-black tracking-widest text-fuchsia-300">FAN LEADERBOARD</h2>
        <p className="text-[10px] tracking-widest text-fuchsia-400/70">TOP SUPPORTERS ACROSS THE GRID</p>
      </div>
    </div>
    
    {onClose && (
      <button 
        onClick={onClose}
        className="text-fuchsia-400 hover:text-white px-3 py-1 border border-fuchsia-500/30 rounded-lg text-xs transition-colors cursor-pointer"
      >
        [CLOSE]
      </button>
    )}
  </div>

  {/* ERROR OR LOADING STATE */}
  {loading ? (
    <div className="py-16 text-center text-fuchsia-400/70 animate-pulse tracking-widest text-xs">
      SYNCING FAN TELEMETRY FROM SUPABASE...
    </div>
  ) : (
    <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
      {topFans.map((fan, index) => {
        const rank = index + 1;
        const isTopThree = rank <= 3;
        
        return (
          <div 
            key={fan.id || index}
            className={`flex items-center justify-between p-3.5 rounded-xl border transition-all ${
              isTopThree 
                ? 'bg-fuchsia-500/10 border-fuchsia-500/50 shadow-[0_0_20px_rgba(217,70,239,0.15)]' 
                : 'bg-slate-900/50 border-slate-800 hover:border-fuchsia-500/30'
            }`}
          >
            {/* Rank & Username */}
            <div className="flex items-center gap-4">
              <span className={`w-6 text-center font-black text-sm ${
                rank === 1 ? 'text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.8)]' :
                rank === 2 ? 'text-slate-300 drop-shadow-[0_0_10px_rgba(203,213,225,0.8)]' :
                rank === 3 ? 'text-amber-600 drop-shadow-[0_0_10px_rgba(217,119,6,0.8)]' : 'text-slate-500'
              }`}>
                #{rank}
              </span>
              
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-fuchsia-500/20 flex items-center justify-center text-fuchsia-300 border border-fuchsia-500/30">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-200 tracking-wider">
                    {fan.username || (fan.email ? fan.email.split('@')[0] : `Fan_${fan.id}`)}
                  </div>
                  <div className="text-[10px] text-fuchsia-400/60">
                    VERIFIED SUPPORTER
                  </div>
                </div>
              </div>
            </div>

            {/* Hype Score / Points */}
            <div className="flex items-center gap-2 text-right">
              <div className="text-xs font-bold text-fuchsia-300 tracking-wider">
                {fan.hype_score || 0} PTS
              </div>
              <Flame className="w-4 h-4 text-fuchsia-400 animate-pulse" />
            </div>
          </div>
        );
      })}
    </div>
  )}

  {/* FOOTER STATS */}
  <div className="mt-6 pt-4 border-t border-fuchsia-500/20 flex items-center justify-between text-[10px] text-fuchsia-400/60">
    <span>SECURED VIA SUPABASE DB</span>
    <span className="flex items-center gap-1">LIVE TELEMETRY <span className="w-2 h-2 rounded-full bg-fuchsia-400 animate-ping"></span></span>
  </div>

</div>


);
}