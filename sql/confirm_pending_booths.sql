-- Accepts every pending (requested) booth by confirming it.
-- Run in the Supabase SQL Editor. Safe to re-run.
--
-- Booth selection now confirms immediately, so "requested" only lingers on
-- rows created before that change. Confirming them makes their vendor names
-- show on the public map.

update public.booths
  set status = 'confirmed',
      updated_at = now()
  where status = 'requested';
