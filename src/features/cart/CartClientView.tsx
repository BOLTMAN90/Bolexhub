"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { createSupabaseBrowserClient } from "@/infrastructure/supabase/browser";
import { formatCurrency } from "@/lib/format/currency";
import { cartItemCount, cartSubtotal, useCartStore } from "@/store/cart-store";

type CheckoutQuote = {
  subtotal: number;
  discountAmount: number;
  total: number;
  discountEligible: boolean;
  discountRemaining: number;
};

export function CartClientView() {
  const items = useCartStore((state) => state.items);
  const hasHydrated = useCartStore((state) => state.hasHydrated);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const clearCart = useCartStore((state) => state.clearCart);
  const router = useRouter();
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [quote, setQuote] = useState<CheckoutQuote | null>(null);

  useEffect(() => {
    let isActive = true;
    const supabase = createSupabaseBrowserClient();

    supabase.auth.getSession().then(({ data }) => {
      if (!isActive) return;
      setIsLoggedIn(Boolean(data.session?.user));
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!isActive) return;
      setIsLoggedIn(Boolean(session?.user));
      if (!session?.user) {
        setQuote(null);
      }
    });

    return () => {
      isActive = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    let isActive = true;

    const loadQuote = async () => {
      if (!isLoggedIn || items.length === 0) {
        setQuote(null);
        return;
      }

      try {
        const response = await fetch("/api/checkout/quote", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ items }),
        });
        if (!response.ok) {
          if (isActive) setQuote(null);
          return;
        }
        const data = (await response.json()) as CheckoutQuote;
        if (isActive) setQuote(data);
      } catch {
        if (isActive) setQuote(null);
      }
    };

    loadQuote();

    return () => {
      isActive = false;
    };
  }, [isLoggedIn, items]);

  const proceedToCheckout = async () => {
    setCheckoutLoading(true);
    setCheckoutError(null);

    try {
      router.push("/checkout/google-pay");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unable to start checkout.";
      setCheckoutError(message);
    } finally {
      setCheckoutLoading(false);
    }
  };

  if (!hasHydrated) {
    return (
      <section className="rounded-3xl border border-black/10 bg-white p-6 text-black/60">
        Loading cart...
      </section>
    );
  }

  if (!isLoggedIn) {
    return (
      <section className="rounded-3xl border border-black/10 bg-white p-8 text-center">
        <p className="text-black/70">Please log in to view and use your cart.</p>
        <Link
          href="/auth/login?next=/cart"
          className="mt-4 inline-block rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white hover:bg-black/90"
        >
          Log in
        </Link>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="rounded-3xl border border-black/10 bg-white p-8 text-center">
        <p className="text-black/70">Your cart is empty.</p>
        <Link
          href="/products"
          className="mt-4 inline-block rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white hover:bg-black/90"
        >
          Continue shopping
        </Link>
      </section>
    );
  }

  const itemCount = cartItemCount(items);
  const subtotal = cartSubtotal(items);
  const discountAmount = quote?.discountAmount ?? 0;
  const totalAfterDiscount = quote?.total ?? subtotal;

  return (
    <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
      <section className="space-y-4">
        {items.map((item) => (
          <article
            key={item.item_key ?? `${item.id}__${item.color ?? "Default"}`}
            className="grid gap-4 rounded-3xl border border-black/10 bg-white p-4 shadow-sm sm:grid-cols-[110px_1fr]"
          >
            <div className="relative aspect-square overflow-hidden rounded-xl">
              <Image src={item.image_url} alt={item.name} fill sizes="100px" className="object-cover" />
            </div>
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-lg font-semibold text-black">{item.name}</h2>
                <button
                  type="button"
                  onClick={() =>
                    removeItem(item.item_key ?? `${item.id}__${item.color ?? "Default"}`)
                  }
                  className="text-sm text-red-700 underline"
                >
                  Remove
                </button>
              </div>
              <p className="text-sm text-black/70">{formatCurrency(item.price)} each</p>
              <p className="text-sm text-black/70">Style: {item.color}</p>
              <div className="flex items-center gap-3">
                <label htmlFor={`qty-${item.id}`} className="text-sm text-black/70">
                  Quantity
                </label>
                <input
                  id={`qty-${item.item_key ?? `${item.id}__${item.color ?? "Default"}`}`}
                  type="number"
                  min={1}
                  max={20}
                  value={item.quantity}
                  onChange={(event) => {
                    const value = Number(event.target.value);
                    const safeValue = Number.isNaN(value) ? 1 : Math.min(20, Math.max(1, value));
                    updateQuantity(
                      item.item_key ?? `${item.id}__${item.color ?? "Default"}`,
                      safeValue,
                    );
                  }}
                  className="w-20 rounded-full border border-black/20 px-3 py-2"
                />
              </div>
            </div>
          </article>
        ))}
      </section>

      <aside className="h-fit rounded-3xl border border-black/10 bg-white p-6 shadow-sm lg:sticky lg:top-24">
        <h2 className="text-xl font-semibold text-black">Summary</h2>
        <div className="mt-4 space-y-2 text-sm text-black/75">
          <p className="flex items-center justify-between">
            <span>Total items</span>
            <span>{itemCount}</span>
          </p>
          <p className="flex items-center justify-between">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </p>
          {quote?.discountEligible ? (
            <>
              <p className="flex items-center justify-between text-green-700">
                <span>New user discount (15%)</span>
                <span>-{formatCurrency(discountAmount)}</span>
              </p>
              <p className="flex items-center justify-between font-semibold text-black">
                <span>Total after discount</span>
                <span>{formatCurrency(totalAfterDiscount)}</span>
              </p>
              <p className="text-xs text-black/60">
                {quote.discountRemaining} discounted purchase(s) remaining.
              </p>
            </>
          ) : (
            <p className="flex items-center justify-between font-semibold text-black">
              <span>Total</span>
              <span>{formatCurrency(subtotal)}</span>
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={proceedToCheckout}
          disabled={checkoutLoading}
          className="mt-5 w-full rounded-full bg-black px-4 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white hover:bg-black/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {checkoutLoading ? "Redirecting..." : "Proceed to Checkout"}
        </button>
        {checkoutError ? (
          <p className="mt-2 text-sm text-red-700">{checkoutError}</p>
        ) : null}
        <button
          type="button"
          onClick={clearCart}
          className="mt-3 w-full rounded-full border border-black/20 px-4 py-2.5 text-sm font-medium hover:bg-black/5"
        >
          Clear Cart
        </button>
      </aside>
    </div>
  );
}
