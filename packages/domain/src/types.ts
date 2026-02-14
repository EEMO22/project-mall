export const USER_ROLES = ["BUYER", "SELLER", "ADMIN"] as const;
export type UserRole = (typeof USER_ROLES)[number];

export const PRODUCT_STATUSES = ["DRAFT", "PENDING", "APPROVED", "REJECTED"] as const;
export type ProductStatus = (typeof PRODUCT_STATUSES)[number];

export const ORDER_STATUSES = ["PLACED", "PAID", "CANCELLED", "SHIPPED", "DELIVERED"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const PAYMENT_STATUSES = ["PENDING", "AUTHORIZED", "FAILED", "REFUNDED"] as const;
export type PaymentStatus = (typeof PAYMENT_STATUSES)[number];

export interface ProductDraftInput {
  sellerId: string;
  title: string;
  descriptionHtml: string;
  priceKrw: number;
  stock: number;
  imageUrls: string[];
}

export interface CartLineInput {
  productId: string;
  unitPriceKrw: number;
  quantity: number;
}

export interface OrderTotal {
  subtotalKrw: number;
  shippingKrw: number;
  totalKrw: number;
}
