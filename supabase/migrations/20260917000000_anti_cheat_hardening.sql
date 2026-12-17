-- =====================================================================================
-- UBA League — Anti-Cheat / Anti-Bot / Anti-Spam Hardening
-- =====================================================================================
-- CONTEXT (found during audit):
--   * src/lib/supabase/courtLobby.ts inserts/deletes `public.check_ins` directly from
--     the browser. The current RLS policy ("check_ins_insert_dry_run") is `with check (true)`
--     for BOTH anon and authenticated — anyone can check any user_id into any node with
--     zero geolocation proof. This is the root cause of stat-padding risk.
--   * src/lib/MERIT.js and src/lib/REGISTRATION.js write ascend/merit stats straight to
--     Firestore from the client — fully spoofable by editing devtools state.
--   * There is no concept of "who was physically present," no peer confirmation, and no
--     rate limiting anywhere in the data layer.
--
-- FIX: every write that affects trust (check-ins, stat reports, AP, posts, chat, search)
-- moves behind SECURITY DEFINER RPCs. Direct table INSERT/UPDATE/DELETE from `anon` and
-- `authenticated` is revoked; RLS defaults to deny. The RPCs are the only door in, and
-- each one re-derives the caller's identity from auth.uid() (bridged from Firebase — see
-- functions/src/index.ts::mintSupabaseSession) rather than trusting client-supplied ids.
-- =====================================================================================

create extension if not exists pgcrypto;
create extension if not exists pg_trgm; -- for player search rate-limited fuzzy lookup

-- ---------------------------------------------------------------------------
-- 0. Helper: current caller identity + trust claims from the bridged JWT
-- ---------------------------------------------------------------------------
-- mintSupabaseSession (Cloud Function) issues a Supabase-compatible JWT whose
-- payload carries: sub = firebase uid, phone_verified: bool, device_id: text,
-- role: 'ascender' | 'ascendite'. These helpers read those claims safely.

create or replace function public.current_uid() returns text
language sql stable as $$
  -- Firebase UIDs are opaque strings, not UUIDs. Calling auth.uid() attempts a
  -- UUID cast and rejects otherwise-valid bridged Firebase sessions.
  select nullif(current_setting('request.jwt.claim.sub', true), '');
$$;

create or replace function public.jwt_claim(p_key text) returns text
language sql stable as $$
  select coalesce(
    current_setting('request.jwt.claims', true)::jsonb ->> p_key,
    null
  );
$$;

create or replace function public.is_phone_verified() returns boolean
language sql stable as $$
  select coalesce(public.jwt_claim('phone_verified'), 'false')::boolean;
$$;

create or replace function public.caller_device_id() returns text
language sql stable as $$
  select public.jwt_claim('device_id');
$$;

-- ---------------------------------------------------------------------------
-- 1. Nodes (physical courts) — ground truth coordinates for geofencing
-- ---------------------------------------------------------------------------
create table if not exists public.nodes (
  id text primary key,
  name text not null,
  lat double precision not null,
  lng double precision not null,
  radius_meters integer not null default 120,
  active boolean not null default true
);

insert into public.nodes (id, name, lat, lng, radius_meters) values
  ('centura-dome', 'Centura Dome', 26.3184, -80.1000, 120),
  ('miami-sportsplex', 'Miami-Dade Sportsplex', 25.7617, -80.1918, 150),
  ('northside-courts', 'Northside Courts', 26.2340, -80.1250, 100),
  ('centura-parc', 'Centura Parc', 26.3184, -80.1000, 120)
on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- 2. Device fingerprints & phone verification ledger (mirrored from Firebase)
-- ---------------------------------------------------------------------------
create table if not exists public.device_fingerprints (
  device_id text not null,
  user_id text not null,
  first_seen timestamptz not null default now(),
  last_seen timestamptz not null default now(),
  is_flagged boolean not null default false,
  primary key (device_id, user_id)
);
create index if not exists device_fingerprints_device_idx on public.device_fingerprints (device_id);

create table if not exists public.phone_verifications (
  user_id text primary key,
  phone_hash text not null,
  verified_at timestamptz not null default now()
);
create index if not exists phone_verifications_hash_idx on public.phone_verifications (phone_hash);

