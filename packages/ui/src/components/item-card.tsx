"use client";

import { createContext, useContext, type ReactNode } from "react";
import Image from "next/image";
import { cn } from "../cn";
import { Button } from "./button";

export interface ItemCardModel {
  id: string;
  title: string;
  sellerName: string;
  priceKrw: number;
  imageUrl: string;
  statusLabel?: string;
}

interface ItemCardContextValue {
  item: ItemCardModel;
}

const ItemCardContext = createContext<ItemCardContextValue | null>(null);

function useItemCardContext() {
  const context = useContext(ItemCardContext);

  if (!context) {
    throw new Error("ItemCard subcomponents must be rendered inside <ItemCard />.");
  }

  return context;
}

export interface ItemCardProps {
  item: ItemCardModel;
  actionLabel?: string | undefined;
  onAction?: ((itemId: string) => void) | undefined;
  children?: ReactNode | undefined;
  className?: string | undefined;
}

export function ItemCard({
  item,
  actionLabel = "장바구니 담기",
  onAction,
  children,
  className
}: ItemCardProps) {
  return (
    <ItemCardContext.Provider value={{ item }}>
      <article
        className={cn(
          "overflow-hidden rounded-2xl border border-slate-200 bg-white",
          className
        )}
      >
        {children ?? (
          <>
            <ItemCardImage />
            <ItemCardBody />
            <ItemCardFooter actionLabel={actionLabel} onAction={onAction} />
          </>
        )}
      </article>
    </ItemCardContext.Provider>
  );
}

export function ItemCardImage() {
  const { item } = useItemCardContext();

  return (
    <div className="relative w-full overflow-hidden bg-slate-100" style={{ minHeight: "12rem" }}>
      <Image
        src={item.imageUrl}
        alt={item.title}
        width={800}
        height={600}
        sizes="(max-width: 768px) 100vw, 33vw"
        className="h-48 w-full object-cover"
      />
      {item.statusLabel ? (
        <span className="absolute left-3 top-3 rounded-full bg-cyan-50 px-2 py-1 text-xs font-semibold text-cyan-700">
          {item.statusLabel}
        </span>
      ) : null}
    </div>
  );
}

export function ItemCardBody() {
  const { item } = useItemCardContext();

  return (
    <div className="space-y-2 p-4">
      <p className="text-xs font-medium uppercase tracking-wider text-slate-500">{item.sellerName}</p>
      <h3 className="line-clamp-2 text-base font-semibold text-slate-900">{item.title}</h3>
      <p className="text-lg font-bold text-slate-900">{item.priceKrw.toLocaleString("ko-KR")} KRW</p>
    </div>
  );
}

export interface ItemCardFooterProps {
  actionLabel?: string | undefined;
  onAction?: ((itemId: string) => void) | undefined;
}

export function ItemCardFooter({ actionLabel = "장바구니 담기", onAction }: ItemCardFooterProps) {
  const { item } = useItemCardContext();

  return (
    <div className="border-t border-slate-200 p-4">
      <Button className="w-full" onClick={() => onAction?.(item.id)}>
        {actionLabel}
      </Button>
    </div>
  );
}
