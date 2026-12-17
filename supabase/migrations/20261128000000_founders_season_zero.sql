alter table public.profiles
  add column if not exists is_founder boolean not null default false;

drop function if exists public.get_node_leaderboard(integer);

create function public.get_node_leaderboard(limit_num integer)
returns table (id uuid, handle text, merit_points integer, ap_balance integer, is_founder boolean)
language sql
stable
security definer
set search_path = public
as $$
  select p.id, p.handle, p.merit_points, p.ap_balance, p.is_founder
  from public.profiles p
  where p.role = 'player'
  order by p.merit_points desc, p.handle asc
  limit greatest(1, least(coalesce(limit_num, 10), 100));
$$;

revoke all on function public.get_node_leaderboard(integer) from public;
grant execute on function public.get_node_leaderboard(integer) to anon, authenticated;