-- ---------------------------------------------------------------------------
-- 3. Generic rate limiter / cooldown escalator
-- ---------------------------------------------------------------------------
create table if not exists public.rate_limit_buckets (
  bucket_key text primary key,
  window_start timestamptz not null default now(),
  count integer not null default 0,
  strikes integer not null default 0,
  cooldown_until timestamptz
);

-- p_bucket_key: e.g. 'checkin:' || uid, 'poststat:' || uid, 'chat:' || uid || ':' || board_id
-- Sliding fixed-window counter with escalating cooldown after repeated abuse.
create or replace function public.fn_enforce_rate_limit(
  p_bucket_key text,
  p_max_count integer,
  p_window_seconds integer,
  p_base_cooldown_seconds integer default 30
) returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  b public.rate_limit_buckets;
begin
  select * into b from public.rate_limit_buckets where bucket_key = p_bucket_key for update;

  if b is null then
    insert into public.rate_limit_buckets (bucket_key, window_start, count, strikes)
    values (p_bucket_key, now(), 1, 0);
    return;
  end if;

  if b.cooldown_until is not null and now() < b.cooldown_until then
    raise exception 'rate_limited: cooling down until %', b.cooldown_until
      using errcode = 'P0001';
  end if;

  if now() - b.window_start > make_interval(secs => p_window_seconds) then
    -- window expired, reset counter but keep strike memory
    update public.rate_limit_buckets
      set window_start = now(), count = 1, cooldown_until = null
      where bucket_key = p_bucket_key;
    return;
  end if;

  if b.count + 1 > p_max_count then
    -- escalating cooldown: base * 2^strikes, capped at 1 day
    update public.rate_limit_buckets
      set strikes = b.strikes + 1,
          cooldown_until = now() + make_interval(
            secs => least(p_base_cooldown_seconds * power(2, b.strikes), 86400)
          )
      where bucket_key = p_bucket_key;
    raise exception 'rate_limited: too many actions, slow down' using errcode = 'P0001';
  end if;

  update public.rate_limit_buckets set count = b.count + 1 where bucket_key = p_bucket_key;
end;
$$;

-- ---------------------------------------------------------------------------
-- 4. Geofenced check-ins (replaces the old dry-run-open table)
-- ---------------------------------------------------------------------------
alter table public.check_ins add column if not exists lat double precision;
alter table public.check_ins add column if not exists lng double precision;
alter table public.check_ins add column if not exists accuracy_meters double precision;
alter table public.check_ins add column if not exists device_id text;
alter table public.check_ins add column if not exists verified_geofence boolean not null default false;
alter table public.check_ins add column if not exists session_id uuid;

-- Haversine distance in meters
create or replace function public.fn_distance_meters(
  lat1 double precision, lng1 double precision,
  lat2 double precision, lng2 double precision
) returns double precision
language sql immutable as $$
  select 6371000 * 2 * asin(
    sqrt(
      sin(radians(lat2 - lat1) / 2) ^ 2 +
      cos(radians(lat1)) * cos(radians(lat2)) *
      sin(radians(lng2 - lng1) / 2) ^ 2
    )
  );
$$;

-- One "session" per node per rolling activity window; used to group who was
-- physically present together for the 3-player quorum requirement.
create table if not exists public.node_sessions (
  id uuid primary key default gen_random_uuid(),
  node_id text not null references public.nodes(id),
  started_at timestamptz not null default now(),
  ended_at timestamptz
);

create or replace function public.fn_get_or_open_session(p_node_id text) returns uuid
language plpgsql security definer set search_path = public as $$
declare
  v_session_id uuid;
begin
  select id into v_session_id
    from public.node_sessions
    where node_id = p_node_id and ended_at is null
    order by started_at desc
    limit 1;

  if v_session_id is null or
     (select started_at from public.node_sessions where id = v_session_id) < now() - interval '4 hours'
  then
    if v_session_id is not null then
      update public.node_sessions set ended_at = now() where id = v_session_id;
    end if;
    insert into public.node_sessions (node_id) values (p_node_id) returning id into v_session_id;
  end if;

  return v_session_id;
