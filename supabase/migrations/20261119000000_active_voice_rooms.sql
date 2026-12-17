create table if not exists public.active_voice_rooms (
  id uuid primary key default gen_random_uuid(),
  user_id text not null,
  room_name text not null unique,
  title text not null check (char_length(title) between 1 and 120),
  topic text not null check (char_length(topic) between 1 and 60),
  host_name text not null,
  host_avatar_url text,
  is_live boolean not null default true,
  created_at timestamptz not null default now(),
  last_heartbeat_at timestamptz not null default now()
);

create index if not exists active_voice_rooms_live_idx
  on public.active_voice_rooms (last_heartbeat_at desc)
  where is_live = true;

alter table public.active_voice_rooms enable row level security;

revoke all on public.active_voice_rooms from anon, authenticated;
grant select on public.active_voice_rooms to anon, authenticated;

create policy "active_voice_rooms_select_live"
  on public.active_voice_rooms
  for select
  to anon, authenticated
  using (is_live = true and last_heartbeat_at > now() - interval '2 minutes');

do $$
begin
  alter publication supabase_realtime add table public.active_voice_rooms;
exception
  when duplicate_object then null;
end $$;
