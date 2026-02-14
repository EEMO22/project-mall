# Auth and Roles

## Auth strategy

- Use Auth.js credentials provider for MVP.
- Use database users by default and allow environment-based admin fallback for local bootstrapping.
- Store role claim in JWT/session for cheap access control checks.

## Role rules

- BUYER: browse products, manage cart, place mock orders.
- SELLER: create and update product drafts, submit products for review.
- ADMIN: approve or reject products, access admin application routes.

## Enforcement boundaries

- Validate role at Route Handler and Server Action boundary.
- Keep ownership checks in repository layer to avoid bypass from alternate call paths.
- Treat unauthorized access as hard failure, not filtered success.
