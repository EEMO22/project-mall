import type { ItemCardModel } from "@project-mall/ui";

export const mockProducts: ItemCardModel[] = [
  {
    id: "mock-ceramic-cup",
    title: "Handcrafted Ceramic Cup",
    sellerName: "Studio Noon",
    priceKrw: 28000,
    imageUrl:
      "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=800&q=80",
    statusLabel: "승인 완료"
  },
  {
    id: "mock-leather-wallet",
    title: "Minimal Leather Wallet",
    sellerName: "Oak Bench",
    priceKrw: 45000,
    imageUrl:
      "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
    statusLabel: "승인 완료"
  }
];
