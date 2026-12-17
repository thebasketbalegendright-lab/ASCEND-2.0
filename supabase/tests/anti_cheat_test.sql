-- UBA anti-cheat regression tests.
--
-- Run only against an isolated database after applying:
--   supabase/migrations/20260911000000_create_check_ins.sql
--   supabase/migrations/20260917000000_anti_cheat_hardening.sql
--
-- This file deliberately runs in one transaction and rolls everything back.
\set ON_ERROR_STOP on
begin;

create or replace function pg_temp.expect_error(p_label text, p_sql text, p_message text)
returns void
language plpgsql as $$
declare
  v_error text;
begin
  begin
    execute p_sql;
  exception when others then
    v_error := sqlerrm;
  end;
  if v_error is null then
    raise exception '%: expected an error containing "%", but statement succeeded', p_label, p_message;
  end if;
  if position(p_message in v_error) = 0 then
    raise exception '%: got unexpected error: %', p_label, v_error;
  end if;
end;
$$;

create or replace function pg_temp.expect_true(p_label text, p_value boolean)
returns void
language plpgsql as $$
begin
  if not coalesce(p_value, false) then
    raise exception '%: assertion failed', p_label;
  end if;
end;
$$;

-- The setup portion intentionally uses the migration owner/superuser. Client
-- roles must not be able to create trusted presence or report fixtures.
do $$
declare
  v_session uuid;
begin
  insert into public.nodes (id, name, lat, lng, radius_meters, active)
  values
    ('test-node-a', 'Test Node A', 26.3184, -80.1000, 120, true),
    ('test-node-b', 'Test Node B', 25.7617, -80.1918, 150, true)
  on conflict (id) do update set lat = excluded.lat, lng = excluded.lng,
    radius_meters = excluded.radius_meters, active = true;

  v_session := public.fn_get_or_open_session('test-node-a');
  perform v_session;
end;
$$;

-- No client can spoof another identity or write directly to trusted tables.
set local role authenticated;
select set_config(
  'request.jwt.claims',
  '{"sub":"anti-cheat-u1","device_id":"test-device-u1","role":"ascender"}',
  true
);
select set_config('request.jwt.claim.sub', 'anti-cheat-u1', true);

select pg_temp.expect_error(
  'direct check-in insert is denied',
  $sql$insert into public.check_ins (node_id, user_id, role, lat, lng, accuracy_meters, device_id)
       values ('test-node-a', 'spoofed-user', 'player', 26.3184, -80.1000, 5, 'spoof-device')$sql$,
  'permission denied'
);
select pg_temp.expect_error(
  'direct report insert is denied',
  $sql$insert into public.match_stat_reports
       (session_id, node_id, reporter_id, subject_player_id, stat_line, ap_awarded)
       values (gen_random_uuid(), 'test-node-a', 'spoofed-user', 'anti-cheat-u1', '{}', 10)$sql$,
  'permission denied'
);

-- A verified caller can only create a presence record through the RPC, which
-- derives user_id from the JWT rather than trusting the caller's parameter.
select pg_temp.expect_error(
  'out-of-radius GPS is rejected',
  $sql$select public.rpc_check_in('test-node-a', 'player', 26.40, -80.10, 5, 'test-device-u1')$sql$,
  'outside_node_geofence'
);
select pg_temp.expect_error(
  'inaccurate GPS is rejected',
  $sql$select public.rpc_check_in('test-node-a', 'player', 26.3184, -80.1000, 76, 'test-device-u1')$sql$,
  'geolocation_too_imprecise'
);
select public.rpc_check_in('test-node-a', 'player', 26.3184, -80.1000, 5, 'test-device-u1');

-- Move the same verified identity to a distant node immediately: the
-- minimum travel interval in the RPC makes this an impossible trip.
select pg_temp.expect_error(
  'impossible travel is rejected',
  $sql$select public.rpc_check_in('test-node-b', 'player', 25.7617, -80.1918, 5, 'test-device-u1')$sql$,
  'impossible_travel_speed'
);

-- One checked-in player is not enough to submit a report.
select pg_temp.expect_error(
  'three-player geofence quorum is required',
  $sql$select public.rpc_submit_match_stat(
    'test-node-a', 'anti-cheat-u1', '{"points":2,"fgMade":1,"fgAtt":1}', 5
  )$sql$,
  'geofence_quorum_not_met'
);

-- Establish a four-player quorum at node A using the protected RPC.
select set_config(
  'request.jwt.claims',
  '{"sub":"anti-cheat-u2","device_id":"test-device-u2","role":"ascender"}',
  true
);
select set_config('request.jwt.claim.sub', 'anti-cheat-u2', true);
select public.rpc_check_in('test-node-a', 'player', 26.3184, -80.1000, 5, 'test-device-u2');
select set_config(
  'request.jwt.claims',
  '{"sub":"anti-cheat-u3","device_id":"test-device-u3","role":"ascender"}',
  true
);
select set_config('request.jwt.claim.sub', 'anti-cheat-u3', true);
select public.rpc_check_in('test-node-a', 'player', 26.3184, -80.1000, 5, 'test-device-u3');
select set_config(
  'request.jwt.claims',
  '{"sub":"anti-cheat-u4","device_id":"test-device-u4","role":"ascender"}',
  true
);
select set_config('request.jwt.claim.sub', 'anti-cheat-u4', true);
select public.rpc_check_in('test-node-a', 'player', 26.3184, -80.1000, 5, 'test-device-u4');

