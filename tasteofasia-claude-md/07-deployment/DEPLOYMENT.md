# Deployment Guide

## Vercel
1. Push project to GitHub.
2. Import repository into Vercel.
3. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   - Supabase server/secret key only if needed by server code; never expose to client.
4. Deploy.

## GoDaddy Domain Setup
Domain: `tasteofasia-nc.org`

Recommended:
- Add domain in Vercel project settings.
- Follow Vercel-provided DNS instructions.
- In GoDaddy DNS, update nameservers or add required A/CNAME records.
- Wait for DNS propagation.

## Administrator Setup
1. Create Supabase project.
2. Enable email login or magic link login.
3. Create your admin user through Supabase Auth.
4. Insert admin email into `admin_users` table.
5. Test `/admin` access.

## Pre-launch Checklist
- Domain resolves correctly.
- SSL is active.
- Forms submit successfully.
- Admin can view submissions.
- Mobile layout tested.
- Contact email verified.
- Placeholder location/time replaced with final details.
