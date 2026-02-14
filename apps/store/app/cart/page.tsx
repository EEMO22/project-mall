import Link from "next/link";
import { CartScreen } from "@/components/cart-screen";
import { auth } from "@/auth";

export default async function CartPage() {
  const session = await auth();

  if (!session?.user?.id) {
    return (
      <section className="space-y-4 rounded-2xl border border-amber-200 bg-amber-50 p-6">
        <h1 className="text-2xl font-bold tracking-tight">장바구니</h1>
        <p className="text-sm text-amber-800">장바구니는 로그인한 사용자만 사용할 수 있습니다.</p>
        <Link
          href="/login"
          className="inline-flex rounded-md border border-amber-700 bg-amber-700 px-3 py-2 text-sm font-medium text-white"
        >
          로그인하러 가기
        </Link>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight">장바구니</h1>
      <CartScreen />
    </section>
  );
}
