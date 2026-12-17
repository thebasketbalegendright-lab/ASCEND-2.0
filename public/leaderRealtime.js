import { createClient } from '@supabase/supabase-js';

// Initialize Supabase Client with your environment variables
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseKey = process.env.REACT_APP_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

/**
 * Fetch initial Top 10 Merit Leaderboard ranked for the Oct 31 launch
 */
export async function fetchTopMeritLeaderboard() {
  const { data, error } = await supabase
    .from('player_stats')
    .select('player_id, gamer_tag, position, merit_points, ppg, apg, rpg')
    .order('merit_points', { ascending: false })
    .limit(10);

  if (error) {
    console.error('Error fetching leaderboard:', error.message);
    return [];
  }
  return data;
}

/**
 * Subscribe to real-time Merit point updates during live stream events
 * @param {function} onUpdateCallback - Callback function to update React component state
 */
export function subscribeToLeaderboardUpdates(onUpdateCallback) {
  const subscription = supabase
    .channel('public:player_stats')
    .on(
      'postgres_changes',
      { event: 'UPDATE', schema: 'public', table: 'player_stats' },
      (payload) => {
        console.log('Live Merit Update Received:', payload.new);
        onUpdateCallback(payload.new);
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(subscription);
  };
}