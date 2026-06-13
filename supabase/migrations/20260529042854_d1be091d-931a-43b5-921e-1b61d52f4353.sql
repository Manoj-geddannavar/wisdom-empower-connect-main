
-- Roles
create type public.app_role as enum ('admin', 'user');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);

grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;

alter table public.user_roles enable row level security;

create policy "Users can view own roles"
  on public.user_roles for select
  to authenticated
  using (user_id = auth.uid());

-- Security definer role check
create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

-- Auto-grant admin role to the first signup
create or replace function public.handle_first_user_admin()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  if not exists (select 1 from public.user_roles where role = 'admin') then
    insert into public.user_roles (user_id, role) values (new.id, 'admin');
  else
    insert into public.user_roles (user_id, role) values (new.id, 'user');
  end if;
  return new;
end;
$$;

create trigger on_auth_user_created_assign_role
after insert on auth.users
for each row execute function public.handle_first_user_admin();

-- Courses (admin-managed, in addition to built-in courses)
create table public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  tagline text not null,
  icon text not null default 'Briefcase',
  duration text not null default '4 Weeks',
  mode text not null default 'Online & Offline',
  level text not null default 'All Levels',
  certificate boolean not null default true,
  overview text not null default '',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

grant select on public.courses to anon, authenticated;
grant all on public.courses to service_role;
grant insert, update, delete on public.courses to authenticated;

alter table public.courses enable row level security;

create policy "Courses are viewable by everyone"
  on public.courses for select
  to anon, authenticated
  using (true);

create policy "Admins can insert courses"
  on public.courses for insert
  to authenticated
  with check (public.has_role(auth.uid(), 'admin'));

create policy "Admins can update courses"
  on public.courses for update
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));

create policy "Admins can delete courses"
  on public.courses for delete
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));

-- Gallery images
create table public.gallery_images (
  id uuid primary key default gen_random_uuid(),
  image_url text not null,
  caption text,
  storage_path text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

grant select on public.gallery_images to anon, authenticated;
grant all on public.gallery_images to service_role;
grant insert, update, delete on public.gallery_images to authenticated;

alter table public.gallery_images enable row level security;

create policy "Gallery viewable by everyone"
  on public.gallery_images for select
  to anon, authenticated
  using (true);

create policy "Admins can insert gallery"
  on public.gallery_images for insert
  to authenticated
  with check (public.has_role(auth.uid(), 'admin'));

create policy "Admins can update gallery"
  on public.gallery_images for update
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));

create policy "Admins can delete gallery"
  on public.gallery_images for delete
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));

-- Public gallery storage bucket
insert into storage.buckets (id, name, public) values ('gallery', 'gallery', true)
on conflict (id) do nothing;

create policy "Gallery images public read"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'gallery');

create policy "Admins can upload gallery images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'gallery' and public.has_role(auth.uid(), 'admin'));

create policy "Admins can update gallery images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'gallery' and public.has_role(auth.uid(), 'admin'));

create policy "Admins can delete gallery images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'gallery' and public.has_role(auth.uid(), 'admin'));