end;
$$;

drop function if exists public.rpc_check_in(text, text, double precision, double precision, double precision, text);
create or replace function public.rpc_check_in(
  p_node_id text,
  p_role text,
  p_lat double precision,
  p_lng double precision,
  p_accuracy double precision,
  p_device_id text
) returns public.check_ins
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid text := public.current_uid();
  v_node public.nodes;
  v_dist double precision;
  v_session uuid;
  v_last_checkin record;
  v_travel_km double precision;
  v_travel_hours double precision;
  v_implied_kmh double precision;
  v_row public.check_ins;
  v_distinct_devices int;
begin
  if v_uid is null then
    raise exception 'unauthenticated' using errcode = '28000';
  end if;
  if not public.is_phone_verified() then
    raise exception 'phone_verification_required' using errcode = 'P0001';
  end if;
  if p_device_id is null or length(p_device_id) < 8 then
    raise exception 'device_fingerprint_required' using errcode = 'P0001';
  end if;
  if p_lat is null or p_lng is null or p_accuracy is null then
    raise exception 'geolocation_required' using errcode = 'P0001';
  end if;
  if p_accuracy > 75 then
    -- GPS reading too coarse to trust for a ~100-150m radius court geofence
    raise exception 'geolocation_too_imprecise' using errcode = 'P0001';
  end if;

  perform public.fn_enforce_rate_limit('checkin:' || v_uid, 5, 300, 60);

  -- device/account fan-out abuse check: one device juggling many accounts
  insert into public.device_fingerprints (device_id, user_id, last_seen)
    values (p_device_id, v_uid, now())
    on conflict (device_id, user_id) do update set last_seen = now();

  select count(distinct user_id) into v_distinct_devices
    from public.device_fingerprints
    where device_id = p_device_id and last_seen > now() - interval '24 hours';

  if v_distinct_devices > 3 then
    update public.device_fingerprints set is_flagged = true where device_id = p_device_id;
    insert into public.anomaly_flags (subject_type, subject_id, rule, details)
      values ('device', p_device_id, 'device_account_fanout',
        jsonb_build_object('distinct_accounts_24h', v_distinct_devices));
    raise exception 'device_flagged_for_review' using errcode = 'P0001';
  end if;

  select * into v_node from public.nodes where id = p_node_id and active;
  if v_node is null then
    raise exception 'unknown_or_inactive_node' using errcode = 'P0001';
  end if;

  v_dist := public.fn_distance_meters(p_lat, p_lng, v_node.lat, v_node.lng);
  if v_dist > (v_node.radius_meters + p_accuracy) then
    raise exception 'outside_node_geofence: %.0fm from %s (limit %sm)',
      v_dist, v_node.name, v_node.radius_meters using errcode = 'P0001';
  end if;

  -- impossible travel: compare to the player's most recent check-in anywhere
  select * into v_last_checkin
    from public.check_ins
    where user_id = v_uid and verified_geofence
    order by created_at desc
    limit 1;

  if v_last_checkin is not null and v_last_checkin.node_id <> p_node_id then
    v_travel_km := public.fn_distance_meters(
      v_last_checkin.lat, v_last_checkin.lng, p_lat, p_lng
    ) / 1000.0;
    v_travel_hours := greatest(
      extract(epoch from (now() - v_last_checkin.created_at)) / 3600.0, 0.0167
    );
    v_implied_kmh := v_travel_km / v_travel_hours;
    if v_implied_kmh > 130 then
      insert into public.anomaly_flags (subject_type, subject_id, rule, details)
        values ('player', v_uid, 'impossible_travel_speed',
          jsonb_build_object('implied_kmh', v_implied_kmh, 'from_node', v_last_checkin.node_id,
                              'to_node', p_node_id));
      raise exception 'impossible_travel_speed: %.0f km/h implied since last check-in', v_implied_kmh
        using errcode = 'P0001';
    end if;
  end if;

  v_session := public.fn_get_or_open_session(p_node_id);

  insert into public.check_ins (node_id, user_id, role, lat, lng, accuracy_meters,
                                 device_id, verified_geofence, session_id)
  values (p_node_id, v_uid, p_role, p_lat, p_lng, p_accuracy, p_device_id, true, v_session)
  on conflict (node_id, user_id) do update
    set lat = excluded.lat, lng = excluded.lng, accuracy_meters = excluded.accuracy_meters,
        device_id = excluded.device_id, verified_geofence = true, session_id = excluded.session_id,
        created_at = now()
  returning * into v_row;

  return v_row;
