import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseKey = process.env.REACT_APP_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

/**
 * Fetch all unlocked badges for a specific player
 * @param {string} playerId 
 */
export async function fetchPlayerBadges(playerId) {
  const { data, error } = await supabase
    .from('player_badges')
    .select(`
      unlocked_at,
      badges ( badge_id, badge_name, category, description, icon_name, tier )
    `)
    .eq('player_id', playerId);

  if (error) {
    console.error('Error fetching player badges:', error.message);
    return [];
  }

  return data.map((item) => item.badges);
}