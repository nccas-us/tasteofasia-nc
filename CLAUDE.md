# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Taste of Asia NC — public event website for a multicultural food/culture festival on October 3. Domain: `tasteofasia-nc.org` (GoDaddy). The `tasteofasia-claude-md/` directory contains the full spec pack (project context, PRD, schema, feature specs, design system, deployment guide). Read only the spec files relevant to the current task to save tokens.

## Tech Stack

Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, Supabase (Postgres + Auth + Storage), Vercel deployment.

## Commands

```bash
npm run dev          # Start dev server
npm run build        # Production build
npm run lint         # ESLint
npx tsc --noEmit     # Type check without emitting
```

Always run typecheck and lint after changes.

## Architecture

- **Server Components by default.** Use Client Components (`"use client"`) only when interactivity requires it.
- **Data flow:** Public form → Server Action (Zod validation) → Supabase insert → confirmation UI. Admin reads submissions via server-side Supabase client.
- **Auth:** Supabase Auth with email/magic link. Admin access gated by checking authenticated user's email against the `admin_users` table server-side. Never expose the Supabase service-role key to client code.
- **RLS is always on.** Public users can insert into application/contact/newsletter tables and read active sponsors. Admin users can read/update application and message tables.

## Key Directory Layout

```
app/(public)/         # All public pages (home, vendor-registration, performances, contact, etc.)
app/admin/            # Protected admin dashboard, list/detail views
app/auth/             # Login page, OAuth callback route
components/site/      # Public layout components (header, footer, hero)
components/forms/     # Reusable form components
components/admin/     # Admin-specific UI
components/ui/        # shadcn/ui primitives
lib/supabase/         # client.ts (browser) and server.ts (server-side) Supabase clients
lib/validators/       # Zod schemas for form validation
lib/actions/          # Server Actions for form submissions and admin operations
lib/constants.ts      # Site-wide constants
```

## Database Tables

`vendor_applications`, `performance_applications`, `contact_messages`, `newsletter_signups`, `sponsors`, `admin_users`. Schema SQL is in `tasteofasia-claude-md/04-database/SUPABASE_SCHEMA.md`. All application tables use a `status` field with values: `new`, `reviewing`, `accepted`, `rejected`, `waitlist`.

## Design System

- Colors defined as CSS variables: `--brand-red` (#C62828), `--brand-gold` (#F9A825), `--brand-green` (#2E7D32), `--brand-ink` (#1F2937), `--brand-cream` (#FFF8E1).
- Typography via `next/font` (Inter for body).
- Max content width 1200px. Mobile-first layout with hamburger nav.
- Use shadcn/ui components (Button, Card, Badge, Input, Table, Dialog, Toast/Sonner, etc.).

## Code Conventions

- Keep files short and focused. Extract repeated UI into components.
- Put constants in `lib/constants.ts` or `content/site.ts`.
- Put Zod validation schemas in `lib/validators/`.
- Put Server Actions in `lib/actions/` or a route-specific `actions.ts`.
- Forms: React Hook Form + Zod client-side; also validate server-side in the Server Action.
- Do not modify unrelated files when implementing one feature.

## Environment Variables

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SERVICE_ROLE_KEY=          # Server-side only, never expose to client
```

## Spec Pack Reference

When implementing a feature, read only the relevant spec file:

| Task | Read |
|------|------|
| Project context | `tasteofasia-claude-md/00-project/PROJECT_CONTEXT.md` |
| Full requirements | `tasteofasia-claude-md/01-product/PRD.md` |
| Visual design | `tasteofasia-claude-md/02-design/DESIGN_SYSTEM.md` |
| Architecture | `tasteofasia-claude-md/03-architecture/TECHNICAL_ARCHITECTURE.md` |
| DB schema & RLS | `tasteofasia-claude-md/04-database/SUPABASE_SCHEMA.md` |
| Home page | `tasteofasia-claude-md/05-features/home-page.md` |
| Vendor registration | `tasteofasia-claude-md/05-features/vendor-registration.md` |
| Performance registration | `tasteofasia-claude-md/05-features/performance-registration.md` |
| Contact & newsletter | `tasteofasia-claude-md/05-features/contact-newsletter.md` |
| Admin dashboard | `tasteofasia-claude-md/05-features/admin-dashboard.md` |
| Deployment | `tasteofasia-claude-md/07-deployment/DEPLOYMENT.md` |
| Content copy | `tasteofasia-claude-md/08-content/CONTENT_OUTLINE.md` |
| Admin ops & roles | `tasteofasia-claude-md/09-admin/ADMIN_OPERATIONS.md` |