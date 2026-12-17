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
  add column if not exists is_founder boolean not null default false;

create table if not exists public.firebase_profile_mappings (
  firebase_uid text primary key,
  profile_id uuid not null unique references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.firebase_profile_mappings enable row level security;

drop policy if exists "profiles_select_public" on public.profiles;
create policy "profiles_select_public"
  on public.profiles
  for select
  to anon, authenticated
  using (true);

revoke all on public.profiles, public.firebase_profile_mappings from anon, authenticated;
grant select on public.profiles to anon, authenticated;

create or replace function public.current_uid()
returns text
language sql
stable
set search_path = pg_catalog
as $$
  select nullif(current_setting('request.jwt.claim.sub', true), '');
$$;

grant execute on function public.current_uid() to anon, authenticated;

create or replace function public.current_profile_id()
returns uuid
language sql
stable
set search_path = pg_catalog, auth
as $$
  select auth.uid();
$$;

create or replace function public.get_current_profile_id()
returns uuid
language sql
stable
set search_path = pg_catalog, auth
as $$
  select auth.uid();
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
    and profile.role = 'player';
$$;

revoke all on function public.current_profile_id() from public, anon;
revoke all on function public.get_current_profile_id() from public, anon;
revoke all on function public.resolve_player_profile_id(text) from public, anon;
grant execute on function public.current_profile_id() to authenticated;
grant execute on function public.get_current_profile_id() to authenticated;
grant execute on function public.resolve_player_profile_id(text) to authenticated;

do $$
begin
  alter publication supabase_realtime add table public.profiles;
exception
  when duplicate_object then null;
end $$;
