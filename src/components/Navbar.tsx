"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { AuthActions } from "@/components/AuthActions";
import { CartNavLink } from "@/components/CartNavLink";
import { ThemeToggle } from "@/components/ThemeToggle";
import { createSupabaseBrowserClient } from "@/infrastructure/supabase/browser";

const categoryLinks = [
  { href: "/products?category=kids", label: "Kids" },
  { href: "/products?category=teen", label: "Teen" },
  { href: "/products?category=youth", label: "Youth" },
  { href: "/products?category=adult", label: "Adult" },
  { href: "/testimonials", label: "Testimonials" },
];

export function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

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
    });

    return () => {
      isActive = false;
      subscription.unsubscribe();
    };
  }, []);

  return (
    <header className="sticky top-0 z-20 border-b border-black/10 bg-white/90">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex min-h-16 w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-2"
      >
        <Link href="/" className="text-lg font-semibold tracking-tight">
          bolexhub
        </Link>

        <div className="flex items-center gap-4 text-sm">
          {categoryLinks.map((item) => (
            <Link key={item.href} href={item.href} className="hover:underline">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4 text-sm">
          <CartNavLink />
          <ThemeToggle />
          <AuthActions initialIsLoggedIn={isLoggedIn} />
        </div>
      </nav>
    </header>
  );
}
