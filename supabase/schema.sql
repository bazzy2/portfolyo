-- ============================================================================
-- Baris Kiymetli Portfolio — Blog & Admin Panel Supabase Schema
-- Run this once in Supabase Dashboard -> SQL Editor -> New Query -> Run
-- ============================================================================

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'built' check (category in ('built', 'planning', 'notes')),
  excerpt text not null default '',
  content text not null default '',
  cover_url text,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Auto-update updated_at on edit
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_posts_updated_at on public.posts;
create trigger trg_posts_updated_at
  before update on public.posts
  for each row execute function public.set_updated_at();

-- Enable Row Level Security
alter table public.posts enable row level security;

-- Explicit table grants for Supabase API roles
grant usage on schema public to anon, authenticated;
grant select on table public.posts to anon;
grant select, insert, update, delete on table public.posts to authenticated;

-- Public visitors can read only published posts
drop policy if exists "Public can read published posts" on public.posts;
create policy "Public can read published posts"
  on public.posts
  for select
  using (published = true);

-- Signed-in admin can read all posts (including drafts)
drop policy if exists "Admin can read all posts" on public.posts;
create policy "Admin can read all posts"
  on public.posts
  for select
  to authenticated
  using (true);

-- Signed-in admin can insert, update, delete
drop policy if exists "Admin can insert posts" on public.posts;
create policy "Admin can insert posts"
  on public.posts
  for insert
  to authenticated
  with check (true);

drop policy if exists "Admin can update posts" on public.posts;
create policy "Admin can update posts"
  on public.posts
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Admin can delete posts" on public.posts;
create policy "Admin can delete posts"
  on public.posts
  for delete
  to authenticated
  using (true);

-- ============================================================================
-- Storage bucket for blog cover images
-- ============================================================================
insert into storage.buckets (id, name, public)
values ('blog-images', 'blog-images', true)
on conflict (id) do nothing;

drop policy if exists "Public can view blog images" on storage.objects;
create policy "Public can view blog images"
  on storage.objects
  for select
  using (bucket_id = 'blog-images');

drop policy if exists "Admin can upload blog images" on storage.objects;
create policy "Admin can upload blog images"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'blog-images');

drop policy if exists "Admin can delete blog images" on storage.objects;
create policy "Admin can delete blog images"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'blog-images');
