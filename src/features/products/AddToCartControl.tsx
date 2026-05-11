"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";

import { createSupabaseBrowserClient } from "@/infrastructure/supabase/browser";
import { useCartStore } from "@/store/cart-store";
import type { Product } from "@/types/product";

type AddToCartControlProps = {
  product: Product;
};

export function AddToCartControl({ product }: AddToCartControlProps) {
  const [quantity, setQuantity] = useState(1);
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const router = useRouter();
  const pathname = usePathname();

  const addToCart = async () => {
    setLoading(true);
    setStatus(null);

    try {
      const supabase = createSupabaseBrowserClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setStatus("Please register or log in before adding to cart.");
        router.push(`/auth/signup?next=${encodeURIComponent(pathname || "/products")}`);
        return;
      }

      addItem(product, "Default", quantity);
      setStatus(`Added ${quantity} item(s) to cart.`);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to add item. Please try again.";
      setStatus(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <label htmlFor="qty" className="text-sm font-medium text-black/70">
          Quantity
        </label>
        <div className="inline-flex items-center overflow-hidden rounded-full border border-black/20">
          <button
            type="button"
            onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
            className="px-3 py-1.5 text-base hover:bg-black/5"
            aria-label="Decrease quantity"
          >
            -
          </button>
          <input
            id="qty"
            type="number"
            min={1}
            max={10}
            value={quantity}
            onChange={(event) => {
              const parsed = Number(event.target.value);
              const safeValue = Number.isNaN(parsed)
                ? 1
                : Math.min(10, Math.max(1, parsed));
              setQuantity(safeValue);
            }}
            className="w-14 border-x border-black/20 bg-transparent px-2 py-1.5 text-center"
          />
          <button
            type="button"
            onClick={() => setQuantity((prev) => Math.min(10, prev + 1))}
            className="px-3 py-1.5 text-base hover:bg-black/5"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </div>
      <button
        type="button"
        onClick={addToCart}
        disabled={loading}
        className="w-full rounded-full bg-black px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-white transition hover:-translate-y-0.5 hover:bg-black/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Please wait..." : "Add to cart"}
      </button>
      {status ? <p className="text-sm text-black/75">{status}</p> : null}
    </div>
  );
}