end;
$$;

create or replace function public.rpc_leave_node(p_node_id text) returns void
language plpgsql security definer set search_path = public as $$
declare
  v_uid text := public.current_uid();
begin
  if v_uid is null then raise exception 'unauthenticated' using errcode = '28000'; end if;
  delete from public.check_ins where node_id = p_node_id and user_id = v_uid;
end;
$$;

-- ---------------------------------------------------------------------------
-- 5. Anomaly flags (shared by check-in, stat-report, and AP-velocity checks)
-- ---------------------------------------------------------------------------
create table if not exists public.anomaly_flags (
  id uuid primary key default gen_random_uuid(),
  subject_type text not null,          -- 'player' | 'device' | 'report'
  subject_id text not null,
  rule text not null,
  details jsonb not null default '{}',
  created_at timestamptz not null default now(),
  resolved boolean not null default false,
  resolved_by text,
  resolved_at timestamptz
);
create index if not exists anomaly_flags_subject_idx on public.anomaly_flags (subject_type, subject_id);

-- ---------------------------------------------------------------------------
-- 6. Match stat reports + peer verification + AP ledger
-- ---------------------------------------------------------------------------
create table if not exists public.match_stat_reports (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.node_sessions(id),
  node_id text not null references public.nodes(id),
  reporter_id text not null,
  subject_player_id text not null,
  stat_line jsonb not null,            -- {points, fgMade, fgAtt, assists, rebounds, ...}
  ap_awarded numeric not null,
  status text not null default 'pending'
    check (status in ('pending', 'peer_verified', 'finalized', 'rejected', 'flagged')),
  created_at timestamptz not null default now(),
  finalized_at timestamptz
);
create index if not exists match_stat_reports_subject_idx on public.match_stat_reports (subject_player_id);
create index if not exists match_stat_reports_session_idx on public.match_stat_reports (session_id);

create table if not exists public.peer_verifications (
  report_id uuid not null references public.match_stat_reports(id) on delete cascade,
  verifier_id text not null,
  decision text not null check (decision in ('confirm', 'dispute')),
  created_at timestamptz not null default now(),
  primary key (report_id, verifier_id)
);

create table if not exists public.player_ap_ledger (
  id uuid primary key default gen_random_uuid(),
  player_id text not null,
  report_id uuid references public.match_stat_reports(id),
  delta numeric not null,
  created_at timestamptz not null default now()
);
create index if not exists player_ap_ledger_player_idx on public.player_ap_ledger (player_id);

create table if not exists public.player_ap_totals (
  player_id text primary key,
  total_ap numeric not null default 0,
  updated_at timestamptz not null default now()
);

-- Count of *distinct, currently-checked-in* players at a node's active session.
create or replace function public.fn_active_peer_count(p_session_id uuid) returns integer
language sql stable as $$
  select count(distinct ci.user_id)::int
  from public.check_ins ci
  where ci.session_id = p_session_id
    and ci.verified_geofence
    and ci.created_at > now() - interval '3 hours';
$$;

drop function if exists public.rpc_submit_match_stat(text, text, jsonb, numeric);
create or replace function public.rpc_submit_match_stat(
  p_node_id text,
  p_subject_player_id text,
  p_stat_line jsonb,
  p_ap_awarded numeric
) returns public.match_stat_reports
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid text := public.current_uid();
  v_session_id uuid;
  v_peer_count int;
  v_reporter_present boolean;
  v_subject_present boolean;
  v_fg_made numeric := coalesce((p_stat_line->>'fgMade')::numeric, 0);
  v_fg_att numeric := coalesce((p_stat_line->>'fgAtt')::numeric, 0);
  v_fg_pct numeric;
  v_recent_ap numeric;
  v_last_report record;
  v_travel_km double precision;
  v_travel_hours double precision;
  v_implied_kmh double precision;
  v_status text := 'pending';
  v_row public.match_stat_reports;
