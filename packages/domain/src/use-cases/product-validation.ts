import { DomainError } from "../errors";
import type { ProductDraftInput } from "../types";

export function validateProductDraft(input: ProductDraftInput): ProductDraftInput {
  if (!input.title.trim()) {
    throw new DomainError("INVALID_PRODUCT_INPUT", "Product title is required.");
  }

  if (input.priceKrw <= 0) {
    throw new DomainError("INVALID_PRODUCT_INPUT", "Product price must be greater than zero.");
  }

  if (input.stock < 0) {
    throw new DomainError("INVALID_PRODUCT_INPUT", "Product stock cannot be negative.");
  }

  if (input.imageUrls.length === 0) {
    throw new DomainError("INVALID_PRODUCT_INPUT", "At least one image is required.");
  }

  return {
    ...input,
    title: input.title.trim()
  };
}