-- The report API rejects AP outside the documented 1..60 range.
select set_config(
  'request.jwt.claims',
  '{"sub":"anti-cheat-u1","device_id":"test-device-u1","role":"ascender"}',
  true
);
select set_config('request.jwt.claim.sub', 'anti-cheat-u1', true);
select pg_temp.expect_error(
  'AP lower bound is enforced',
  $sql$select public.rpc_submit_match_stat('test-node-a', 'anti-cheat-u2', '{"points":2}', 0)$sql$,
  'ap_out_of_bounds'
);
select pg_temp.expect_error(
  'AP upper bound is enforced',
  $sql$select public.rpc_submit_match_stat('test-node-a', 'anti-cheat-u2', '{"points":2}', 61)$sql$,
  'ap_out_of_bounds'
);

-- A valid verified report succeeds and is identity-bound to u1.
select public.rpc_submit_match_stat(
  'test-node-a', 'anti-cheat-u2', '{"points":10,"fgMade":3,"fgAtt":5}', 10
);
select pg_temp.expect_true(
  'an unconfirmed report does not credit AP',
  not exists (select 1 from public.player_ap_totals where player_id = 'anti-cheat-u2')
);

-- The reporter and subject cannot sign off their own report.
do $$
declare
  v_report uuid;
begin
  select id into v_report from public.match_stat_reports
    where reporter_id = 'anti-cheat-u1' order by created_at desc limit 1;
  perform set_config(
    'request.jwt.claims',
    '{"sub":"anti-cheat-u1","device_id":"test-device-u1"}',
    true
  );
  perform set_config('request.jwt.claim.sub', 'anti-cheat-u1', true);
  perform pg_temp.expect_error(
    'reporter self-confirmation is rejected',
    format('select public.rpc_confirm_peer_stat(%L, %L)', v_report, 'confirm'),
    'self_verification_not_allowed'
  );
  perform set_config(
    'request.jwt.claims',
    '{"sub":"anti-cheat-u2","device_id":"test-device-u2"}',
    true
  );
  perform set_config('request.jwt.claim.sub', 'anti-cheat-u2', true);
  perform pg_temp.expect_error(
    'subject self-confirmation is rejected',
    format('select public.rpc_confirm_peer_stat(%L, %L)', v_report, 'confirm'),
    'self_verification_not_allowed'
  );
end;
$$;

-- Two independent, checked-in peers can finalize an unflagged report.
select set_config(
  'request.jwt.claims',
  '{"sub":"anti-cheat-u3","device_id":"test-device-u3"}',
  true
);
select set_config('request.jwt.claim.sub', 'anti-cheat-u3', true);
select public.rpc_confirm_peer_stat(
  (select id from public.match_stat_reports
    where reporter_id = 'anti-cheat-u1' and subject_player_id = 'anti-cheat-u2'
    order by created_at desc limit 1),
  'confirm'
);
select pg_temp.expect_true(
  'one peer confirmation does not credit AP',
  not exists (select 1 from public.player_ap_totals where player_id = 'anti-cheat-u2')
);
select set_config(
  'request.jwt.claims',
  '{"sub":"anti-cheat-u4","device_id":"test-device-u4"}',
  true
);
select set_config('request.jwt.claim.sub', 'anti-cheat-u4', true);
select public.rpc_confirm_peer_stat(
  (select id from public.match_stat_reports
    where reporter_id = 'anti-cheat-u1' and subject_player_id = 'anti-cheat-u2'
    order by created_at desc limit 1),
  'confirm'
);
select pg_temp.expect_true(
  'two peer confirmations finalize a verified report',
  (select status = 'finalized'
   from public.match_stat_reports
   where reporter_id = 'anti-cheat-u1' and subject_player_id = 'anti-cheat-u2'
   order by created_at desc limit 1)
);
select pg_temp.expect_true(
  'finalized report credits the expected AP total',
  (select total_ap = 10 from public.player_ap_totals where player_id = 'anti-cheat-u2')
);

-- AP velocity above 100 in the rolling hour is flagged and cannot silently
-- finalize, even when the report itself is otherwise valid.
reset role;
insert into public.player_ap_ledger (player_id, delta)
values ('anti-cheat-u2', 95);
set local role authenticated;
select set_config(
  'request.jwt.claims',
  '{"sub":"anti-cheat-u1","device_id":"test-device-u1"}',
  true
);
select set_config('request.jwt.claim.sub', 'anti-cheat-u1', true);
do $$
declare
  v_status text;
begin
  select status into v_status
  from public.rpc_submit_match_stat(
    'test-node-a', 'anti-cheat-u2', '{"points":10,"fgMade":3,"fgAtt":5}', 10
  );
  perform pg_temp.expect_true('AP velocity report is flagged', v_status = 'flagged');
end;
$$;

rollback;