begin
  if v_uid is null then raise exception 'unauthenticated' using errcode = '28000'; end if;
  if not public.is_phone_verified() then
    raise exception 'phone_verification_required' using errcode = 'P0001';
  end if;

  perform public.fn_enforce_rate_limit('stat_submit:' || v_uid, 10, 600, 60);

  if p_ap_awarded <= 0 or p_ap_awarded > 60 then
    raise exception 'ap_out_of_bounds' using errcode = 'P0001';
  end if;

  select id into v_session_id
    from public.node_sessions
    where node_id = p_node_id and ended_at is null
    order by started_at desc limit 1;
  if v_session_id is null then
    raise exception 'no_active_session_for_node' using errcode = 'P0001';
  end if;

  -- REQUIREMENT: 3+ unique, currently-checked-in players at this node/session.
  v_peer_count := public.fn_active_peer_count(v_session_id);
  if v_peer_count < 3 then
    raise exception 'geofence_quorum_not_met: only % players checked in (need 3+)', v_peer_count
      using errcode = 'P0001';
  end if;

  v_reporter_present := exists (
    select 1 from public.check_ins
    where session_id = v_session_id and user_id = v_uid and verified_geofence
  );
  v_subject_present := exists (
    select 1 from public.check_ins
    where session_id = v_session_id and user_id = p_subject_player_id and verified_geofence
  );
  if not v_reporter_present or not v_subject_present then
    raise exception 'reporter_or_subject_not_checked_in' using errcode = 'P0001';
  end if;

  -- ANOMALY: unrealistic shooting percentage
  if v_fg_att >= 5 then
    v_fg_pct := v_fg_made / v_fg_att;
    if v_fg_pct > 0.75 then
      v_status := 'flagged';
      insert into public.anomaly_flags (subject_type, subject_id, rule, details)
        values ('player', p_subject_player_id, 'unrealistic_fg_pct',
          jsonb_build_object('fg_pct', v_fg_pct, 'fg_made', v_fg_made, 'fg_att', v_fg_att));
    end if;
  end if;

  -- ANOMALY: AP velocity — too much AP credited in a short rolling window
  select coalesce(sum(delta), 0) into v_recent_ap
    from public.player_ap_ledger
    where player_id = p_subject_player_id and created_at > now() - interval '60 minutes';
  if v_recent_ap + p_ap_awarded > 100 then
    v_status := 'flagged';
    insert into public.anomaly_flags (subject_type, subject_id, rule, details)
      values ('player', p_subject_player_id, 'ap_velocity_spike',
        jsonb_build_object('recent_ap_60m', v_recent_ap, 'new_ap', p_ap_awarded));
  end if;

  -- ANOMALY: back-to-back games at different nodes faster than physical travel
  select msr.*, ns.node_id as prev_node_id into v_last_report
    from public.match_stat_reports msr
    join public.node_sessions ns on ns.id = msr.session_id
    where msr.subject_player_id = p_subject_player_id
      and msr.status in ('finalized', 'peer_verified', 'pending')
    order by msr.created_at desc limit 1;

  if v_last_report is not null and v_last_report.prev_node_id <> p_node_id then
    select public.fn_distance_meters(n1.lat, n1.lng, n2.lat, n2.lng) / 1000.0
      into v_travel_km
      from public.nodes n1, public.nodes n2
      where n1.id = v_last_report.prev_node_id and n2.id = p_node_id;
    v_travel_hours := greatest(
      extract(epoch from (now() - v_last_report.created_at)) / 3600.0, 0.0167
    );
    v_implied_kmh := v_travel_km / v_travel_hours;
    if v_implied_kmh > 130 then
      v_status := 'flagged';
      insert into public.anomaly_flags (subject_type, subject_id, rule, details)
        values ('player', p_subject_player_id, 'impossible_back_to_back_games',
          jsonb_build_object('implied_kmh', v_implied_kmh, 'prev_node', v_last_report.prev_node_id,
                              'new_node', p_node_id));
    end if;
  end if;

  insert into public.match_stat_reports (session_id, node_id, reporter_id, subject_player_id,
                                          stat_line, ap_awarded, status)
  values (v_session_id, p_node_id, v_uid, p_subject_player_id, p_stat_line, p_ap_awarded, v_status)
  returning * into v_row;

  return v_row;
