"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { CartItem, Product, ProductSize } from "@/types";

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product, size: ProductSize, quantity?: number) => void;
  setQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
}

export const itemKey = (productId: number, sizeId: string) => `${productId}:${sizeId}`;

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      addItem: (product, size, quantity = 1) =>
        set((state) => {
          const key = itemKey(product.id, size.id);
          const existing = state.items.find((i) => i.key === key);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.key === key ? { ...i, quantity: Math.min(i.quantity + quantity, 99) } : i,
              ),
            };
          }
          const item: CartItem = {
            key,
            productId: product.id,
            slug: product.slug,
            image: product.images[0],
            sizeId: size.id,
            price: size.price,
            quantity,
          };
          return { items: [...state.items, item] };
        }),
      setQuantity: (key, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((i) => i.key !== key)
              : state.items.map((i) => (i.key === key ? { ...i, quantity: Math.min(quantity, 99) } : i)),
        })),
      removeItem: (key) => set((state) => ({ items: state.items.filter((i) => i.key !== key) })),
      clear: () => set({ items: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
    }),
    {
      name: "chizkeyk-cart",
      version: 3,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
      // v3: menu rebuilt from Instagram with new product ids — drop older carts.
      migrate: () => ({ items: [] }) as Partial<CartState>,
      // Rehydrated manually after mount (see CartHydrator) to avoid SSR mismatches.
      skipHydration: true,
    },
  ),
);
