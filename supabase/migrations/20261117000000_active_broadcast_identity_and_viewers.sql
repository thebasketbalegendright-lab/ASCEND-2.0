alter table public.active_broadcasts
  add column if not exists user_id text,
  add column if not exists viewer_count integer not null default 0
    check (viewer_count >= 0);
