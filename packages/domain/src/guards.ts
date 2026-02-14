import type { UserRole } from "./types";
import { DomainError } from "./errors";

export function assertRole(role: UserRole, allowed: readonly UserRole[]): void {
  // Authorization rules live in domain logic so all app surfaces enforce the same policy.
  if (!allowed.includes(role)) {
    throw new DomainError("FORBIDDEN", `Role ${role} cannot perform this operation.`);
  }
}

export function isAdmin(role: UserRole): boolean {
  return role === "ADMIN";
}

export function isSeller(role: UserRole): boolean {
  return role === "SELLER" || role === "ADMIN";
}