end;
$$;

drop function if exists public.rpc_confirm_peer_stat(uuid, text);
create or replace function public.rpc_confirm_peer_stat(
  p_report_id uuid,
  p_decision text
) returns public.match_stat_reports
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid text := public.current_uid();
  v_report public.match_stat_reports;
  v_present boolean;
  v_confirms int;
  v_disputes int;
  v_active_peers int;
begin
  if v_uid is null then raise exception 'unauthenticated' using errcode = '28000'; end if;
  if p_decision not in ('confirm', 'dispute') then
    raise exception 'invalid_decision' using errcode = 'P0001';
  end if;

  perform public.fn_enforce_rate_limit('peer_verify:' || v_uid, 20, 600, 30);

  select * into v_report from public.match_stat_reports where id = p_report_id for update;
  if v_report is null then raise exception 'report_not_found'; end if;
  if v_report.status not in ('pending', 'flagged') then
    raise exception 'report_not_open_for_verification';
  end if;

  -- NO self-report sign-off: reporter and subject cannot verify their own report.
  if v_uid = v_report.reporter_id or v_uid = v_report.subject_player_id then
    raise exception 'self_verification_not_allowed' using errcode = 'P0001';
  end if;

  v_present := exists (
    select 1 from public.check_ins
    where session_id = v_report.session_id and user_id = v_uid and verified_geofence
  );
  if not v_present then
    raise exception 'must_be_checked_in_to_verify' using errcode = 'P0001';
  end if;

  insert into public.peer_verifications (report_id, verifier_id, decision)
  values (p_report_id, v_uid, p_decision)
  on conflict (report_id, verifier_id) do update set decision = excluded.decision, created_at = now();

  select count(*) filter (where decision = 'confirm'),
         count(*) filter (where decision = 'dispute')
    into v_confirms, v_disputes
    from public.peer_verifications where report_id = p_report_id;

  v_active_peers := public.fn_active_peer_count(v_report.session_id);

  -- REQUIREMENT: 2+ peer sign-offs AND the 3-player geofence quorum still holds.
  if v_disputes >= 2 then
    update public.match_stat_reports set status = 'rejected' where id = p_report_id
      returning * into v_report;
  elsif v_confirms >= 2 and v_active_peers >= 3 and v_report.status <> 'flagged' then
    update public.match_stat_reports
      set status = 'finalized', finalized_at = now()
      where id = p_report_id
      returning * into v_report;

    insert into public.player_ap_ledger (player_id, report_id, delta)
      values (v_report.subject_player_id, v_report.id, v_report.ap_awarded);

    insert into public.player_ap_totals (player_id, total_ap, updated_at)
      values (v_report.subject_player_id, v_report.ap_awarded, now())
    on conflict (player_id) do update
      set total_ap = public.player_ap_totals.total_ap + v_report.ap_awarded, updated_at = now();
  elsif v_confirms >= 2 and v_report.status = 'flagged' then
    -- Flagged reports need a human, not just peers — leave for admin review.
    null;
  end if;

  return v_report;
end;
$$;

-- Admin-only resolution path for anomaly-flagged reports.
create or replace function public.rpc_admin_resolve_flag(
  p_flag_id uuid, p_approve boolean
) returns void
language plpgsql security definer set search_path = public as $$
declare
  v_uid text := public.current_uid();
begin
  if not exists (select 1 from public.admins where user_id = v_uid) then
    raise exception 'admin_only' using errcode = '42501';
  end if;
  update public.anomaly_flags
    set resolved = true, resolved_by = v_uid, resolved_at = now()
    where id = p_flag_id;
end;
$$;

create table if not exists public.admins (user_id text primary key);

