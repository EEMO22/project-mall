---
name: review-gate
description: Enforce final review gates for coding convention, reuse of existing logic, regression risk, and required automated checks. Use before final integration or release candidate handoff.
---

# Review Gate

- Verify lint, typecheck, unit tests, and e2e smoke status.
- Confirm no duplicated business logic bypasses `packages/domain`.
- Confirm auth, role checks, and cache invalidation are present on write paths.
- Confirm guide samples and code snippets remain in sync.
- For large diffs, split bug-risk, convention-risk, and test-gap review in parallel.
