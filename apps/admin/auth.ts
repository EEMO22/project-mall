import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@project-mall/db";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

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

        const user = await prisma.user.findUnique({
          where: { email },
          include: { roles: true }
        });

        if (user) {
          const isValid = await bcrypt.compare(password, user.passwordHash);
          const isAdmin = user.roles.some((entry) => entry.role === "ADMIN");

          if (!isValid || !isAdmin) {
            return null;
          }

          return {
            id: user.id,
            email: user.email,
            role: "ADMIN"
          };
        }

        if (
          email === process.env.DEMO_ADMIN_EMAIL &&
          password === process.env.DEMO_ADMIN_PASSWORD
        ) {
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
      const user = params.user as { id?: string; role?: "ADMIN" } | undefined;

      if (user) {
        token.uid = user.id;
        token.role = user.role ?? "ADMIN";
      }

      return token;
    },
    session(params) {
      const session = params.session;
      const token = params.token as Record<string, unknown>;

      if (session.user) {
        session.user.id = token.uid as string;
        session.user.role = "ADMIN";
      }

      return session;
    },
    authorized({ auth, request }) {
      const path = request.nextUrl.pathname;
      if (path.startsWith("/login") || path.startsWith("/api/auth")) {
        return true;
      }

      return auth?.user?.role === "ADMIN";
    }
  },
  pages: {
    signIn: "/login"
  }
});
