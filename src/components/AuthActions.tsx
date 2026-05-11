"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { LogoutButton } from "@/features/auth/LogoutButton";
import { createSupabaseBrowserClient } from "@/infrastructure/supabase/browser";

type AuthActionsProps = {
  initialIsLoggedIn: boolean;
};

export function AuthActions({ initialIsLoggedIn }: AuthActionsProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(initialIsLoggedIn);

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

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  if (isLoggedIn) {
    return (
      <>
        <Link href="/profile" className="hover:underline">
          Profile
        </Link>
        <LogoutButton />
      </>
    );
  }

  return (
    <>
      <Link href="/auth/signup" className="hover:underline">
        Create account
      </Link>
      <Link href="/auth/login" className="hover:underline">
        Login
      </Link>
    </>
  );
}
