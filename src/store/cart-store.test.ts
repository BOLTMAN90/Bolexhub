import { describe, expect, it } from "vitest";

import {
  cartItemCount,
  cartSubtotal,
  normalizeCartItems,
  type CartItem,
} from "@/store/cart-store";

describe("cart store utils", () => {
  it("normalizes duplicate items and clamps quantity", () => {
    const input: CartItem[] = [
      {
        id: "p-1",
        name: "Item 1",
        price: 10,
        image_url: "/img-1.jpg",
        quantity: 19,
      },
      {
        id: "p-1",
        name: "Item 1",
        price: 10,
        image_url: "/img-1.jpg",
        quantity: 10,
      },
      {
        id: "p-2",
        name: "Item 2",
        price: 5,
        image_url: "/img-2.jpg",
        quantity: 0,
      },
    ];

    const normalized = normalizeCartItems(input);

    expect(normalized).toHaveLength(2);
    expect(normalized[0]).toMatchObject({ id: "p-1", quantity: 20 });
    expect(normalized[1]).toMatchObject({ id: "p-2", quantity: 1 });
  });

  it("calculates total quantity and subtotal", () => {
    const items: CartItem[] = [
      {
        id: "p-1",
        name: "Item 1",
        price: 10,
        image_url: "/img-1.jpg",
        quantity: 2,
      },
      {
        id: "p-2",
        name: "Item 2",
        price: 12.5,
        image_url: "/img-2.jpg",
        quantity: 3,
      },
    ];

    expect(cartItemCount(items)).toBe(5);
    expect(cartSubtotal(items)).toBe(57.5);
  });
});
