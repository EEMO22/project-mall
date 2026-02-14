import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@project-mall/db";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

function pickRole(roles: Array<{ role: "BUYER" | "SELLER" | "ADMIN" }>) {
  if (roles.some((role) => role.role === "ADMIN")) {
    return "ADMIN";
  }

  if (roles.some((role) => role.role === "SELLER")) {
    return "SELLER";
  }

  return "BUYER";
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: process.env.NEXTAUTH_SECRET ?? "dev-only-secret",
  session: {
    strategy: "jwt"
  },
  providers: [
    Credentials({
      authorize: async (rawCredentials) => {
        const parsed = schema.safeParse(rawCredentials);

        if (!parsed.success) {
          return null;
        }

        const { email, password } = parsed.data;

        const devAdminEmail = process.env.DEMO_ADMIN_EMAIL;
        const devAdminPassword = process.env.DEMO_ADMIN_PASSWORD;

        const user = await prisma.user.findUnique({
          where: { email },
          include: {
            roles: true
          }
        });

        if (user) {
          const isValidPassword = await bcrypt.compare(password, user.passwordHash);
          if (!isValidPassword) {
            return null;
          }

          return {
            id: user.id,
            email: user.email,
            role: pickRole(user.roles)
          };
        }

        // Development fallback removes onboarding friction before DB seeding is configured.
        if (email === devAdminEmail && password === devAdminPassword) {
          return {
            id: process.env.DEMO_ADMIN_ID ?? "demo-admin",
            email,
            role: "ADMIN"
          };
        }

        return null;
      }
    })
  ],
  callbacks: {
    jwt(params) {
      const token = params.token as Record<string, unknown>;
      const user = params.user as { id?: string; role?: "BUYER" | "SELLER" | "ADMIN" } | undefined;

      if (user) {
        token.uid = user.id;
        token.role = user.role ?? "BUYER";
      }

      return token;
    },
    session(params) {
      const session = params.session;
      const token = params.token as Record<string, unknown>;

      if (session.user) {
        session.user.id = token.uid as string;
        session.user.role = token.role as "BUYER" | "SELLER" | "ADMIN";
      }

      return session;
    }
  },
  pages: {
    signIn: "/login"
  }
});
