-- Realigns performance_applications with the Taste of Asia 2026 Performance
-- Registration Google Form. Run in the Supabase SQL Editor. Safe to re-run.
--
-- New columns are added nullable so the ALTER succeeds against existing rows;
-- required-ness for new submissions is enforced in the application layer
-- (lib/validators/performance.ts). disclosure_agreed defaults to false.

alter table public.performance_applications
  add column if not exists performance_title text,
  add column if not exists performance_description text,
  add column if not exists duration text,
  add column if not exists performed_before text,
  add column if not exists age_range text,
  add column if not exists equipment_needs text,
  add column if not exists preferred_time_first text,
  add column if not exists preferred_time_second text,
  add column if not exists video_pending boolean not null default false,
  add column if not exists disclosure_agreed boolean not null default false,
  add column if not exists waiver_agreement_name text,
  add column if not exists waiver_signed_date text;

-- Columns no longer collected by the form. Their data (if any) is test data.
alter table public.performance_applications
  drop column if exists duration_minutes,
  drop column if exists audio_needs,
  drop column if exists setup_notes;
