-- Adds the updated_at column (per SUPABASE_SCHEMA.md) to the admin-managed
-- tables and keeps it current with a trigger, so no application code needs
-- to set it manually. Run in the Supabase SQL Editor. Safe to re-run.

alter table public.vendor_applications
  add column if not exists updated_at timestamptz not null default now();

alter table public.performance_applications
  add column if not exists updated_at timestamptz not null default now();

alter table public.contact_messages
  add column if not exists updated_at timestamptz not null default now();

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_updated_at on public.vendor_applications;
create trigger set_updated_at
  before update on public.vendor_applications
  for each row execute function public.set_updated_at();

drop trigger if exists set_updated_at on public.performance_applications;
create trigger set_updated_at
  before update on public.performance_applications
  for each row execute function public.set_updated_at();

drop trigger if exists set_updated_at on public.contact_messages;
create trigger set_updated_at
  before update on public.contact_messages
  for each row execute function public.set_updated_at();
