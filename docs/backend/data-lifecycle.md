# Data Lifecycle

## Product

- Draft created by seller.
- Submitted to pending.
- Approved or rejected by admin.
- Only approved products appear in public listing queries.

## Cart

- Cart is upserted per user.
- Product line upsert allows stable quantity updates.
- Checkout consumes all lines and keeps cart shell for reuse.

## Orders

- Orders are immutable business history.
- Payment rows evolve state without rewriting order totals.
