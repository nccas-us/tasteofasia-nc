# Claude Code Instructions

## Project Rules
- Use Next.js App Router.
- Use TypeScript everywhere.
- Use Tailwind CSS.
- Use shadcn/ui components when useful.
- Use Supabase for database and auth.
- Prefer Server Components by default.
- Use Client Components only when interactivity requires it.
- Keep features modular.
- Do not modify unrelated files when implementing one feature.
- Always run typecheck/lint after changes when available.

## Token-Saving Workflow
Before implementing any feature:
1. Read `docs/00-project/PROJECT_CONTEXT.md`.
2. Read only the specific feature file under `docs/05-features/`.
3. Read schema only if database work is needed.
4. Summarize your implementation plan in 5 bullets or fewer.
5. Implement.
6. Report changed files and next steps.

## Recommended Claude Code Agents
Use specialized agents when available:

### ui-designer
Use for visual layout, Tailwind design, responsive behavior, and landing pages.

### nextjs-engineer
Use for App Router, Server Components, Server Actions, metadata, routing, and performance.

### supabase-architect
Use for schema, RLS, Supabase Auth, storage, and server/client Supabase clients.

### qa-tester
Use for accessibility checks, form validation, mobile layout, and regression testing.

### seo-content-writer
Use for page metadata, public copy, FAQs, and structured event content.

If these named agents do not exist, perform the role directly without creating new abstractions.

## Useful MCP/Plugins/Tools If Available
- Supabase MCP: inspect schema and run migrations.
- Vercel MCP: inspect deployments and environment variables.
- Playwright MCP: browser testing.
- GitHub MCP: create issues and PR summaries.
- Context7 or official-docs MCP: verify current framework APIs.

## Code Style
- Keep files short and focused.
- Extract repeated UI into components.
- Put constants in `lib/constants.ts` or `content/site.ts`.
- Put validation schemas in `lib/validators/`.
- Put server actions in `lib/actions/` or route-specific `actions.ts`.

## Safety Rules
- Never commit `.env.local`.
- Never expose Supabase service role key to client.
- Never disable RLS in production.
- Validate all form inputs server-side.
