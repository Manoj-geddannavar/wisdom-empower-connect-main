alter table public.courses
  add column if not exists outcomes jsonb not null default '[]'::jsonb,
  add column if not exists syllabus jsonb not null default '[]'::jsonb,
  add column if not exists schedule jsonb not null default '[]'::jsonb;
