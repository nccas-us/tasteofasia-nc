# Feature: Vendor Registration

## Goal
Let vendors submit applications online.

## Public Page
Route: `/vendor-registration`

## Fields
- Business name
- Contact name
- Email
- Phone
- Vendor type
- Cuisine/category
- Menu/products
- Needs electricity
- Needs tent
- Food truck
- Permit/license notes
- Insurance notes
- Additional notes

## Validation
- Business name required.
- Contact name required.
- Valid email required.
- Vendor type required.
- Menu/products required for food vendors.

## Database
Insert into `vendor_applications`.

## Admin
Routes:
- `/admin/vendors`
- `/admin/vendors/[id]`

Admin actions:
- View application list.
- Filter by status.
- Update status.
- Add admin notes.

## UX
- Show clear requirements before form.
- Show success confirmation after submit.
- Do not promise acceptance automatically.

## Acceptance Criteria
- Valid submission creates Supabase row.
- Invalid submission shows helpful errors.
- Admin can review and update status.
