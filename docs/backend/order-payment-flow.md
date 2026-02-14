# Order and Payment Flow

## Checkout states

1. User updates cart items.
2. Mock checkout endpoint loads cart lines and calculates totals.
3. Transaction creates Order, OrderItem rows, and Payment row.
4. Payment status is set to AUTHORIZED for mock provider.
5. Cart items are deleted after order creation succeeds.

## Why transaction matters

- Order and payment rows must be created together.
- Cart clear must happen after order persists.
- Any failure rolls back all steps to keep data coherent.