-- ---------------------------------------------------------------------------
-- 7. Community boards / matchday chat — sanitized, rate-limited posting
-- ---------------------------------------------------------------------------
create table if not exists public.board_posts (
  id uuid primary key default gen_random_uuid(),
  board_id text not null,             -- e.g. node id, or 'global'
  channel text not null default 'discussion', -- 'discussion' | 'matchday_chat'
  author_id text not null,
  body text not null,
  created_at timestamptz not null default now(),
  is_deleted boolean not null default false
);
create index if not exists board_posts_board_idx on public.board_posts (board_id, channel, created_at);

-- Strip tags/scripts, collapse whitespace, hard length cap. Defense in depth —
-- the client should also sanitize/escape on render, this just stops storage of
-- payloads designed to break downstream renderers.
create or replace function public.fn_sanitize_text(p_text text, p_max_len int) returns text
language plpgsql immutable as $$
declare
  v text;
begin
  v := regexp_replace(p_text, '<[^>]*>', '', 'g');       -- strip HTML/script tags
  v := regexp_replace(v, '[[:cntrl:]]', ' ', 'g');        -- strip control chars
  v := regexp_replace(v, '\s+', ' ', 'g');                -- collapse whitespace
  v := trim(v);
  if length(v) = 0 then
    raise exception 'message_empty_after_sanitization' using errcode = 'P0001';
  end if;
  if length(v) > p_max_len then
    v := left(v, p_max_len);
  end if;
  return v;
end;
$$;

create or replace function public.rpc_post_message(
  p_board_id text, p_channel text, p_body text
) returns public.board_posts
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid text := public.current_uid();
  v_clean text;
  v_max_len int;
  v_recent_dupe int;
  v_row public.board_posts;
begin
  if v_uid is null then raise exception 'unauthenticated' using errcode = '28000'; end if;
  if p_channel not in ('discussion', 'matchday_chat') then
    raise exception 'invalid_channel' using errcode = 'P0001';
  end if;

  v_max_len := case when p_channel = 'matchday_chat' then 300 else 1500 end;
  v_clean := public.fn_sanitize_text(p_body, v_max_len);

  -- Base cooldown: matchday chat is faster-paced than discussion boards.
  if p_channel = 'matchday_chat' then
    perform public.fn_enforce_rate_limit('chat:' || v_uid, 8, 30, 15);
  else
    perform public.fn_enforce_rate_limit('board:' || v_uid, 5, 60, 30);
  end if;

  -- Repeat/duplicate spam detector: identical body posted twice in 2 minutes
  -- trips the escalating cooldown immediately instead of waiting for volume.
  select count(*) into v_recent_dupe
    from public.board_posts
    where author_id = v_uid and board_id = p_board_id and body = v_clean
      and created_at > now() - interval '2 minutes';
  if v_recent_dupe > 0 then
    perform public.fn_enforce_rate_limit('dupe:' || v_uid, 0, 120, 120);
  end if;

  insert into public.board_posts (board_id, channel, author_id, body)
  values (p_board_id, p_channel, v_uid, v_clean)
  returning * into v_row;

  return v_row;
end;
$$;

-- ---------------------------------------------------------------------------
-- 8. Player discovery / search — rate-limited to prevent scraping & enumeration
-- ---------------------------------------------------------------------------
create or replace function public.rpc_search_players(p_query text)
returns table (player_id text, display_name text, node text, "position" text)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid text := public.current_uid();
begin
  if v_uid is null then raise exception 'unauthenticated' using errcode = '28000'; end if;
  if length(coalesce(p_query, '')) < 2 then
    raise exception 'query_too_short' using errcode = 'P0001';
  end if;

  perform public.fn_enforce_rate_limit('search:' || v_uid, 20, 60, 30);

  return query
    select pd.player_id, pd.display_name, pd.node, pd.position
    from public.player_directory pd
    where pd.display_name ilike '%' || p_query || '%'
    order by similarity(pd.display_name, p_query) desc
    limit 20;
end;
$$;

