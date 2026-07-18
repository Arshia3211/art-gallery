-- LUMEN Gallery — Supabase schema
-- Run this in the Supabase SQL editor (Project > SQL Editor > New query).

create table if not exists categories (
  id text primary key,
  label text not null
);

create table if not exists artists (
  id serial primary key,
  name text not null,
  country text not null,
  avatar text not null,
  bio text not null,
  artworks integer not null default 0
);

create table if not exists artworks (
  id serial primary key,
  title text not null,
  artist text not null,
  category text not null references categories(id),
  year integer not null,
  image text not null,
  description text not null,
  likes integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists testimonials (
  id serial primary key,
  name text not null,
  role text not null,
  photo text not null,
  review text not null,
  rating integer not null check (rating between 1 and 5)
);

create table if not exists faqs (
  id serial primary key,
  question text not null,
  answer text not null
);

-- Row Level Security: the frontend never talks to Supabase directly (the
-- NestJS API does, using the service_role key which bypasses RLS). These
-- policies only matter if you later call Supabase directly with the anon key.
alter table categories enable row level security;
alter table artists enable row level security;
alter table artworks enable row level security;
alter table testimonials enable row level security;
alter table faqs enable row level security;

create policy "Public read access" on categories for select using (true);
create policy "Public read access" on artists for select using (true);
create policy "Public read access" on artworks for select using (true);
create policy "Public read access" on testimonials for select using (true);
create policy "Public read access" on faqs for select using (true);
