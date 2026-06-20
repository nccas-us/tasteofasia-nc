# Feature: Performance Group Registration

## Goal
Let cultural, music, dance, martial arts, and other groups apply to perform.

## Public Page
Route: `/performance-registration`

## Fields
- Group name
- Contact name
- Email
- Phone
- Performance type
- Number of performers
- Duration requested
- Audio/music needs
- Short group bio
- Prior performance/video links
- Setup notes

## Validation
- Group name required.
- Contact name required.
- Valid email required.
- Performance type required.
- Duration must be reasonable.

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
