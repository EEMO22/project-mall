import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getProductById } from "@project-mall/db";
import { addCartItemAction } from "@/app/cart/actions";
import { mockProducts } from "@/lib/mock-data";
import { auth } from "@/auth";

interface ProductPageParams {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: ProductPageParams) {
  const { id } = await params;
  const session = await auth();

  const product = await getProductById(id).catch(() => null);

  if (!product) {
    const mock = mockProducts.find((item) => item.id === id);

    if (!mock) {
      notFound();
    }

    return (
      <article className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <Image
          src={mock.imageUrl}
          alt={mock.title}
          width={1200}
          height={720}
          className="h-72 w-full rounded-xl object-cover"
        />
        <h1 className="text-2xl font-bold tracking-tight">{mock.title}</h1>
        <p className="text-sm text-slate-500">판매자 {mock.sellerName}</p>
        <p className="text-xl font-semibold">{mock.priceKrw.toLocaleString("ko-KR")} KRW</p>
      </article>
    );
  }

  return (
    <article className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <Image
        src={product.images[0]?.url ?? "https://placehold.co/600x400?text=No+Image"}
        alt={product.title}
        width={1200}
        height={720}
        className="h-72 w-full rounded-xl object-cover"
      />

      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight">{product.title}</h1>
        <p className="text-sm text-slate-500">판매자 {product.seller.name ?? product.seller.email}</p>
        <p className="text-xl font-semibold">{product.priceKrw.toLocaleString("ko-KR")} KRW</p>
      </div>

      <div className="rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
        <p dangerouslySetInnerHTML={{ __html: product.descriptionHtml }} />
      </div>

      {session?.user?.id ? (
        <form action={addCartItemAction} className="flex items-center gap-3">
          <input type="hidden" name="productId" value={product.id} />
          <input
            type="number"
            name="quantity"
            defaultValue={1}
            min={1}
            className="w-24 rounded-md border border-slate-300 px-3 py-2"
          />
          <button
            type="submit"
            className="rounded-md border border-cyan-700 bg-cyan-700 px-4 py-2 text-sm font-medium text-white hover:bg-cyan-800"
          >
            장바구니 담기
          </button>
        </form>
      ) : (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <p className="text-sm text-amber-800">장바구니 담기 기능은 로그인 후 사용할 수 있습니다.</p>
          <Link
            href="/login"
            className="mt-3 inline-flex rounded-md border border-amber-700 bg-amber-700 px-3 py-2 text-sm font-medium text-white"
          >
            로그인하러 가기
          </Link>
        </div>
      )}
    </article>
  );
}
