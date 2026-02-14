import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import { ItemCard } from "../components/item-card";

describe("ItemCard", () => {
  it("triggers action callback with item id", () => {
    const onAction = vi.fn();

    render(
      <ItemCard
        item={{
          id: "item-1",
          title: "Handmade Notebook",
          sellerName: "Paper Lab",
          priceKrw: 12000,
          imageUrl: "https://example.com/image.jpg"
        }}
        onAction={onAction}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "장바구니 담기" }));

    expect(onAction).toHaveBeenCalledWith("item-1");
  });
});
