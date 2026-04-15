create extension if not exists pgcrypto;

create table if not exists public.tickets (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  description text not null,
  category text not null default 'PROCESSING',
  ai_reply text,
  confidence float,
  status text not null default 'OPEN',
  created_at timestamptz not null default now()
);

alter table public.tickets enable row level security;

drop policy if exists "Allow demo reads" on public.tickets;
create policy "Allow demo reads"
on public.tickets
for select
using (true);

drop policy if exists "Allow demo inserts" on public.tickets;
create policy "Allow demo inserts"
on public.tickets
for insert
with check (true);

drop policy if exists "Allow demo updates" on public.tickets;
create policy "Allow demo updates"
on public.tickets
for update
using (true)
with check (true);
