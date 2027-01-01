-- New people wait until the admin lets them in, and each person's notifications come in their language.
-- Everyone who was a member before this stays in.
alter table public.profiles add column if not exists approved_at timestamptz;
update public.profiles set approved_at = now() where approved_at is null;
alter table public.user_settings add column if not exists lang text check (lang in ('el','en','fr','sr','ja','es'));

-- every table already refuses a blocked person; someone waiting is refused in the same way
create or replace function private.is_blocked() returns boolean language sql stable security definer set search_path to '' as $$
  select coalesce((select p.blocked_at is not null or p.approved_at is null from public.profiles p where p.id = auth.uid()), true) $$;
create or replace function private.is_barred() returns boolean language sql stable security definer set search_path to '' as $$
  select coalesce((select p.blocked_at is not null from public.profiles p where p.id = auth.uid()), true) $$;
revoke all on function private.is_barred() from public;
grant execute on function private.is_barred() to authenticated;
-- someone waiting may still write their own name, so that the admin knows who it is
drop policy if exists "blocked change nothing" on public.profiles;
create policy "blocked change nothing" on public.profiles as restrictive for update to authenticated using (not private.is_barred());

create or replace function private.guard_approval() returns trigger language plpgsql security definer set search_path to '' as $$
begin
  if auth.uid() is not null and not private.is_admin() then
    new.approved_at := old.approved_at;
    new.email := old.email;
    if old.approved_at is null then
      new.last_seen := old.last_seen;
      new.avatar_url := old.avatar_url;
      new.nickname := coalesce(old.nickname, left(new.nickname, 40));
    end if;
  end if;
  return new;
end $$;
drop trigger if exists guard_approval on public.profiles;
create trigger guard_approval before update on public.profiles for each row execute function private.guard_approval();

create or replace function public.member_approve(who uuid) returns timestamptz language plpgsql security definer set search_path to '' as $$
declare at timestamptz;
begin
  if not private.is_admin() then raise exception 'not allowed' using errcode = '42501'; end if;
  update public.profiles set approved_at = coalesce(approved_at, now()) where id = who and blocked_at is null returning approved_at into at;
  if not found then raise exception 'no such member' using errcode = 'P0002'; end if;
  return at;
end $$;
revoke all on function public.member_approve(uuid) from public, anon;
grant execute on function public.member_approve(uuid) to authenticated;

-- tell the admin once, when the new person has written their name
drop trigger if exists trg_notify_push_waiting on public.profiles;
create trigger trg_notify_push_waiting after update of nickname on public.profiles for each row
  when (old.nickname is null and new.nickname is not null and new.approved_at is null and new.blocked_at is null)
  execute function public.notify_push_on_message();
