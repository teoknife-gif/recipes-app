-- Notifications: what each person wants to be told about, how far they have read,
-- and a push when someone adds a recipe. Applied to the project on 2026-12-28.
create table if not exists public.user_settings (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  push_team boolean not null default true,
  push_dm boolean not null default true,
  push_recipes boolean not null default false,
  push_presence boolean not null default true,
  team_read_at timestamptz not null default now(),
  news_read_at timestamptz not null default now()
);
alter table public.user_settings enable row level security;
revoke all on public.user_settings from anon;
grant select, insert, update on public.user_settings to authenticated;
grant all on public.user_settings to service_role;
drop policy if exists "user_settings: read own" on public.user_settings;
create policy "user_settings: read own" on public.user_settings for select to authenticated using (user_id = (select auth.uid()));
drop policy if exists "user_settings: insert own" on public.user_settings;
create policy "user_settings: insert own" on public.user_settings for insert to authenticated with check (user_id = (select auth.uid()));
drop policy if exists "user_settings: update own" on public.user_settings;
create policy "user_settings: update own" on public.user_settings for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- the person who receives a private message may only mark it read, not change its words
revoke update on public.dm_messages from anon, authenticated;
grant update (read_at) on public.dm_messages to authenticated;

drop trigger if exists trg_notify_push_recipes on public.recipes;
create trigger trg_notify_push_recipes after insert on public.recipes
  for each row when (new.added_by is not null and not new.seed)
  execute function public.notify_push_on_message();
