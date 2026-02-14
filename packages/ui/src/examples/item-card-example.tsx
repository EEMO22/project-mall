import { ShoppingCart } from "lucide-react";
import { ItemCard } from "../components/item-card";

export function ItemCardExample() {
  return (
    <div className="max-w-xs">
      <ItemCard
        item={{
          id: "sample-1",
          title: "핸드메이드 세라믹 컵",
          sellerName: "스튜디오 눈",
          priceKrw: 28000,
          imageUrl:
            "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=800&q=80",
          statusLabel: "승인 완료"
        }}
        actionLabel="장바구니 담기"
      />
      <p className="mt-3 inline-flex items-center gap-2 text-xs text-slate-500">
        <ShoppingCart className="h-3 w-3" />
        상위 컴포넌트 props만으로 하위 구성요소가 동작합니다.
      </p>
    </div>
  );
}
