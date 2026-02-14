import { DomainError } from "../errors";
import type { CartLineInput, OrderTotal } from "../types";

const KRW_SHIPPING_FLAT = 3000;
const FREE_SHIPPING_THRESHOLD = 50000;

export function calculateOrderTotal(lines: CartLineInput[]): OrderTotal {
  if (lines.length === 0) {
    throw new DomainError("EMPTY_CART", "Cannot calculate totals with an empty cart.");
  }

  const subtotalKrw = lines.reduce((sum, line) => {
    if (line.quantity <= 0) {
      throw new DomainError("INVALID_QUANTITY", "Line quantity must be greater than zero.");
    }

    return sum + line.unitPriceKrw * line.quantity;
  }, 0);

  // Flat shipping keeps MVP deterministic while order economics are still being validated.
  const shippingKrw = subtotalKrw >= FREE_SHIPPING_THRESHOLD ? 0 : KRW_SHIPPING_FLAT;

  return {
    subtotalKrw,
    shippingKrw,
    totalKrw: subtotalKrw + shippingKrw
  };
}
