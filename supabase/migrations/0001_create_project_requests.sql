create table if not exists public.project_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 100),
  email text not null check (char_length(email) <= 160),
  phone text not null check (char_length(phone) between 7 and 25),
  project_type text not null,
  description text not null check (char_length(description) between 10 and 4000),
  ip_address text,
  user_agent text,
  created_at timestamptz not null default now()
);

create index if not exists idx_project_requests_ip_created_at
  on public.project_requests (ip_address, created_at desc);

-- Keep Row Level Security enabled with NO public policies.
-- Only the Edge Function using the service role / secret key can insert or read rows.
alter table public.project_requests enable row level security;
