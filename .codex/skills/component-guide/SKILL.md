---
name: component-guide
description: Register UI components in the admin guide page with per-component tabs for sample output and source code loaded from real example files. Use when adding or updating any shared component.
---

# Component Guide

- Add component examples under `packages/ui/src/examples`.
- Regenerate snippet registry using `pnpm snippets`.
- Register each example in `apps/admin/app/guide/page.tsx`.
- Keep two tabs per component: `Sample` and `Code`.
- Never paste manual snippets when source can be auto-loaded.
- Ensure examples demonstrate composable props and state handoff.
