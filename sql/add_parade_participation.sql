-- Adds the Cultural Parade participation question to performance_applications.
-- Run in the Supabase SQL Editor. Safe to re-run.
--
-- Stores the answer to "Will your team participate in the 1:30pm Cultural
-- Parade?" as "Yes" or "No". Added nullable so the ALTER succeeds against
-- existing rows; required-ness for new submissions is enforced in the
-- application layer (lib/validators/performance.ts).

alter table public.performance_applications
  add column if not exists parade_participation text;
