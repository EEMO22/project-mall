import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { Providers } from "./providers";
import { Store, ShieldCheck, LogIn, LogOut, ShoppingCart, PackageCheck, StoreIcon } from "lucide-react";
import { Analytics } from "@vercel/analytics/react";
import { auth } from "@/auth";
import { logoutAction } from "@/app/auth-actions";
import { toRoleLabel } from "@/lib/labels";

export const metadata: Metadata = {
  title: "프로젝트 몰",
  description: "크리에이터 제작 상품을 위한 마켓플레이스"
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  const sessionUser = session?.user ?? null;
  const role = session?.user?.role;
  const isSignedIn = Boolean(sessionUser?.id);
  const canAccessSellerCenter = role === "SELLER" || role === "ADMIN";
  const adminAppUrl = process.env.ADMIN_APP_URL ?? "http://localhost:3001";

  return (
    <html lang="ko">
      <body>
        <Providers>
          <div className="mx-auto min-h-screen w-full max-w-6xl px-4 py-8 sm:px-6">
            <header className="mb-8 rounded-3xl border border-cyan-100 bg-white/85 px-4 py-4 shadow-sm backdrop-blur">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <Link href="/" className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight">
                  <Store className="h-5 w-5 text-cyan-700" />
                  프로젝트 몰
                </Link>

                <nav className="flex flex-wrap items-center gap-2 text-sm">
                  <Link
                    href="/"
                    className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-slate-700 hover:border-cyan-200 hover:text-cyan-700"
                  >
                    홈
                  </Link>
                  {canAccessSellerCenter ? (
                    <Link
                      href="/seller"
                      className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-slate-700 hover:border-cyan-200 hover:text-cyan-700"
                    >
                      <StoreIcon className="h-4 w-4" />
                      셀러 센터
                    </Link>
                  ) : null}
                  {isSignedIn ? (
                    <>
                      <Link
                        href="/cart"
                        className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-slate-700 hover:border-cyan-200 hover:text-cyan-700"
                      >
                        <ShoppingCart className="h-4 w-4" />
                        장바구니
                      </Link>
                      <Link
                        href="/orders"
                        className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-slate-700 hover:border-cyan-200 hover:text-cyan-700"
                      >
                        <PackageCheck className="h-4 w-4" />
                        주문내역
                      </Link>
                    </>
                  ) : null}
                  {role === "ADMIN" ? (
                    <a
                      href={adminAppUrl}
                      className="inline-flex items-center gap-1 rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1.5 text-cyan-700 hover:border-cyan-300"
                    >
                      <ShieldCheck className="h-4 w-4" />
                      관리자
                    </a>
                  ) : null}
                </nav>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-end gap-2 border-t border-slate-100 pt-3">
                {isSignedIn && sessionUser ? (
                  <>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                      {sessionUser.email}
                    </span>
                    <span className="rounded-full bg-cyan-100 px-3 py-1 text-xs font-semibold text-cyan-700">
                      {sessionUser.role ? toRoleLabel(sessionUser.role) : "사용자"}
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
                    className="inline-flex items-center gap-1 rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1.5 text-sm font-medium text-cyan-700 hover:border-cyan-300"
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
        </Providers>
      </body>
    </html>
  );
}
