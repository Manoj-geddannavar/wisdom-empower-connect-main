create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  tag text not null default 'Event',
  image_url text,
  storage_path text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

alter table public.events
  add column if not exists image_url text,
  add column if not exists storage_path text;

grant select on public.events to anon, authenticated;
grant all on public.events to service_role;
grant insert, update, delete on public.events to authenticated;

alter table public.events enable row level security;

drop policy if exists "Events are viewable by everyone" on public.events;
drop policy if exists "Admins can insert events" on public.events;
drop policy if exists "Admins can update events" on public.events;
drop policy if exists "Admins can delete events" on public.events;

create policy "Events are viewable by everyone"
  on public.events for select
  to anon, authenticated
  using (true);

create policy "Admins can insert events"
  on public.events for insert
  to authenticated
  with check (public.has_role(auth.uid(), 'admin'));

create policy "Admins can update events"
  on public.events for update
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));

create policy "Admins can delete events"
  on public.events for delete
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));

notify pgrst, 'reload schema';
