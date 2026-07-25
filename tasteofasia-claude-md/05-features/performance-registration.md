# Feature: Performance Group Registration

## Goal
Let cultural, music, dance, martial arts, and other groups apply to perform.

## Public Page
Route: `/performance-registration`

## Fields
Aligned with the Taste of Asia 2026 Performance Registration Google Form.
- Name of performance team (`group_name`)
- Performance team introduction (`group_bio`)
- Contact's name (`contact_name`)
- Contact's email (`email`)
- Contact's phone number (`phone`)
- Performance classification — Dance / Vocal / Instrumental / Martial Arts / Other, multi-select (`performance_type`, comma-joined)
- Performance title (`performance_title`)
- Detailed description of the performance (`performance_description`)
- Performance duration, mm:ss ≤ 5:30 (`duration`)
- Number of performers (`performer_count`)
- Has this piece been performed before? (`performed_before`)
- Age range / number under 18 (`age_range`)
- Equipment needed on stage (`equipment_needs`)
- Preferred performance time — 1st & 2nd choice from four slots (`preferred_time_first`, `preferred_time_second`)
- Performance website / video link — choose **A)** provide a link (`video_links`) or **B)** submit the video later (`video_pending` = true)
- Group leader disclosure — all three acknowledgements required (`disclosure_agreed`)
- Waiver and Release of Liability — read the full performer waiver in a pop-up and sign electronically (`waiver_agreement_name` = typed name, `waiver_signed_date` = date). Signature required before submit.

Time slots: 11:30am–1:30pm, 1:30pm–3:00pm, 3:00pm–4:30pm, 4:30pm–5:30pm.

## Validation
- All fields above are required (matching the Google Form).
- Valid email required.
- At least one performance classification required.
- Duration must be mm:ss format and no longer than 5:30.
- 1st and 2nd choice times must differ.
- All three disclosures must be acknowledged.

## Database
Insert into `performance_applications`.

## Admin
Routes:
- `/admin/performances`
- `/admin/performances/[id]`

Admin actions:
- View applications.
- Filter by status.
- Update status.
- Add notes.

## Acceptance Criteria
- Form works on mobile.
- Submissions are stored in Supabase.
- Admin review page works.
