import { DomainError } from "../errors";
import { assertRole } from "../guards";
import type { ProductStatus, UserRole } from "../types";

const allowedTransitions: Record<ProductStatus, ProductStatus[]> = {
  DRAFT: ["PENDING"],
  PENDING: ["APPROVED", "REJECTED"],
  APPROVED: [],
  REJECTED: ["DRAFT", "PENDING"]
};

export function canTransitionProductStatus(
  role: UserRole,
  from: ProductStatus,
  to: ProductStatus
): boolean {
  if (!allowedTransitions[from]?.includes(to)) {
    return false;
  }

  if (from === "DRAFT" && to === "PENDING") {
    return role === "SELLER" || role === "ADMIN";
  }

  if (from === "PENDING" && (to === "APPROVED" || to === "REJECTED")) {
    return role === "ADMIN";
  }

  if (from === "REJECTED" && to === "DRAFT") {
    return role === "SELLER" || role === "ADMIN";
  }

  // Rejected products can be resubmitted after seller fixes issues, without forcing a separate draft hop.
  if (from === "REJECTED" && to === "PENDING") {
    return role === "SELLER" || role === "ADMIN";
  }

  return false;
}

export function submitProduct(currentStatus: ProductStatus, role: UserRole): ProductStatus {
  assertRole(role, ["SELLER", "ADMIN"]);

  // Draft to pending prevents accidental listing without moderation.
  if (!canTransitionProductStatus(role, currentStatus, "PENDING")) {
    throw new DomainError(
      "INVALID_PRODUCT_STATE",
      `Cannot submit product from ${currentStatus} with role ${role}.`
    );
  }

  return "PENDING";
}

export function approveProduct(currentStatus: ProductStatus, role: UserRole): ProductStatus {
  assertRole(role, ["ADMIN"]);

  if (!canTransitionProductStatus(role, currentStatus, "APPROVED")) {
    throw new DomainError(
      "INVALID_PRODUCT_STATE",
      `Cannot approve product from ${currentStatus} with role ${role}.`
    );
  }

  return "APPROVED";
}

export function rejectProduct(currentStatus: ProductStatus, role: UserRole): ProductStatus {
  assertRole(role, ["ADMIN"]);

  if (!canTransitionProductStatus(role, currentStatus, "REJECTED")) {
    throw new DomainError(
      "INVALID_PRODUCT_STATE",
      `Cannot reject product from ${currentStatus} with role ${role}.`
    );
  }

  return "REJECTED";
}
