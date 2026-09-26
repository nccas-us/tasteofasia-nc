-- Adds booth D12 (next to D10, across from D13).
-- Run in the Supabase SQL Editor. Safe to re-run.

insert into public.booths (code, zone, category) values
  ('D12', 'D', 'bazaar')
on conflict (code) do nothing;
