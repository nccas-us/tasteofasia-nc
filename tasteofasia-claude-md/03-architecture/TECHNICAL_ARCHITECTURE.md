# Technical Architecture

## Stack
- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Supabase Postgres
- Supabase Auth
- Supabase Storage later for uploaded files
- Vercel deployment

## Recommended App Structure

```text
app/
  (public)/
    page.tsx
    plan-your-visit/page.tsx
    vendors/page.tsx
    vendor-registration/page.tsx
    performances/page.tsx
    performance-registration/page.tsx
    sponsors/page.tsx
    volunteer/page.tsx
    about/page.tsx
    contact/page.tsx
    faq/page.tsx
  admin/
    layout.tsx
    page.tsx
    vendors/page.tsx
    vendors/[id]/page.tsx
    performances/page.tsx
    performances/[id]/page.tsx
    messages/page.tsx
    sponsors/page.tsx
  auth/
    login/page.tsx
    callback/route.ts
components/
  site/
  forms/
  admin/
  ui/
lib/
  supabase/
    client.ts
    server.ts
  validators/
  actions/
  constants.ts
  utils.ts
```

## Data Flow
1. Public form submits through a Server Action.
2. Server Action validates with Zod.
3. Valid data is inserted into Supabase.
4. User sees confirmation message.
5. Admin views submission in protected admin dashboard.
6. Admin updates status and notes.

## Auth Model
- Use Supabase Auth.
- Store allowed admin emails in `admin_users` table.
- Server-side admin guard checks authenticated user email against `admin_users`.
- Never expose service-role key to client code.

## Form Strategy
- Use React Hook Form + Zod for client validation where helpful.
- Also validate on server.
- Use progressive enhancement where practical.
- Use consistent reusable form components.

## Security
- Enable Row Level Security.
- Public inserts allowed only for application/contact tables.
- Admin read/update allowed only to authenticated admin users.
- Use server-side Supabase clients for privileged reads.

## SEO
- Add metadata per page.
- Add OpenGraph image later.
- Add structured data for Event.
- Include sitemap and robots.
