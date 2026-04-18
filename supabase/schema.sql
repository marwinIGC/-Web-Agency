create extension if not exists "pgcrypto";

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  source text not null check (source in ('project_request', 'contact')),
  name text not null,
  business_name text,
  phone text not null,
  email text not null,
  service_type text,
  package_name text,
  timeline text,
  budget text,
  features text[],
  project_details text not null,
  need_admin_dashboard boolean,
  need_booking_system boolean,
  status text not null default 'new' check (status in ('new', 'contacted', 'proposal_sent', 'closed'))
);

alter table public.leads enable row level security;

create policy "Service role only"
on public.leads
for all
using (auth.role() = 'service_role')
with check (auth.role() = 'service_role');
