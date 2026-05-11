"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { createSupabaseBrowserClient } from "@/infrastructure/supabase/browser";
import { cartItemCount, useCartStore } from "@/store/cart-store";

export function CartNavLink() {
  const items = useCartStore((state) => state.items);
  const hasHydrated = useCartStore((state) => state.hasHydrated);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();

    supabase.auth.getSession().then(({ data }) => {
      setIsLoggedIn(Boolean(data.session?.user));
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(Boolean(session?.user));
    });

    return () => subscription.unsubscribe();
  }, []);

  const count = hasHydrated && isLoggedIn ? cartItemCount(items) : 0;

  return (
    <Link
      href="/cart"
      className="relative inline-flex items-center gap-2 rounded-full border border-black/20 px-3 py-1.5 text-sm hover:bg-black/5"
      aria-label={`Cart with ${count} item${count === 1 ? "" : "s"}`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <circle cx="9" cy="20" r="1.5" />
        <circle cx="17" cy="20" r="1.5" />
        <path d="M3 4h2l2.4 10.2a2 2 0 0 0 2 1.5h7.8a2 2 0 0 0 2-1.6L21 7H7" />
      </svg>
      <span>Cart</span>
      <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-black px-1.5 text-xs text-white">
        {count}
      </span>
    </Link>
  );
}
