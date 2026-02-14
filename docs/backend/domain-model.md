# Domain Model

## Core entities

- User: account identity and authentication root.
- UserRoleAssignment: maps one user to multiple roles (BUYER, SELLER, ADMIN).
- SellerProfile: seller-specific metadata that only exists when seller capability is enabled.
- Product: sellable item with moderation status lifecycle.
- ProductImage: ordered product media set.
- Cart and CartItem: one active cart per user and mutable purchase intent lines.
- Order and OrderItem: immutable checkout snapshot.
- Payment: payment provider state independent from order history.
- ModerationLog: immutable admin decision trail.

## Why this shape

- Multi-role users prevent duplicate accounts for buyer and seller journeys.
- Product status enum encodes review policy and simplifies listing filters.
- Order snapshot avoids historical drift when product title or price changes later.
- Moderation logs preserve accountability and support policy audits.
