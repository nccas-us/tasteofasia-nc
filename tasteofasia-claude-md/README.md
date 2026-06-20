# Taste of Asia NC Website — Claude Code Project Pack

Website for **Taste of Asia NC**, scheduled for **October 3**. Domain: `tasteofasia-nc.org` registered through GoDaddy.

Tech stack: **Next.js App Router + TypeScript + Tailwind CSS + shadcn/ui + Supabase + Vercel**.

## How to use this pack with Claude Code

1. Create a new Next.js project.
2. Copy this entire `docs/` folder into the project root.
3. Start Claude Code from the project root.
4. First ask Claude Code to read:
   - `docs/00-project/PROJECT_CONTEXT.md`
   - `docs/06-claude/CLAUDE.md`
   - `docs/01-product/PRD.md`
5. For each feature, ask Claude Code to read only the matching file in `docs/05-features/`.

## Token-saving rule

Do not paste all files into every prompt. Tell Claude Code exactly which file to read for the current task.

Example:

```text
Read docs/05-features/vendor-registration.md and implement only the vendor application form, database insert, admin review page, and confirmation email stub. Do not modify unrelated features.
```
