import Link from "next/link";
import { auth } from "@/auth";
import { listSellerProducts } from "@project-mall/db";
import { submitProductAction } from "@/app/seller/actions";
import { toProductStatusLabel } from "@/lib/labels";

export default async function SellerPage() {
  const session = await auth();

  if (!session?.user?.id) {
    return (
      <section className="space-y-4 rounded-2xl border border-amber-200 bg-amber-50 p-6">
        <h1 className="text-2xl font-bold tracking-tight">셀러 센터</h1>
        <p className="text-sm text-amber-800">셀러 기능은 로그인 후 사용할 수 있습니다.</p>
        <Link
          href="/login"
          className="inline-flex rounded-md border border-amber-700 bg-amber-700 px-3 py-2 text-sm font-medium text-white"
        >
          로그인하러 가기
        </Link>
      </section>
    );
  }

  const role = session.user.role;
  const canSell = role === "SELLER" || role === "ADMIN";

  if (!canSell) {
    return (
      <section className="space-y-4 rounded-2xl border border-rose-200 bg-rose-50 p-6">
        <h1 className="text-2xl font-bold tracking-tight">셀러 센터</h1>
        <p className="text-sm text-rose-700">
          현재 계정은 판매자 권한이 없습니다. 판매자 권한 부여 후 다시 시도해주세요.
        </p>
      </section>
    );
  }

  const products = await listSellerProducts(session.user.id).catch(() => []);

  return (
    <section className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">셀러 센터</h1>
          <p className="text-sm text-slate-600">상품을 등록하고 승인 요청 상태를 확인하세요.</p>
        </div>
        <Link
          href="/seller/products/new"
          className="rounded-md border border-cyan-700 bg-cyan-700 px-3 py-2 text-sm font-medium text-white hover:bg-cyan-800"
        >
          새 상품 등록
        </Link>
      </header>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-4 py-3">상품명</th>
              <th className="px-4 py-3">가격</th>
              <th className="px-4 py-3">상태</th>
              <th className="px-4 py-3">작업</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td className="px-4 py-6 text-slate-500" colSpan={4}>
                  등록한 상품이 없습니다.
                </td>
              </tr>
            ) : (
              products.map((product) => {
                const canSubmit = product.status === "DRAFT" || product.status === "REJECTED";

                return (
                  <tr key={product.id} className="border-t border-slate-200">
                    <td className="px-4 py-3">{product.title}</td>
                    <td className="px-4 py-3">{product.priceKrw.toLocaleString("ko-KR")} KRW</td>
                    <td className="px-4 py-3">{toProductStatusLabel(product.status)}</td>
                    <td className="px-4 py-3">
                      {canSubmit ? (
                        <form action={submitProductAction}>
                          <input type="hidden" name="productId" value={product.id} />
                          <button
                            type="submit"
                            className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            승인 요청
                          </button>
                        </form>
                      ) : (
                        <span className="text-xs text-slate-500">요청 불가</span>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
