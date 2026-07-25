# Supabase Schema

Run this in Supabase SQL Editor after reviewing names.

```sql
create extension if not exists "uuid-ossp";

create table public.admin_users (
  id uuid primary key default uuid_generate_v4(),
  email text not null unique,
  role text not null default 'admin',
  created_at timestamptz not null default now()
);

create table public.vendor_applications (
  id uuid primary key default uuid_generate_v4(),
  business_name text not null,
  contact_name text not null,
  email text not null,
  phone text,
  vendor_type text not null,
  cuisine_category text,
  menu_products text,
  needs_electricity boolean default false,
  needs_tent boolean default false,
  is_food_truck boolean default false,
  permit_notes text,
  insurance_notes text,
  notes text,
  status text not null default 'new',
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.performance_applications (
  id uuid primary key default uuid_generate_v4(),
  group_name text not null,
  contact_name text not null,
  email text not null,
  phone text,
  performance_type text not null,          -- classification(s), comma-joined
  performance_title text,
  performance_description text,
  duration text,                           -- mm:ss, no longer than 5:30
  performer_count integer,
  performed_before text,
  age_range text,
  equipment_needs text,
  preferred_time_first text,
  preferred_time_second text,
  group_bio text,                          -- performance team introduction
  video_links text,
  video_pending boolean not null default false,  -- true = will submit video later
  disclosure_agreed boolean not null default false,
  waiver_agreement_name text,              -- electronic signature: typed name
  waiver_signed_date text,                 -- electronic signature: date
  status text not null default 'new',
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.contact_messages (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  email text not null,
  phone text,
  topic text,
  message text not null,
  status text not null default 'new',
  admin_notes text,
  created_at timestamptz not null default now()
);

create table public.newsletter_signups (
  id uuid primary key default uuid_generate_v4(),
  email text not null unique,
  name text,
  interest text,
  created_at timestamptz not null default now()
);

create table public.sponsors (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  sponsor_level text,
  website_url text,
  logo_url text,
  description text,
  display_order integer default 100,
  is_active boolean default true,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;
alter table public.vendor_applications enable row level security;
alter table public.performance_applications enable row level security;
alter table public.contact_messages enable row level security;
alter table public.newsletter_signups enable row level security;
alter table public.sponsors enable row level security;
```

## RLS Policy Guidance

For MVP, implement policies carefully through Claude Code after the Supabase project exists.

Rules:
- Public users can insert vendor applications, performance applications, contact messages, and newsletter signups.
- Public users can read active sponsors only.
- Admin users can read/update application and message tables.
- Only service-side/admin flows can manage `admin_users`.

## First Admin
After creating the Supabase project and auth user, insert your admin email:

```sql
insert into public.admin_users (email, role)
values ('YOUR_EMAIL_HERE', 'owner')
on conflict (email) do update set role = excluded.role;
```
