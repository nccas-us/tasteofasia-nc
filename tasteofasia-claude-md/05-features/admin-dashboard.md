# Feature: Admin Dashboard

## Goal
Provide a simple private dashboard for organizers.

## Routes
- `/auth/login`
- `/admin`
- `/admin/vendors`
- `/admin/vendors/[id]`
- `/admin/performances`
- `/admin/performances/[id]`
- `/admin/messages`
- `/admin/sponsors`

## Access Control
- User must be authenticated with Supabase Auth.
- User email must exist in `admin_users`.
- Non-admin users are redirected or blocked.

## Dashboard Widgets
- New vendor applications count.
- New performance applications count.
- New contact messages count.
- Quick links to review pages.

## Tables
Use shadcn/ui table or simple responsive table.

Columns:
- Name/business/group
- Email
- Type
- Status
- Created date
- View button

## Acceptance Criteria
- Admin-only access works.
- Status updates persist.
- Admin notes persist.
