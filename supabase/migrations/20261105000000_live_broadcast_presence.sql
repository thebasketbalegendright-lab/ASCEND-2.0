create table if not exists public.active_broadcasts (
  room_name text primary key,
  title text not null,
  is_live boolean not null default false,
  created_at timestamptz not null default now()
);

create unique index if not exists active_broadcasts_room_name_unique
  on public.active_broadcasts (room_name);

alter table public.active_broadcasts enable row level security;

revoke all on public.active_broadcasts from anon, authenticated;
grant select on public.active_broadcasts to anon, authenticated;
grant insert, update on public.active_broadcasts to authenticated;

drop policy if exists "active_broadcasts_public_read" on public.active_broadcasts;
create policy "active_broadcasts_public_read"
  on public.active_broadcasts for select to anon, authenticated
  using (true);

drop policy if exists "active_broadcasts_player_insert" on public.active_broadcasts;
create policy "active_broadcasts_player_insert"
  on public.active_broadcasts for insert to authenticated
  with check (
    exists (
      select 1
      from public.profiles p
      where p.id = public.current_profile_id()
        and p.role = 'player'
    )
  );

drop policy if exists "active_broadcasts_player_update" on public.active_broadcasts;
create policy "active_broadcasts_player_update"
  on public.active_broadcasts for update to authenticated
  using (
    exists (
      select 1
      from public.profiles p
      where p.id = public.current_profile_id()
        and p.role = 'player'
    )
  )
  with check (
    exists (
      select 1
      from public.profiles p
      where p.id = public.current_profile_id()
        and p.role = 'player'
    )
  );

do $$
begin
  alter publication supabase_realtime add table public.active_broadcasts;
exception
  when duplicate_object then null;
end $$;
