-- Leads from /churches (Church Partnerships): the qualification form and the Blueprint training
-- registration. Written and read only with the service role key (RLS on, no policies).
create table if not exists public.church_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  kind text not null check (kind in ('strategy', 'training')),
  name text not null,
  email text not null,
  church_name text,
  church_website text,
  role text,
  preachers text,
  challenge text,
  investment text,
  partnership text,
  outcome text check (outcome in ('book', 'nurture', 'individual', 'training')),
  marketing_consent boolean not null default false,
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

create index if not exists church_leads_email_idx on public.church_leads (email, created_at desc);

alter table public.church_leads enable row level security;
revoke all on public.church_leads from anon, authenticated;
