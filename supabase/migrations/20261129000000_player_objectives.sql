create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  handle text not null,
  role text not null check (role in ('player', 'fan')),
  playstyle text,
  merit_points integer not null default 0 check (merit_points >= 0),
  ap_balance integer not null default 0 check (ap_balance >= 0),
  is_founder boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.profiles
  add column if not exists handle text not null default 'UBA Member',
  add column if not exists role text not null default 'player' check (role in ('player', 'fan')),
  add column if not exists playstyle text,
  add column if not exists merit_points integer not null default 0 check (merit_points >= 0),
  add column if not exists ap_balance integer not null default 0 check (ap_balance >= 0),
  add column if not exists is_founder boolean not null default false,
  add column if not exists created_at timestamptz not null default now();

alter table public.profiles enable row level security;

drop policy if exists profiles_select_own on public.profiles;
create policy profiles_select_own
  on public.profiles
  for select
  to authenticated
  using (id = auth.uid());

create table if not exists public.objectives (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  target_count integer not null check (target_count > 0),
  ap_reward integer not null default 0 check (ap_reward >= 0),
  merit_reward integer not null default 0 check (merit_reward >= 0),
  role_path text not null default 'all'
);

create table if not exists public.user_objectives (
  user_id uuid not null references public.profiles(id) on delete cascade,
  objective_id uuid not null references public.objectives(id) on delete cascade,
  current_progress integer not null default 0 check (current_progress >= 0),
  completed boolean not null default false,
  primary key (user_id, objective_id)
);

alter table public.objectives
  add column if not exists title text not null default 'Objective',
  add column if not exists description text not null default '',
  add column if not exists target_count integer not null default 1 check (target_count > 0),
  add column if not exists ap_reward integer not null default 0 check (ap_reward >= 0),
  add column if not exists merit_reward integer not null default 0 check (merit_reward >= 0),
  add column if not exists role_path text not null default 'all';

alter table public.user_objectives
  add column if not exists user_id uuid references public.profiles(id) on delete cascade,
  add column if not exists objective_id uuid references public.objectives(id) on delete cascade,
  add column if not exists current_progress integer not null default 0,
  add column if not exists completed boolean not null default false;

create or replace function public.get_current_profile_id()
returns uuid
language sql
stable
set search_path = pg_catalog, auth
as $$
  select auth.uid();
$$;

revoke all on function public.get_current_profile_id() from public, anon;
grant execute on function public.get_current_profile_id() to authenticated;

insert into public.objectives (title, description, target_count, ap_reward, merit_reward, role_path)
select seed.title, seed.description, seed.target_count, seed.ap_reward, seed.merit_reward, 'player'
from (values
  ('Dome Run Performance', 'Log a qualifying performance in a Dome Run.', 1, 10, 0),
  ('Training Specialist', 'Complete two training modules.', 2, 10, 0),
  ('Node Supporter', 'Check into Centura Dome and log a session.', 1, 10, 0)
) as seed(title, description, target_count, ap_reward, merit_reward)
where not exists (
  select 1
  from public.objectives as existing
  where existing.title = seed.title
    and existing.role_path = 'player'
);

alter table public.objectives enable row level security;
alter table public.user_objectives enable row level security;

drop policy if exists objectives_select_public on public.objectives;
create policy objectives_select_public
  on public.objectives
  for select
  to anon, authenticated
  using (true);

drop policy if exists user_objectives_select_own on public.user_objectives;
create policy user_objectives_select_own
  on public.user_objectives
  for select
  to authenticated
  using (user_id = auth.uid());

revoke all on public.profiles, public.objectives, public.user_objectives from anon, authenticated;
grant select on public.profiles to anon, authenticated;
grant select on public.objectives to anon, authenticated;
grant select on public.user_objectives to authenticated;

do $$
begin
  alter publication supabase_realtime add table public.profiles;
exception
  when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.objectives;
exception
  when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.user_objectives;
exception
  when duplicate_object then null;
end $$;
