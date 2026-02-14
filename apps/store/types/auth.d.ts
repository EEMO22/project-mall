import "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      email?: string | null;
      name?: string | null;
      image?: string | null;
      role: "BUYER" | "SELLER" | "ADMIN";
    };
  }

  interface User {
    role: "BUYER" | "SELLER" | "ADMIN";
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    uid?: string;
    role?: "BUYER" | "SELLER" | "ADMIN";
  }
}
