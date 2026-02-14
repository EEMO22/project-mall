# Project Mall Agent Guidance

## Core development rules

- Prefer latest stable language and framework syntax.
- Minimize emoji usage in docs, comments, and UI text.
- Think through data flow and edge cases before writing code.
- Follow existing conventions in this repository first.
- Keep functions pure when side effects are unnecessary.
- Keep each function and component focused on one responsibility.

## Component composition rules

- Build components as composable units with explicit props.
- Ensure parent props are sufficient for child behavior.
- Do not force consumers to know child implementation details.
- Keep UI primitives style-only with Tailwind utility classes.

## Next.js rules

- Use App Router by default.
- Prefer Server Components, then opt into Client Components only when needed.
- Use Server Actions for secure writes and Route Handlers for external HTTP boundaries.
- Keep caching intent explicit with `revalidatePath`, `revalidateTag`, and fetch cache options.

## State and forms

- Use Zustand for client-only UI state.
- Use TanStack Query for remote/server state in interactive client views.
- Use React Hook Form and Zod for form validation and schema reuse.

## Backend and data rules

- Explain why in backend comments, not what.
- Add comments to every Route Handler and Server Action for input validation, authorization, transaction boundaries, and failure handling.
- Add Prisma model docs for relation and constraint intent.
- Keep domain logic in reusable modules under `packages/domain`.

## Review gate

- Run lint, typecheck, unit tests, and e2e smoke before final integration.
- Review for convention compliance, logic reuse, and regression risk.
- For large reviews (10+ files or 500+ changed lines), split review responsibilities and run in parallel.

## Library updates and issues

- When a dependency introduces breaking behavior, verify with user feedback first.
- If user provides docs or usage paths, treat them as authoritative project guidance.
- Promote recurring patterns into dedicated skills under `.codex/skills`.

## Skills in this repository

- `.codex/skills/nextjs-app-router/SKILL.md`
- `.codex/skills/component-guide/SKILL.md`
- `.codex/skills/review-gate/SKILL.md`
- `.codex/skills/library-update-policy/SKILL.md`
- `.codex/skills/backend-commenting/SKILL.md`
