import Link from "next/link";
import { listOrdersByUserId } from "@project-mall/db";
import { getRequestUser } from "@/lib/session";
import { auth } from "@/auth";
import { toOrderStatusLabel } from "@/lib/labels";

export default async function OrdersPage() {
  const session = await auth();

  if (!session?.user?.id) {
    return (
      <section className="space-y-4 rounded-2xl border border-amber-200 bg-amber-50 p-6">
        <h1 className="text-2xl font-bold tracking-tight">주문내역</h1>
        <p className="text-sm text-amber-800">주문내역은 로그인한 사용자만 확인할 수 있습니다.</p>
        <Link
          href="/login"
          className="inline-flex rounded-md border border-amber-700 bg-amber-700 px-3 py-2 text-sm font-medium text-white"
        >
          로그인하러 가기
        </Link>
      </section>
    );
  }

  const user = await getRequestUser();
  const orders = await listOrdersByUserId(user.id).catch(() => []);

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight">주문내역</h1>
      <ul className="space-y-3">
        {orders.length === 0 ? (
          <li className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-500">주문 내역이 없습니다.</li>
        ) : (
          orders.map((order) => (
            <li key={order.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-slate-500">주문번호 #{order.id}</p>
                <span className="rounded-full bg-cyan-100 px-2 py-1 text-xs font-semibold text-cyan-700">
                  {toOrderStatusLabel(order.status)}
                </span>
              </div>
              <p className="mt-2 text-base font-semibold">{order.totalKrw.toLocaleString("ko-KR")} KRW</p>
              <p className="text-xs text-slate-500">상품 {order.items.length}개</p>
            </li>
          ))
        )}
      </ul>
    </section>
  );
}
