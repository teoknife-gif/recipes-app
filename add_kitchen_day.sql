-- Day lists (what to prepare, what to order) shared by the team, and ingredient prices for admins and editors.
create table public.prep_lists (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  day date not null default current_date,
  created_by uuid default auth.uid() references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);
create table public.prep_items (
  id uuid primary key default gen_random_uuid(),
  list_id uuid not null references public.prep_lists(id) on delete cascade,
  recipe_id uuid references public.recipes(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 300),
  factor numeric not null default 1 check (factor > 0 and factor <= 10000),
  portions numeric check (portions > 0 and portions <= 100000),
  note text check (char_length(note) <= 500),
  who uuid references public.profiles(id) on delete set null,
  done_by uuid references public.profiles(id) on delete set null,
  done_at timestamptz,
  created_by uuid default auth.uid() references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);
create index prep_items_list on public.prep_items(list_id);
create index prep_items_recipe on public.prep_items(recipe_id);
create table public.prep_ticks (
  list_id uuid not null references public.prep_lists(id) on delete cascade,
  key text not null check (char_length(key) between 1 and 200),
  by uuid default auth.uid() references public.profiles(id) on delete set null,
  at timestamptz not null default now(),
  primary key (list_id, key)
);
create table public.ingredient_prices (
  key text not null check (char_length(key) between 1 and 200),
  unit text not null check (char_length(unit) between 1 and 40),
  currency text not null check (currency in ('EUR','USD')),
  price numeric not null check (price >= 0 and price < 1000000),
  updated_by uuid default auth.uid() references public.profiles(id) on delete set null,
  updated_at timestamptz not null default now(),
  primary key (key, unit, currency)
);
alter table public.prep_lists enable row level security;
alter table public.prep_items enable row level security;
alter table public.prep_ticks enable row level security;
alter table public.ingredient_prices enable row level security;
revoke all on public.prep_lists, public.prep_items, public.prep_ticks, public.ingredient_prices from anon, authenticated;
grant select, insert, update, delete on public.prep_lists, public.prep_items, public.prep_ticks, public.ingredient_prices to authenticated;

create policy "prep lists: team reads" on public.prep_lists for select to authenticated using (true);
create policy "prep lists: not viewers add" on public.prep_lists for insert to authenticated with check (created_by = (select auth.uid()) and exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.role <> 'viewer'));
create policy "prep lists: owner, editors, admins change" on public.prep_lists for update to authenticated using (exists (select 1 from public.profiles p where p.id = (select auth.uid()) and (p.role in ('admin','editor') or (p.role <> 'viewer' and prep_lists.created_by = p.id))));
create policy "prep lists: owner, editors, admins delete" on public.prep_lists for delete to authenticated using (exists (select 1 from public.profiles p where p.id = (select auth.uid()) and (p.role in ('admin','editor') or (p.role <> 'viewer' and prep_lists.created_by = p.id))));

create policy "prep items: team reads" on public.prep_items for select to authenticated using (recipe_id is null or exists (select 1 from public.recipes r where r.id = prep_items.recipe_id));
create policy "prep items: not viewers add" on public.prep_items for insert to authenticated with check (created_by = (select auth.uid()) and exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.role <> 'viewer'));
create policy "prep items: not viewers change" on public.prep_items for update to authenticated using (exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.role <> 'viewer'));
create policy "prep items: not viewers delete" on public.prep_items for delete to authenticated using (exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.role <> 'viewer'));

create policy "prep ticks: team reads" on public.prep_ticks for select to authenticated using (true);
create policy "prep ticks: not viewers add" on public.prep_ticks for insert to authenticated with check (by = (select auth.uid()) and exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.role <> 'viewer'));
create policy "prep ticks: not viewers delete" on public.prep_ticks for delete to authenticated using (exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.role <> 'viewer'));

create policy "prices: admins and editors read" on public.ingredient_prices for select to authenticated using (exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.role in ('admin','editor')));
create policy "prices: admins and editors add" on public.ingredient_prices for insert to authenticated with check (updated_by = (select auth.uid()) and exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.role in ('admin','editor')));
create policy "prices: admins and editors change" on public.ingredient_prices for update to authenticated using (exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.role in ('admin','editor'))) with check (updated_by = (select auth.uid()));
create policy "prices: admins and editors delete" on public.ingredient_prices for delete to authenticated using (exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.role in ('admin','editor')));

alter publication supabase_realtime add table public.prep_lists, public.prep_items, public.prep_ticks;
