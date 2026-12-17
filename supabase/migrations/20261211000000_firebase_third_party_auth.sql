begin;

create extension if not exists pgcrypto;

-- Profiles are UUID-backed for existing Supabase relationships. Firebase UIDs
-- are stored separately in firebase_profile_mappings.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  handle text not null,
  role text not null constraint profiles_role_allowed_ck check (role in ('player', 'fan')),
  playstyle text,
  merit_points integer not null default 0 constraint profiles_merit_nonnegative_ck check (merit_points >= 0),
  ap_balance integer not null default 0 constraint profiles_ap_nonnegative_ck check (ap_balance >= 0),
  is_founder boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.profiles
  add column if not exists handle text not null default 'UBA Member',
  add column if not exists role text not null default 'player',
  add column if not exists playstyle text,
  add column if not exists merit_points integer not null default 0,
  add column if not exists ap_balance integer not null default 0,
  add column if not exists is_founder boolean not null default false,
  add column if not exists created_at timestamptz not null default now();

create table if not exists public.firebase_profile_mappings (
  firebase_uid text primary key,
  profile_id uuid not null unique references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.firebase_profile_mappings
  add column if not exists firebase_uid text,
  add column if not exists profile_id uuid,
  add column if not exists created_at timestamptz not null default now();

create table if not exists public.objectives (
  id uuid primary key default gen_random_uuid(),
  slug text not null,
  title text not null,
  description text not null,
  target_count integer not null check (target_count > 0),
  ap_reward integer not null default 0 check (ap_reward >= 0),
  merit_reward integer not null default 0 check (merit_reward >= 0),
  role_path text not null default 'all',
  is_weekly boolean not null default false
);

alter table public.objectives
  add column if not exists slug text,
  add column if not exists title text not null default 'Objective',
  add column if not exists description text not null default '',
  add column if not exists target_count integer not null default 1,
  add column if not exists ap_reward integer not null default 0,
  add column if not exists merit_reward integer not null default 0,
  add column if not exists role_path text not null default 'all',
  add column if not exists is_weekly boolean not null default false;

with missing_slugs as (
  select
    id,
    trim(both '-' from regexp_replace(lower(coalesce(nullif(btrim(title), ''), id::text)), '[^a-z0-9]+', '-', 'g')) as base_slug
  from public.objectives
  where slug is null or btrim(slug) = ''
),
ranked_slugs as (
  select
    id,
    base_slug,
    count(*) over (partition by base_slug) as duplicate_count
  from missing_slugs
)
update public.objectives as objective
set slug = case
  when ranked.duplicate_count = 1 then ranked.base_slug
  else ranked.base_slug || '-' || replace(ranked.id::text, '-', '')
end
from ranked_slugs as ranked
where objective.id = ranked.id;

alter table public.objectives
  alter column slug set not null;

create unique index if not exists objectives_slug_uidx
  on public.objectives (slug);

create table if not exists public.user_objectives (
  user_id uuid not null references public.profiles(id) on delete cascade,
  objective_id uuid not null references public.objectives(id) on delete cascade,
  current_progress integer not null default 0 check (current_progress >= 0),
  completed boolean not null default false,
  primary key (user_id, objective_id)
);

alter table public.user_objectives
  add column if not exists user_id uuid references public.profiles(id) on delete cascade,
  add column if not exists objective_id uuid references public.objectives(id) on delete cascade,
  add column if not exists current_progress integer not null default 0,
  add column if not exists completed boolean not null default false;

-- Preserve the baseline objectives with stable slugs so reruns are idempotent.
insert into public.objectives (
  slug, title, description, role_path, target_count, ap_reward, merit_reward, is_weekly
)
values
  ('dome-run-performance', 'Dome Run Performance', 'Log a qualifying performance in a Dome Run.', 'player', 1, 10, 0, false),
  ('training-specialist', 'Training Specialist', 'Complete two training modules.', 'player', 2, 10, 0, false),
  ('node-supporter', 'Node Supporter', 'Check into Centura Dome and log a session.', 'player', 1, 10, 0, false)
on conflict (slug) do nothing;

create or replace function public.current_uid()
returns text
language sql
stable
set search_path = pg_catalog, auth
as $$
  select nullif(auth.jwt() ->> 'sub', '');
$$;

create or replace function public.current_profile_id()
returns uuid
language sql
stable
security definer
set search_path = pg_catalog, public
as $$
  select mapping.profile_id
  from public.firebase_profile_mappings as mapping
  where mapping.firebase_uid = public.current_uid()
  limit 1;
$$;

create or replace function public.get_current_profile_id()
returns uuid
language sql
stable
security definer
set search_path = pg_catalog, public
as $$
  select public.current_profile_id();
$$;

create or replace function public.resolve_player_profile_id(p_firebase_uid text)
returns uuid
language sql
stable
security definer
set search_path = pg_catalog, public
as $$
  select mapping.profile_id
  from public.firebase_profile_mappings as mapping
  join public.profiles as profile on profile.id = mapping.profile_id
  where mapping.firebase_uid = p_firebase_uid
    and profile.role = 'player'
  limit 1;
$$;

alter table public.profiles enable row level security;
alter table public.firebase_profile_mappings enable row level security;
alter table public.objectives enable row level security;
alter table public.user_objectives enable row level security;

revoke all on public.profiles, public.firebase_profile_mappings,
  public.objectives, public.user_objectives from public, anon, authenticated;
grant usage on schema public to anon, authenticated;
grant select on public.profiles, public.objectives to anon, authenticated;
grant select on public.user_objectives to authenticated;

revoke all on function public.current_uid() from public, anon, authenticated;
grant execute on function public.current_uid() to anon, authenticated;
revoke all on function public.current_profile_id() from public, anon;
grant execute on function public.current_profile_id() to authenticated;
revoke all on function public.get_current_profile_id() from public, anon;
grant execute on function public.get_current_profile_id() to authenticated;
revoke all on function public.resolve_player_profile_id(text) from public, anon;
grant execute on function public.resolve_player_profile_id(text) to authenticated;

drop policy if exists profiles_select_public on public.profiles;
drop policy if exists profiles_select_own on public.profiles;
create policy profiles_select_public
  on public.profiles
  for select
  to anon, authenticated
  using (true);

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
  using (user_id = public.current_profile_id());

do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    begin
      alter publication supabase_realtime add table public.profiles;
    exception when duplicate_object then null;
    end;
    begin
      alter publication supabase_realtime add table public.objectives;
    exception when duplicate_object then null;
    end;
    begin
      alter publication supabase_realtime add table public.user_objectives;
    exception when duplicate_object then null;
    end;
  end if;
end
$$;

commit;
