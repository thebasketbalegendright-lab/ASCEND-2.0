create extension if not exists pgcrypto;

create table if not exists public.check_ins (
  id uuid primary key default gen_random_uuid(),
  node_id text not null,
  user_id text not null,
  role text not null check (role in ('fan', 'player')),
  created_at timestamptz not null default now()
);

-- Preserve and upgrade older check_ins tables that predate the Court Lobby
-- realtime schema instead of dropping their data.
alter table public.check_ins add column if not exists node_id text;
alter table public.check_ins add column if not exists user_id text;
alter table public.check_ins add column if not exists role text;

update public.check_ins set node_id = 'centura-parc' where node_id is null;
update public.check_ins
  set user_id = coalesce(player_name, 'legacy-' || id::text)
  where user_id is null;
update public.check_ins set role = 'player' where role is null;

alter table public.check_ins alter column node_id set not null;
alter table public.check_ins alter column user_id set not null;
alter table public.check_ins alter column role set not null;
alter table public.check_ins alter column role set default 'player';

do $$
begin
  if exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'check_ins'
      and column_name = 'player_name'
  ) then
    alter table public.check_ins alter column player_name drop not null;
  end if;
end $$;

do $$
begin
  alter table public.check_ins
    add constraint check_ins_role_check check (role in ('fan', 'player'));
exception
  when duplicate_object then null;
end $$;

create index if not exists check_ins_node_created_at_idx
  on public.check_ins (node_id, created_at);

create unique index if not exists check_ins_node_user_unique
  on public.check_ins (node_id, user_id);

alter table public.check_ins enable row level security;

drop policy if exists "check_ins_select_all" on public.check_ins;
create policy "check_ins_select_all"
  on public.check_ins
  for select
  to anon, authenticated
  using (true);

-- TEMPORARY DRY-RUN POLICY: replace after the Friday test with authenticated
-- inserts backed by a Supabase session or a verified Firebase-token bridge.
drop policy if exists "check_ins_insert_dry_run" on public.check_ins;
create policy "check_ins_insert_dry_run"
  on public.check_ins
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists "check_ins_delete_dry_run" on public.check_ins;
create policy "check_ins_delete_dry_run"
  on public.check_ins
  for delete
  to anon, authenticated
  using (true);

do $$
begin
  alter publication supabase_realtime add table public.check_ins;
exception
  when duplicate_object then null;
end $$;