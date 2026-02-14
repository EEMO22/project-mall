import type { UserRole } from "@project-mall/domain";
import { auth } from "@/auth";

export interface RequestUser {
  id: string;
  email: string;
  role: UserRole;
}

function resolveFallbackRole(role?: string): UserRole {
  if (role === "ADMIN" || role === "SELLER" || role === "BUYER") {
    return role;
  }

  return "BUYER";
}

export async function getRequestUser(): Promise<RequestUser> {
  const session = await auth();

  if (session?.user?.id && session.user.email && session.user.role) {
    return {
      id: session.user.id,
      email: session.user.email,
      role: session.user.role
    };
  }

  // Keep fallback role deterministic for local demo mode without escalating privileges from call sites.
  const role = resolveFallbackRole(process.env.DEMO_REQUEST_ROLE);

  return {
    id: `demo-${role.toLowerCase()}`,
    email: `${role.toLowerCase()}@demo.local`,
    role
  };
}

export function assertRole(user: RequestUser, allowed: UserRole[]) {
  if (!allowed.includes(user.role)) {
    throw new Error("Forbidden");
  }
}
