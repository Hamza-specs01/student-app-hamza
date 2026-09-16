-- Run this in Supabase Dashboard -> SQL Editor -> New query -> Run

create table if not exists students (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  roll_number text not null,
  email text,
  class text,
  phone text,
  created_at timestamp with time zone default now()
);

-- Enable Row Level Security
alter table students enable row level security;

-- Allow anyone with the anon key to read/write (fine for a class assignment).
-- For a real production app you would restrict this with auth-based policies.
create policy "Allow all access to students"
  on students
  for all
  using (true)
  with check (true);
