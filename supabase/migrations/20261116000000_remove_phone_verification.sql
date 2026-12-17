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
  if p_device_id is null or length(p_device_id) < 8 then
    raise exception 'device_fingerprint_required' using errcode = 'P0001';
  end if;
  if p_lat is null or p_lng is null or p_accuracy is null then
    raise exception 'geolocation_required' using errcode = 'P0001';
  end if;
  if p_accuracy > 75 then
    raise exception 'geolocation_too_imprecise' using errcode = 'P0001';
  end if;

  perform public.fn_enforce_rate_limit('checkin:' || v_uid, 5, 300, 60);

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

  if v_fg_att >= 5 then
    v_fg_pct := v_fg_made / v_fg_att;
    if v_fg_pct > 0.75 then
      v_status := 'flagged';
      insert into public.anomaly_flags (subject_type, subject_id, rule, details)
        values ('player', p_subject_player_id, 'unrealistic_fg_pct',
          jsonb_build_object('fg_pct', v_fg_pct, 'fg_made', v_fg_made, 'fg_att', v_fg_att));
    end if;
  end if;

  select coalesce(sum(delta), 0) into v_recent_ap
    from public.player_ap_ledger
    where player_id = p_subject_player_id and created_at > now() - interval '60 minutes';
  if v_recent_ap + p_ap_awarded > 100 then
    v_status := 'flagged';
    insert into public.anomaly_flags (subject_type, subject_id, rule, details)
      values ('player', p_subject_player_id, 'ap_velocity_spike',
        jsonb_build_object('recent_ap_60m', v_recent_ap, 'new_ap', p_ap_awarded));
  end if;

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

drop function if exists public.is_phone_verified();
drop table if exists public.phone_verifications;
