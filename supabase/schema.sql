-- Wedding Invitation Guestbook ("Sổ Lưu Bút") Schema
-- Run this script once in your Supabase project's SQL Editor.

create table if not exists public.wishes (
  id uuid primary key default gen_random_uuid(),
  guest_name text not null check (char_length(trim(guest_name)) between 1 and 60),
  message text not null check (char_length(trim(message)) between 2 and 500),
  created_at timestamptz not null default now()
);

create index if not exists wishes_created_at_desc_idx
  on public.wishes (created_at desc);

alter table public.wishes enable row level security;

-- Public read access for all wedding guests
drop policy if exists "Anyone can read wishes" on public.wishes;
create policy "Anyone can read wishes"
  on public.wishes
  for select
  using (true);

-- Public insert-only access with server-side length enforcement
-- (No UPDATE/DELETE policies for anon role; moderate via Supabase Table Editor)
drop policy if exists "Anyone can insert valid wish" on public.wishes;
create policy "Anyone can insert valid wish"
  on public.wishes
  for insert
  with check (
    char_length(trim(guest_name)) between 1 and 60
    and char_length(trim(message)) between 2 and 500
  );
