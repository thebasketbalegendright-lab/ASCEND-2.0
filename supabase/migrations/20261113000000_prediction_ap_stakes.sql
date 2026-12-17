create table if not exists public.prediction_ap_stakes (
  request_id uuid primary key,
  profile_id uuid not null references public.profiles(id),
  prediction_key text not null check (prediction_key = 'centura-ranked-run-to-21'),
  outcome_id text not null check (outcome_id in ('blue', 'black')),
  points_staked integer not null check (points_staked between 1 and 250),
  created_at timestamptz not null default now(),
  unique (profile_id, prediction_key)
);

alter table public.prediction_ap_stakes enable row level security;
revoke all on public.prediction_ap_stakes from public, anon, authenticated;

create or replace function public.stake_prediction_ap(
  p_request_id uuid,
  p_prediction_key text,
  p_outcome_id text,
  p_amount integer
) returns integer
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_profile_id uuid;
  v_balance integer;
  v_existing public.prediction_ap_stakes%rowtype;
begin
  if public.current_uid() is null then
    raise exception 'authentication_required' using errcode = '28000';
  end if;
  if p_request_id is null
    or p_prediction_key is distinct from 'centura-ranked-run-to-21'
    or p_outcome_id is distinct from 'blue' and p_outcome_id is distinct from 'black'
    or p_amount is null
    or p_amount < 1
    or p_amount > 250 then
    raise exception 'invalid_prediction_stake' using errcode = 'P0001';
  end if;

  v_profile_id := public.current_profile_id();
  if v_profile_id is null then
    raise exception 'profile_not_found' using errcode = 'P0001';
  end if;

  select p.ap_balance
  into v_balance
  from public.profiles p
  where p.id = v_profile_id
  for update;
  if not found then
    raise exception 'profile_not_found' using errcode = 'P0001';
  end if;

  select *
  into v_existing
  from public.prediction_ap_stakes s
  where s.request_id = p_request_id;
  if found then
    if v_existing.profile_id = v_profile_id
      and v_existing.prediction_key = p_prediction_key
      and v_existing.outcome_id = p_outcome_id
      and v_existing.points_staked = p_amount then
      return v_balance;
    end if;
    raise exception 'prediction_request_conflict' using errcode = 'P0001';
  end if;

  if exists (
    select 1
    from public.prediction_ap_stakes s
    where s.profile_id = v_profile_id
      and s.prediction_key = p_prediction_key
  ) then
    raise exception 'prediction_already_locked' using errcode = 'P0001';
  end if;
  if v_balance < p_amount then
    raise exception 'insufficient_ap_balance' using errcode = 'P0001';
  end if;

  update public.profiles p
  set ap_balance = p.ap_balance - p_amount
  where p.id = v_profile_id
    and p.ap_balance >= p_amount
  returning p.ap_balance into v_balance;
  if not found then
    raise exception 'insufficient_ap_balance' using errcode = 'P0001';
  end if;

  insert into public.prediction_ap_stakes (
    request_id,
    profile_id,
    prediction_key,
    outcome_id,
    points_staked
  ) values (
    p_request_id,
    v_profile_id,
    p_prediction_key,
    p_outcome_id,
    p_amount
  );

  return v_balance;
end;
$$;

revoke all on function public.stake_prediction_ap(uuid, text, text, integer) from public, anon;
grant execute on function public.stake_prediction_ap(uuid, text, text, integer) to authenticated;
