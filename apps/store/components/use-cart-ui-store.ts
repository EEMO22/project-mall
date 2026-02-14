"use client";

import { create } from "zustand";

interface CartUiState {
  selectedItemId: string | null;
  setSelectedItemId: (itemId: string | null) => void;
}

export const useCartUiStore = create<CartUiState>((set) => ({
  selectedItemId: null,
  setSelectedItemId: (itemId) => set({ selectedItemId: itemId })
}));
