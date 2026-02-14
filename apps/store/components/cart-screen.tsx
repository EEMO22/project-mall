"use client";

import { useMemo } from "react";
import Image from "next/image";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useCartUiStore } from "@/components/use-cart-ui-store";

interface CartResponse {
  id: string;
  items: Array<{
    id: string;
    quantity: number;
    product: {
      id: string;
      title: string;
      priceKrw: number;
      images: Array<{ id: string; url: string }>;
    };
  }>;
}

async function fetchCart(): Promise<CartResponse | null> {
  const response = await fetch("/api/cart", {
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error("장바구니를 불러오지 못했습니다.");
  }

  return response.json();
}

async function patchItem(payload: { itemId: string; quantity: number }) {
  const response = await fetch(`/api/cart/items/${payload.itemId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ quantity: payload.quantity })
  });

  if (!response.ok) {
    throw new Error("수량 변경에 실패했습니다.");
  }
}

async function deleteItem(payload: { itemId: string }) {
  const response = await fetch(`/api/cart/items/${payload.itemId}`, {
    method: "DELETE"
  });

  if (!response.ok) {
    throw new Error("상품 삭제에 실패했습니다.");
  }
}

async function checkout() {
  const response = await fetch("/api/checkout/mock", {
    method: "POST"
  });

  if (!response.ok) {
    throw new Error("체크아웃에 실패했습니다.");
  }
}

export function CartScreen() {
  const queryClient = useQueryClient();
  const { selectedItemId, setSelectedItemId } = useCartUiStore();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["cart"],
    queryFn: fetchCart
  });

  const patchMutation = useMutation({
    mutationFn: patchItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    }
  });

  const deleteMutation = useMutation({
    mutationFn: deleteItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    }
  });

  const checkoutMutation = useMutation({
    mutationFn: checkout,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["cart"] });
      await queryClient.invalidateQueries({ queryKey: ["orders"] });
    }
  });

  const subtotal = useMemo(
    () =>
      (data?.items ?? []).reduce(
        (sum, item) => sum + item.product.priceKrw * item.quantity,
        0
      ),
    [data?.items]
  );

  const shipping = subtotal >= 50000 ? 0 : 3000;
  const total = subtotal + shipping;

  if (isLoading) {
    return <p className="text-sm text-slate-500">장바구니를 불러오는 중입니다...</p>;
  }

  if (isError) {
    return <p className="text-sm text-rose-600">장바구니 조회 중 오류가 발생했습니다.</p>;
  }

  if (!data || data.items.length === 0) {
    return <p className="text-sm text-slate-500">장바구니가 비어 있습니다.</p>;
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
      <ul className="space-y-3">
        {data.items.map((item) => (
          <li
            key={item.id}
            className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            onMouseEnter={() => setSelectedItemId(item.id)}
          >
            <div className="flex items-center gap-3">
              <Image
                src={item.product.images[0]?.url ?? "https://placehold.co/160x120?text=No+Image"}
                alt={item.product.title}
                width={160}
                height={120}
                className="h-20 w-24 rounded-md object-cover"
              />
              <div className="space-y-1">
                <p className="text-sm font-semibold">{item.product.title}</p>
                <p className="text-sm text-slate-500">{item.product.priceKrw.toLocaleString("ko-KR")} KRW</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="number"
                min={1}
                value={item.quantity}
                onChange={(event) =>
                  patchMutation.mutate({
                    itemId: item.id,
                    quantity: Number(event.target.value)
                  })
                }
                className="w-20 rounded-md border border-slate-300 px-2 py-1"
              />
              <button
                type="button"
                className="rounded-md border border-slate-300 px-2 py-1 text-xs text-slate-700 hover:bg-slate-50"
                onClick={() => deleteMutation.mutate({ itemId: item.id })}
              >
                삭제
              </button>
              {selectedItemId === item.id ? (
                <span className="text-xs text-cyan-700">수량 편집 중</span>
              ) : null}
            </div>
          </li>
        ))}
      </ul>

      <aside className="h-fit rounded-xl border border-cyan-100 bg-cyan-50 p-4 shadow-sm">
        <h2 className="text-sm font-semibold text-cyan-800">결제 요약</h2>
        <div className="mt-3 space-y-2 text-sm">
          <div className="flex items-center justify-between text-slate-600">
            <span>상품 금액</span>
            <span>{subtotal.toLocaleString("ko-KR")} KRW</span>
          </div>
          <div className="flex items-center justify-between text-slate-600">
            <span>배송비</span>
            <span>{shipping.toLocaleString("ko-KR")} KRW</span>
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-cyan-200 pt-2 text-base font-semibold text-slate-900">
            <span>합계</span>
            <span>{total.toLocaleString("ko-KR")} KRW</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => checkoutMutation.mutate()}
          disabled={checkoutMutation.isPending}
          className="mt-4 w-full rounded-md border border-cyan-700 bg-cyan-700 px-3 py-2 text-sm font-medium text-white hover:bg-cyan-800 disabled:opacity-60"
        >
          {checkoutMutation.isPending ? "결제 처리 중..." : "모의결제 진행"}
        </button>
      </aside>
    </div>
  );
}
