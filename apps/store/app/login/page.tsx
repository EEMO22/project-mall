import { redirect } from "next/navigation";
import { loginAction } from "@/app/login/server-actions";
import { auth } from "@/auth";

export default async function LoginPage() {
  const session = await auth();

  if (session?.user?.id) {
    redirect("/");
  }

  return (
    <section className="mx-auto w-full max-w-md space-y-5 rounded-2xl border border-cyan-100 bg-white p-6 shadow-sm">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">로그인</h1>
        <p className="text-sm text-slate-600">역할(구매자/판매자/관리자)에 따라 메뉴가 달라집니다.</p>
      </div>

      <form action={loginAction} className="space-y-4">
        <div className="space-y-1">
          <label htmlFor="email" className="text-sm font-medium">
            이메일
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none transition focus:border-cyan-300"
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="password" className="text-sm font-medium">
            비밀번호
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none transition focus:border-cyan-300"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-md border border-cyan-700 bg-cyan-700 px-3 py-2 text-sm font-medium text-white hover:bg-cyan-800"
        >
          로그인하기
        </button>
      </form>

      <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
        테스트 계정: admin@mall.local / seller@mall.local / buyer@mall.local
      </div>
    </section>
  );
}
