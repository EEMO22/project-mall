import { Sparkles, ShieldCheck, StoreIcon } from "lucide-react";
import { listApprovedProducts } from "@project-mall/db";
import { ItemCard } from "@project-mall/ui";
import Link from "next/link";
import { mockProducts } from "@/lib/mock-data";
import { toProductStatusLabel } from "@/lib/labels";
import { auth } from "@/auth";

export default async function HomePage() {
  const session = await auth();
  const role = session?.user?.role;

  const products = await listApprovedProducts().catch(() => []);

  const viewModels =
    products.length > 0
      ? products.map((product) => ({
          id: product.id,
          title: product.title,
          sellerName: product.seller.name ?? "이름 없는 셀러",
          priceKrw: product.priceKrw,
          imageUrl: product.images[0]?.url ?? "https://placehold.co/600x400?text=No+Image",
          statusLabel: toProductStatusLabel(product.status)
        }))
      : mockProducts;

  return (
    <section className="space-y-8">
      <header className="relative overflow-hidden rounded-3xl border border-cyan-100 bg-white p-8 shadow-sm">
        <div className="absolute -right-12 -top-20 h-56 w-56 rounded-full bg-cyan-100/60 blur-3xl" />
        <div className="absolute -left-16 -bottom-24 h-56 w-56 rounded-full bg-emerald-100/50 blur-3xl" />

        <div className="relative space-y-4">
          <p className="inline-flex items-center gap-2 rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700">
            <Sparkles className="h-4 w-4" />
            크리에이터 마켓플레이스
          </p>
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            취향을 고르는 쇼핑,
            <br />
            프로젝트 몰
          </h1>
          <p className="max-w-2xl text-sm text-slate-600 sm:text-base">
            승인된 셀러의 제작 상품만 모아 보여주는 큐레이션 마켓입니다.
            <br />
            상품 탐색부터 장바구니, 모의결제까지 한 번에 테스트할 수 있습니다.
          </p>

          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <span className="rounded-full bg-slate-100 px-3 py-1">승인 상품 {viewModels.length}개</span>
            {role === "SELLER" || role === "ADMIN" ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-emerald-700">
                <StoreIcon className="h-3.5 w-3.5" />
                셀러 기능 사용 가능
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-amber-700">
                <ShieldCheck className="h-3.5 w-3.5" />
                로그인 후 권한별 메뉴 활성화
              </span>
            )}
          </div>
        </div>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {viewModels.map((item) => (
          <Link key={item.id} href={`/product/${item.id}`}>
            <ItemCard item={item} actionLabel="상품 보기" className="h-full shadow-sm transition hover:-translate-y-1 hover:shadow-md" />
          </Link>
        ))}
      </div>
    </section>
  );
}
