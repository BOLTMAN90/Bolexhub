"use client";

import { useEffect } from "react";

import { useCartStore } from "@/store/cart-store";

export function CheckoutSuccessClient() {
  const clearCart = useCartStore((state) => state.clearCart);

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return null;
}
