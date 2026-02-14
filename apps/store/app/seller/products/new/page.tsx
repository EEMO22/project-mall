import { auth } from "@/auth";
import { SellerProductForm } from "@/components/seller-product-form";

export default async function NewProductPage() {
  const session = await auth();

  if (!session?.user?.id || (session.user.role !== "SELLER" && session.user.role !== "ADMIN")) {
    return (
      <section className="space-y-4 rounded-2xl border border-rose-200 bg-rose-50 p-6">
        <h1 className="text-2xl font-bold tracking-tight">상품 등록</h1>
        <p className="text-sm text-rose-700">판매자 권한이 있는 계정에서만 상품을 등록할 수 있습니다.</p>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight">상품 등록</h1>
      <p className="text-sm text-slate-600">
        상품은 임시저장으로 시작합니다. 내용 점검 후 셀러 센터에서 승인 요청을 진행하세요.
      </p>
      <SellerProductForm />
    </section>
  );
}
