create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  handle text not null,
  role text not null check (role in ('player', 'fan')),
  playstyle text,
  merit_points integer not null default 0 check (merit_points >= 0),
  ap_balance integer not null default 0 check (ap_balance >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.stream_emote_catalog (
  emote_type text primary key check (emote_type in ('lockdown', 'swish', 'hype')),
  ap_cost integer not null check (ap_cost > 0)
);

insert into public.stream_emote_catalog (emote_type, ap_cost)
values ('lockdown', 15), ('swish', 10), ('hype', 5)
on conflict (emote_type) do nothing;

create table if not exists public.firebase_profile_mappings (
  firebase_uid text primary key,
  profile_id uuid not null unique references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.stream_emotes (
  id uuid primary key default gen_random_uuid(),
  stream_id text not null,
  sender_id uuid not null references public.profiles(id),
  receiver_id uuid not null references public.profiles(id),
  emote_type text not null check (emote_type in ('lockdown', 'swish', 'hype')),
  ap_spent integer not null check (ap_spent > 0),
  created_at timestamptz not null default now()
);

create index if not exists stream_emotes_stream_created_idx
  on public.stream_emotes (stream_id, created_at desc);

create table if not exists public.challenges (
  id uuid primary key default gen_random_uuid(),
  challenge_key text unique not null,
  title text not null,
  description text not null,
  target_value integer not null check (target_value > 0),
  reward_ap integer not null check (reward_ap >= 0),
  is_weekly boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.user_challenges (
  user_id uuid not null references public.profiles(id) on delete cascade,
  challenge_id uuid not null references public.challenges(id) on delete cascade,
  period_start date not null default current_date,
  progress integer not null default 0 check (progress >= 0),
  completed boolean not null default false,
  claimed_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (user_id, challenge_id, period_start)
);

insert into public.challenges (challenge_key, title, description, target_value, reward_ap, is_weekly)
values
  ('position_performance', 'Dome Run Performance', 'Log a qualifying performance in a Dome Run.', 1, 10, false),
  ('position_training', 'Training Specialist', 'Complete two training modules this week.', 2, 10, true),
  ('node_supporter', 'Node Supporter', 'Check into Centura Dome and log a session.', 1, 10, false)
on conflict (challenge_key) do update
set title = excluded.title,
    description = excluded.description,
    target_value = excluded.target_value,
    reward_ap = excluded.reward_ap,
    is_weekly = excluded.is_weekly;

create or replace function public.current_profile_id() returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select m.profile_id
  from public.firebase_profile_mappings m
  where m.firebase_uid = public.current_uid();
$$;

create or replace function public.get_current_profile_id() returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select public.current_profile_id();
$$;

alter table public.profiles enable row level security;
alter table public.firebase_profile_mappings enable row level security;
alter table public.stream_emotes enable row level security;
alter table public.stream_emote_catalog enable row level security;
alter table public.challenges enable row level security;
alter table public.user_challenges enable row level security;

drop policy if exists "profiles_select_public" on public.profiles;
create policy "profiles_select_public"
  on public.profiles for select to anon, authenticated
  using (true);

drop policy if exists "stream_emotes_select_public" on public.stream_emotes;
create policy "stream_emotes_select_public"
  on public.stream_emotes for select to anon, authenticated
  using (true);

drop policy if exists "challenges_select_public" on public.challenges;
create policy "challenges_select_public"
  on public.challenges for select to anon, authenticated
  using (true);

drop policy if exists "user_challenges_select_own" on public.user_challenges;
create policy "user_challenges_select_own"
  on public.user_challenges for select to authenticated
  using (user_challenges.user_id = public.current_profile_id());

revoke all on public.profiles, public.firebase_profile_mappings, public.stream_emotes,
  public.stream_emote_catalog, public.challenges, public.user_challenges from anon, authenticated;
grant select on public.profiles, public.stream_emotes, public.challenges to anon, authenticated;
grant select on public.user_challenges to authenticated;
revoke all on function public.current_profile_id() from public;
grant execute on function public.current_profile_id() to authenticated;

create or replace function public.resolve_player_profile_id(p_firebase_uid text) returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select m.profile_id
  from public.firebase_profile_mappings m
  join public.profiles p on p.id = m.profile_id
  where m.firebase_uid = p_firebase_uid and p.role = 'player';
$$;

create or replace function public.send_stream_emote(
  stream_id text,
  recipient_id uuid,
  emote_type text,
  ap_cost integer
) returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_sender_id uuid;
  v_emote_id uuid;
  v_expected_cost integer;
begin
  if public.current_uid() is null then
    raise exception 'Authentication required.';
  end if;
  if stream_id is null or length(trim(stream_id)) = 0 then
    raise exception 'Stream ID is required.';
  end if;
  if emote_type not in ('lockdown', 'swish', 'hype') then
    raise exception 'Unsupported emote type.';
  end if;
  select c.ap_cost into v_expected_cost
  from public.stream_emote_catalog c
  where c.emote_type = send_stream_emote.emote_type;
  if v_expected_cost is null or ap_cost is distinct from v_expected_cost then
    raise exception 'AP cost does not match the current emote price.';
  end if;

  select p.id into v_sender_id
  from public.profiles p
  where p.id = public.current_profile_id() and p.role = 'fan'
  for update;

  if v_sender_id is null then
    raise exception 'Fan profile not found.';
  end if;

  if not exists (
    select 1 from public.profiles
    where id = recipient_id and role = 'player'
  ) then
    raise exception 'Player recipient not found.';
  end if;

  update public.profiles
  set ap_balance = ap_balance - ap_cost
  where id = v_sender_id and ap_balance >= ap_cost;

  if not found then
    raise exception 'Insufficient AP balance.';
  end if;

  update public.profiles
  set ap_balance = ap_balance + ap_cost
  where id = recipient_id;

  insert into public.stream_emotes (stream_id, sender_id, receiver_id, emote_type, ap_spent)
  values (trim(stream_id), v_sender_id, recipient_id, emote_type, ap_cost)
  returning id into v_emote_id;

  return v_emote_id;
end;
$$;

create or replace function public.get_node_leaderboard(limit_num integer)
returns table (id uuid, handle text, merit_points integer, ap_balance integer)
language sql
stable
security definer
set search_path = public
as $$
  select p.id, p.handle, p.merit_points, p.ap_balance
  from public.profiles p
  where p.role = 'player'
  order by p.merit_points desc, p.handle asc
  limit greatest(1, least(coalesce(limit_num, 10), 100));
$$;

create or replace function public.update_user_challenge_progress(
  p_challenge_id uuid,
  p_progress integer
) returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id uuid;
  v_target integer;
  v_is_weekly boolean;
  v_period_start date;
begin
  v_user_id := public.current_profile_id();
  if v_user_id is null then
    raise exception 'Profile not found.';
  end if;

  select target_value, is_weekly into v_target, v_is_weekly
  from public.challenges
  where id = p_challenge_id;
  if v_target is null then
    raise exception 'Challenge not found.';
  end if;
  if p_progress is null or p_progress < 0 then
    raise exception 'Progress cannot be negative.';
  end if;

  v_period_start := case
    when v_is_weekly then date_trunc('week', current_date)::date
    else current_date
  end;

  insert into public.user_challenges (user_id, challenge_id, period_start, progress, completed, updated_at)
  values (v_user_id, p_challenge_id, v_period_start, least(p_progress, v_target), p_progress >= v_target, now())
  on conflict (user_id, challenge_id, period_start) do update
  set progress = greatest(public.user_challenges.progress, excluded.progress),
      completed = public.user_challenges.completed or excluded.completed,
      updated_at = now();
end;
$$;

create or replace function public.claim_user_challenge(p_challenge_id uuid)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id uuid;
  v_reward integer;
  v_period_start date;
begin
  v_user_id := public.current_profile_id();
  if v_user_id is not null then
    perform 1 from public.profiles where id = v_user_id for update;
  end if;
  if v_user_id is null then
    raise exception 'Profile not found.';
  end if;

  select case
    when is_weekly then date_trunc('week', current_date)::date
    else current_date
  end into v_period_start
  from public.challenges
  where id = p_challenge_id;
  if not found then
    raise exception 'Challenge not found.';
  end if;

  update public.user_challenges uc
  set completed = true, claimed_at = now(), updated_at = now()
  from public.challenges c
  where uc.user_id = v_user_id
    and uc.challenge_id = p_challenge_id
    and uc.period_start = v_period_start
    and c.id = uc.challenge_id
    and uc.progress >= c.target_value
    and uc.claimed_at is null
  returning c.reward_ap into v_reward;

  if v_reward is null then
    raise exception 'Challenge is incomplete or its reward was already claimed.';
  end if;

  update public.profiles
  set ap_balance = ap_balance + v_reward
  where id = v_user_id;

  return v_reward;
end;
$$;

revoke all on function public.send_stream_emote(text, uuid, text, integer) from public;
revoke all on function public.get_current_profile_id() from public;
revoke all on function public.resolve_player_profile_id(text) from public;
revoke all on function public.get_node_leaderboard(integer) from public;
revoke all on function public.update_user_challenge_progress(uuid, integer) from public;
revoke all on function public.claim_user_challenge(uuid) from public;
grant execute on function public.send_stream_emote(text, uuid, text, integer) to authenticated;
grant execute on function public.get_current_profile_id() to authenticated;
grant execute on function public.resolve_player_profile_id(text) to authenticated;
grant execute on function public.get_node_leaderboard(integer) to anon, authenticated;
grant execute on function public.update_user_challenge_progress(uuid, integer) to authenticated;
grant execute on function public.claim_user_challenge(uuid) to authenticated;

do $$
begin
  alter publication supabase_realtime add table public.stream_emotes;
exception
  when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.profiles;
exception
  when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.user_challenges;
exception
  when duplicate_object then null;
end $$;
