-- Adds admin-controlled discount adjustment to vendor_applications.
-- Run in the Supabase SQL Editor. Safe to re-run.
--
-- discount_adjustment is applied to the calculated total balance:
--   positive value  -> discount (total balance goes down)
--   negative value  -> surcharge (total balance goes up by the absolute value)
-- Both columns are editable only on the admin edit form; the vendor-facing
-- forms display them read-only.

alter table public.vendor_applications
  add column if not exists discount_adjustment numeric(10, 2) not null default 0,
  add column if not exists adjustment_reason text;
