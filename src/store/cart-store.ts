"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { Product } from "@/types/product";

export type CartItem = {
  item_key?: string;
  id: string;
  name: string;
  price: number;
  image_url: string;
  color?: string;
  quantity: number;
};

type CartStore = {
  items: CartItem[];
  hasHydrated: boolean;
  setItems: (items: CartItem[]) => void;
  addItem: (
    product: Product,
    color: string,
    quantity?: number,
    imageUrlOverride?: string,
  ) => void;
  removeItem: (itemKey: string) => void;
  updateQuantity: (itemKey: string, quantity: number) => void;
  clearCart: () => void;
  setHasHydrated: (value: boolean) => void;
};

const clampQuantity = (value: number) => Math.max(1, Math.min(20, value));

export const normalizeCartItems = (items: CartItem[]): CartItem[] => {
  const byId = new Map<string, CartItem>();

  items.forEach((item) => {
    if (!item?.id) {
      return;
    }

    const color = item.color || "Default";
    const itemKey = item.item_key || `${item.id}__${color}`;

    const safeQuantity = clampQuantity(item.quantity ?? 1);
    const existing = byId.get(itemKey);

    if (existing) {
      existing.quantity = clampQuantity(existing.quantity + safeQuantity);
      return;
    }

    byId.set(itemKey, {
      item_key: itemKey,
      id: item.id,
      name: item.name,
      price: item.price,
      image_url: item.image_url,
      color,
      quantity: safeQuantity,
    });
  });

  return Array.from(byId.values());
};

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      hasHydrated: false,
      setItems: (items) => set({ items: normalizeCartItems(items) }),
      addItem: (product, color, quantity = 1, imageUrlOverride) =>
        set((state) => {
          const safeQuantity = clampQuantity(quantity);
          const itemKey = `${product.id}__${color}`;
          const existing = state.items.find((item) => item.item_key === itemKey);

          if (existing) {
            return {
              items: state.items.map((item) =>
                item.item_key === itemKey
                  ? { ...item, quantity: clampQuantity(item.quantity + safeQuantity) }
                  : item,
              ),
            };
          }

          return {
            items: [
              ...state.items,
              {
                item_key: itemKey,
                id: product.id,
                name: product.name,
                price: product.price,
                image_url: imageUrlOverride ?? product.image_url,
                color,
                quantity: safeQuantity,
              },
            ],
          };
        }),
      removeItem: (itemKey) =>
        set((state) => ({
          items: state.items.filter((item) => item.item_key !== itemKey),
        })),
      updateQuantity: (itemKey, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.item_key === itemKey
              ? { ...item, quantity: clampQuantity(quantity) }
              : item,
          ),
        })),
      clearCart: () => set({ items: [] }),
      setHasHydrated: (value) => set({ hasHydrated: value }),
    }),
    {
      name: "bolexhub_cart_v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.setItems(state.items);
        }
        state?.setHasHydrated(true);
      },
    },
  ),
);

export const cartItemCount = (items: CartItem[]) =>
  items.reduce((total, item) => total + item.quantity, 0);

export const cartSubtotal = (items: CartItem[]) =>
  items.reduce((total, item) => total + item.price * item.quantity, 0);
