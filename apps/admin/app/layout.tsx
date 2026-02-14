import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { ShieldCheck, LogIn, LogOut } from "lucide-react";
import { Analytics } from "@vercel/analytics/react";
import { auth } from "@/auth";
import { logoutAction } from "@/app/auth-actions";

export const metadata: Metadata = {
  title: "프로젝트 몰 관리자",
  description: "상품 승인 및 운영 관리 콘솔"
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  const isSignedIn = Boolean(session?.user?.id);

  return (
    <html lang="ko">
      <body>
        <div className="mx-auto min-h-screen w-full max-w-6xl px-4 py-8 sm:px-6">
          <header className="mb-8 rounded-3xl border border-cyan-100 bg-white/90 px-4 py-4 shadow-sm backdrop-blur">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link href="/" className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight">
                <ShieldCheck className="h-5 w-5 text-cyan-700" />
                프로젝트 몰 관리자
              </Link>

              <nav className="flex flex-wrap items-center gap-2 text-sm">
                <Link
                  href="/products"
                  className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-slate-700 hover:border-cyan-200 hover:text-cyan-700"
                >
                  상품 검수
                </Link>
                <Link
                  href="/guide"
                  className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-slate-700 hover:border-cyan-200 hover:text-cyan-700"
                >
                  컴포넌트 가이드
                </Link>
              </nav>
            </div>

            <div className="mt-4 flex items-center justify-end gap-2 border-t border-slate-100 pt-3">
              {isSignedIn && session?.user ? (
                <>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                    {session.user.email}
                  </span>
                  <form action={logoutAction}>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 hover:border-rose-200 hover:text-rose-700"
                    >
                      <LogOut className="h-4 w-4" />
                      로그아웃
                    </button>
                  </form>
                </>
              ) : (
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1 rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1.5 text-sm font-medium text-cyan-700"
                >
                  <LogIn className="h-4 w-4" />
                  로그인
                </Link>
              )}
            </div>
          </header>

          <main>{children}</main>
        </div>
        <Analytics />
      </body>
    </html>
  );
}
