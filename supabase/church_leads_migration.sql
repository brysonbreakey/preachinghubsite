-- Leads from /churches (Church Partnerships): the strategy session form.
-- Written and read only with the service role key (RLS on, no policies).
create table if not exists public.church_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text not null,
  church_name text,
  church_website text,
  role text,
  preachers text,
  attendance text,
  challenge text,
  investment text,
  partnership text,
  outcome text check (outcome in ('book', 'nurture', 'individual')),
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_term text,
  utm_content text,
  referrer text,
  landing_page text,
  posthog_distinct_id text,
  booked_at timestamptz
);

-- Added for /workshop; safe to run again on an existing table.
alter table public.church_leads add column if not exists attendance text;

create index if not exists church_leads_email_idx on public.church_leads (email, created_at desc);

alter table public.church_leads enable row level security;
revoke all on public.church_leads from anon, authenticated;
