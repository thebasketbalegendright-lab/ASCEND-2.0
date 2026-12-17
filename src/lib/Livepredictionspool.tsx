import React, { useState, useEffect } from 'react';
import { auth } from './firebase';
import { getSupabaseBrowserClient } from './supabaseClient';

interface Pool {
pool_id: number;
prediction_prompt: string;
options_json: { options: string[] };
status: string;
}

export function LivePredictionsModule({ gameRoomId, userId }: { gameRoomId: string; userId: string }) {
const [activePool, setActivePool] = useState<Pool | null>(null);
const [selectedOption, setSelectedOption] = useState<string>('');
const [points, setPoints] = useState<number>(10);
const [hasVoted, setHasVoted] = useState<boolean>(false);
const [loading, setLoading] = useState<boolean>(false);
const supabase = getSupabaseBrowserClient();

useEffect(() => {
if (!supabase) return;
// 1. Fetch initial active pool on load
const fetchActivePool = async () => {
const { data } = await supabase
.from('prediction_pools')
.select('*')
.eq('game_room_id', gameRoomId)
.eq('status', 'OPEN')
.maybeSingle();

if (data) setActivePool(data as Pool);
};

fetchActivePool();

// 2. Subscribe to Realtime inserts/updates so pools flash on screen instantly
const channel = supabase
.channel(`live_predictions_${gameRoomId}`)
.on('postgres_changes', {
event: '*',
schema: 'public',
table: 'prediction_pools',
filter: `game_room_id=eq.${gameRoomId}`
}, (payload) => {
const updatedPool = payload.new as Pool;
if (updatedPool.status === 'OPEN') {
setActivePool(updatedPool);
setHasVoted(false);
setSelectedOption('');
} else {
setActivePool(null); // Clear view if pool locks or settles
}
})
.subscribe();

return () => {
supabase.removeChannel(channel);
};
}, [gameRoomId]);

const submitPrediction = async () => {
if (!supabase || !auth.currentUser || auth.currentUser.uid !== userId || !activePool || !selectedOption) return;
setLoading(true);

const { error } = await supabase
.from('fan_predictions')
.insert({
pool_id: activePool.pool_id,
user_id: userId,
selected_option: selectedOption,
points_staked: points
});

setLoading(false);
if (!error) {
setHasVoted(true);
console.log('Prediction safely locked on the ledger.');
} else {
console.error('Submission failed:', error.message);
}
};

if (!activePool) {
return (
<div className="p-4 rounded-lg bg-black/40 border border-emerald-500/10 text-center backdrop-blur-md">
<p className="text-gray-400 text-sm font-medium tracking-wide uppercase">Waiting for next live prediction pool...</p>
</div>
);
}

return (
<div className="p-5 rounded-xl bg-slate-950/80 border border-emerald-500/20 shadow-2xl backdrop-blur-xl max-w-md w-full animate-fade-in">
<div className="flex items-center gap-2 mb-3">
<span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
<span className="text-xs text-emerald-400 font-bold uppercase tracking-widest">Live Prediction Market</span>
</div>

<h3 className="text-lg font-bold text-white mb-4 tracking-tight">{activePool.prediction_prompt}</h3>

{hasVoted ? (
<div className="text-center p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
<p className="text-emerald-400 font-semibold text-sm">Prediction Locked: {selectedOption} ({points} pts)</p>
</div>
) : (
<div className="space-y-4">
<div className="grid grid-cols-2 gap-3">
{activePool.options_json.options.map((option) => (
<button
key={option}
onClick={() => setSelectedOption(option)}
className={`p-3 rounded-lg border font-bold text-sm transition-all duration-200 uppercase ${
selectedOption === option
? 'bg-emerald-500/20 border-emerald-400 text-emerald-400 shadow-md shadow-emerald-500/10'
: 'bg-black/40 border-white/5 text-gray-300 hover:border-white/20'
}`}
>
{option}
</button>
))}
</div>

<div className="flex items-center justify-between gap-4 pt-2">
<div className="flex items-center gap-2">
<label className="text-xs text-gray-400 uppercase font-semibold">Stake Amount:</label>
<input
type="number"
value={points}
onChange={(e) => setPoints(Math.max(1, parseInt(e.target.value) || 1))}
className="w-16 p-1 text-center bg-black/60 border border-white/10 rounded text-emerald-400 font-bold text-sm focus:outline-none focus:border-emerald-500"
/>
</div>

<button
onClick={submitPrediction}
disabled={loading || !selectedOption}
className="px-5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:bg-gray-800 disabled:text-gray-500 text-black font-black text-sm uppercase tracking-wider transition-all duration-150"
>
{loading ? 'Locking...' : 'Place Bet'}
</button>
</div>
</div>
)}
</div>
);
}