-- Mirror of Firestore's playerDirectory, kept in sync by a Cloud Function
-- trigger (see functions/src/index.ts::syncPlayerDirectory) so search can be
-- rate-limited server-side instead of the client paging raw Firestore reads.
create table if not exists public.player_directory (
  player_id text primary key,
  display_name text not null,
  node text,
  position text,
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- 9. Lock down direct table access — RPCs are the only writers
-- ---------------------------------------------------------------------------
alter table public.check_ins enable row level security;
alter table public.node_sessions enable row level security;
alter table public.device_fingerprints enable row level security;
alter table public.phone_verifications enable row level security;
alter table public.rate_limit_buckets enable row level security;
alter table public.anomaly_flags enable row level security;
alter table public.match_stat_reports enable row level security;
alter table public.peer_verifications enable row level security;
alter table public.player_ap_ledger enable row level security;
alter table public.player_ap_totals enable row level security;
alter table public.board_posts enable row level security;
alter table public.player_directory enable row level security;
alter table public.nodes enable row level security;
alter table public.admins enable row level security;

-- Drop the old wide-open dry-run policies called out in the audit.
drop policy if exists "check_ins_insert_dry_run" on public.check_ins;
drop policy if exists "check_ins_delete_dry_run" on public.check_ins;
drop policy if exists "check_ins_select_all" on public.check_ins;

-- Read-only, non-sensitive projections for authenticated users; every write
-- path is revoked so only SECURITY DEFINER RPCs (owned by the migration role,
-- which bypasses RLS) can mutate these tables.
create policy "check_ins_select_authenticated" on public.check_ins
  for select to authenticated using (true);

create policy "nodes_select_all" on public.nodes for select to anon, authenticated using (true);

create policy "board_posts_select_authenticated" on public.board_posts
  for select to authenticated using (is_deleted = false);

create policy "match_stat_reports_select_participant" on public.match_stat_reports
  for select to authenticated
  using (
    reporter_id = public.current_uid()
    or subject_player_id = public.current_uid()
    or exists (
      select 1 from public.check_ins
      where session_id = match_stat_reports.session_id and user_id = public.current_uid()
    )
  );

create policy "player_ap_totals_select_all" on public.player_ap_totals
  for select to authenticated using (true);

create policy "player_directory_select_all" on public.player_directory
  for select to anon, authenticated using (true);

revoke insert, update, delete on public.check_ins from anon, authenticated;
revoke insert, update, delete on public.node_sessions from anon, authenticated;
revoke all on public.device_fingerprints from anon, authenticated;
revoke all on public.phone_verifications from anon, authenticated;
revoke all on public.rate_limit_buckets from anon, authenticated;
revoke insert, update, delete on public.anomaly_flags from anon, authenticated;
revoke insert, update, delete on public.match_stat_reports from anon, authenticated;
revoke all on public.peer_verifications from anon, authenticated;
revoke all on public.player_ap_ledger from anon, authenticated;
revoke insert, update, delete on public.player_ap_totals from anon, authenticated;
revoke insert, update, delete on public.board_posts from anon, authenticated;
revoke insert, update, delete on public.player_directory from anon, authenticated;
revoke all on public.admins from anon, authenticated;

grant select on public.check_ins to authenticated;
grant select on public.nodes to anon, authenticated;
grant select on public.board_posts to authenticated;
grant select on public.match_stat_reports to authenticated;
grant select on public.player_ap_totals to authenticated;
grant select on public.player_directory to anon, authenticated;

grant execute on function public.rpc_check_in(text, text, double precision, double precision, double precision, text) to authenticated;
grant execute on function public.rpc_leave_node(text) to authenticated;
grant execute on function public.rpc_submit_match_stat(text, text, jsonb, numeric) to authenticated;
grant execute on function public.rpc_confirm_peer_stat(uuid, text) to authenticated;
grant execute on function public.rpc_admin_resolve_flag(uuid, boolean) to authenticated;
grant execute on function public.rpc_post_message(text, text, text) to authenticated;
grant execute on function public.rpc_search_players(text) to authenticated;

do $$
begin
  alter publication supabase_realtime add table public.check_ins;
exception when duplicate_object then null;
end $$;
do $$
begin
  alter publication supabase_realtime add table public.board_posts;
exception when duplicate_object then null;
end $$;
do $$
begin
  alter publication supabase_realtime add table public.match_stat_reports;
exception when duplicate_object then null;
end $$;
