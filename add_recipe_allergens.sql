-- What a person has checked about the allergens of a recipe. Without a row, the app shows what it finds by itself.
create table public.recipe_allergens(
  recipe_id uuid primary key references public.recipes(id) on delete cascade,
  allergens text[] not null default '{}' check (allergens <@ array['gluten','crust','egg','fish','peanut','soy','milk','nuts','celery','mustard','sesame','sulph','lupin','moll']),
  sum text not null,
  checked_by uuid references auth.users(id) on delete set null default auth.uid(),
  checked_at timestamptz not null default now()
);
alter table public.recipe_allergens enable row level security;
revoke all on public.recipe_allergens from anon;
grant select,insert,update,delete on public.recipe_allergens to authenticated;
create policy "allergens: read with the recipe" on public.recipe_allergens for select to authenticated
  using (exists(select 1 from public.recipes r where r.id=recipe_id));
create policy "allergens: admins and editors add" on public.recipe_allergens for insert to authenticated
  with check (checked_by=(select auth.uid()) and exists(select 1 from public.profiles p where p.id=(select auth.uid()) and p.role in ('admin','editor')) and exists(select 1 from public.recipes r where r.id=recipe_id));
create policy "allergens: admins and editors change" on public.recipe_allergens for update to authenticated
  using (exists(select 1 from public.profiles p where p.id=(select auth.uid()) and p.role in ('admin','editor')) and exists(select 1 from public.recipes r where r.id=recipe_id))
  with check (checked_by=(select auth.uid()) and exists(select 1 from public.profiles p where p.id=(select auth.uid()) and p.role in ('admin','editor')));
create policy "allergens: admins and editors delete" on public.recipe_allergens for delete to authenticated
  using (exists(select 1 from public.profiles p where p.id=(select auth.uid()) and p.role in ('admin','editor')));
