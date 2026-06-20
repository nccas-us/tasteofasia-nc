# Admin Operations

## Admin Roles
- Owner: full access, manages admin users.
- Admin: reviews applications and messages.
- Reviewer: read-only or status-only later.

## Application Status Values
- new
- reviewing
- accepted
- rejected
- waitlist

## Recommended Review Workflow
1. New submission arrives.
2. Admin checks required information.
3. Admin changes status to reviewing.
4. Admin contacts applicant if more details are needed.
5. Admin marks accepted/rejected/waitlist.
6. Admin records internal notes.

## Export Needs Later
Future CSV export columns:
- ID
- Business/group name
- Contact
- Email
- Phone
- Type
- Status
- Created date
- Admin notes

## Administrator Add Process
1. New admin creates account using the site login.
2. Owner inserts their email into `admin_users`.
3. New admin logs out and logs back in.
4. Confirm `/admin` access.
