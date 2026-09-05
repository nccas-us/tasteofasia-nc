-- Adds the two new booths: D10 (across D11) and E0 (across E3).
-- Run in the Supabase SQL Editor. Safe to re-run.

insert into public.booths (code, zone, category) values
  ('D10', 'D', 'bazaar'),
  ('E0', 'E', 'bazaar')
on conflict (code) do nothing;
