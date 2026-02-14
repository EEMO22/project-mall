import { listPendingProducts } from "@project-mall/db";

export default async function AdminDashboardPage() {
  const pending = await listPendingProducts().catch(() => []);

  return (
    <section className="space-y-5">
      <h1 className="text-2xl font-bold tracking-tight">운영 대시보드</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">승인 대기 상품</p>
          <p className="text-3xl font-semibold">{pending.length}</p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">운영 정책</p>
          <p className="text-xl font-semibold">관리자 승인 후 노출</p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">결제 모드</p>
          <p className="text-xl font-semibold">모의결제</p>
        </article>
      </div>
    </section>
  );
}
