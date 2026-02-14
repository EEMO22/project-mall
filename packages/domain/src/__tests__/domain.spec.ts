import { describe, expect, it } from "vitest";
import { calculateOrderTotal } from "../use-cases/order-pricing";
import { approveProduct, submitProduct } from "../use-cases/product-lifecycle";

describe("product lifecycle", () => {
  it("moves seller draft to pending", () => {
    expect(submitProduct("DRAFT", "SELLER")).toBe("PENDING");
  });

  it("allows seller resubmission from rejected to pending", () => {
    expect(submitProduct("REJECTED", "SELLER")).toBe("PENDING");
  });

  it("allows admin approval from pending", () => {
    expect(approveProduct("PENDING", "ADMIN")).toBe("APPROVED");
  });
});

describe("order totals", () => {
  it("adds shipping under free threshold", () => {
    const total = calculateOrderTotal([
      {
        productId: "p1",
        quantity: 1,
        unitPriceKrw: 10000
      }
    ]);

    expect(total.subtotalKrw).toBe(10000);
    expect(total.shippingKrw).toBe(3000);
    expect(total.totalKrw).toBe(13000);
  });
});
