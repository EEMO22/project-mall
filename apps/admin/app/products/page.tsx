import { listPendingProducts } from "@project-mall/db";
import { approveProductAction, rejectProductAction } from "@/app/products/actions";

export default async function ModerationPage() {
  const pending = await listPendingProducts().catch(() => []);

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight">상품 검수 대기열</h1>
      <p className="text-sm text-slate-600">승인 또는 반려를 통해 스토어 노출 상태를 관리합니다.</p>

      <ul className="space-y-3">
        {pending.length === 0 ? (
          <li className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-500 shadow-sm">
            검수 대기 상품이 없습니다.
          </li>
        ) : (
          pending.map((product) => (
            <li key={product.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-3 space-y-1">
                <h2 className="text-lg font-semibold">{product.title}</h2>
                <p className="text-sm text-slate-600">판매자: {product.seller.name ?? product.seller.email}</p>
                <p className="text-sm text-slate-600">가격: {product.priceKrw.toLocaleString("ko-KR")} KRW</p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <form action={approveProductAction}>
                  <input type="hidden" name="productId" value={product.id} />
                  <button
                    type="submit"
                    className="rounded-md border border-emerald-700 bg-emerald-700 px-3 py-2 text-sm font-medium text-white"
                  >
                    승인
                  </button>
                </form>

                <form action={rejectProductAction} className="flex items-center gap-2">
                  <input type="hidden" name="productId" value={product.id} />
                  <input
                    type="text"
                    name="reason"
                    placeholder="반려 사유"
                    className="rounded-md border border-slate-300 px-2 py-2 text-sm"
                  />
                  <button
                    type="submit"
                    className="rounded-md border border-rose-700 bg-rose-700 px-3 py-2 text-sm font-medium text-white"
                  >
                    반려
                  </button>
                </form>
              </div>
            </li>
          ))
        )}
      </ul>
    </section>
  );
}
