-- Removes food truck booths F1–F8. F1–F5 become the Loading and Unloading
-- Zone; F6–F8 are dropped. Run in the Supabase SQL Editor. Safe to re-run.
--
-- Booths already assigned to a vendor application are left in place so no
-- assignment is lost silently. Check for them first:
--
--   select code, status, application_id from public.booths
--   where code in ('F1','F2','F3','F4','F5','F6','F7','F8')
--     and application_id is not null;
--
-- Reassign any rows it returns, then re-run this file.

delete from public.booths
  where code in ('F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8')
    and application_id is null;
