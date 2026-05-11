"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import type { LoginInput, SignUpInput } from "@/features/auth/schemas";
import { loginSchema, signUpSchema } from "@/features/auth/schemas";
import { createSupabaseBrowserClient } from "@/infrastructure/supabase/browser";
import { useCartStore } from "@/store/cart-store";

type AuthMode = "login" | "signup";

type AuthFormProps = {
  mode: AuthMode;
};

const initialState = {
  email: "",
  password: "",
  name: "",
};

export function AuthForm({ mode }: AuthFormProps) {
  const [form, setForm] = useState(initialState);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const cartItems = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);

  const mergeGuestCart = async () => {
    if (cartItems.length === 0) {
      return;
    }

    try {
      const response = await fetch("/api/cart/merge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cartItems }),
      });

      if (response.ok) {
        clearCart();
      }
    } catch {
      // Backend cart sync is optional and should not block login flow.
    }
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = createSupabaseBrowserClient();

      if (mode === "signup") {
        const parsed = signUpSchema.parse(form) as SignUpInput;

        const { error: signUpError } = await supabase.auth.signUp({
          email: parsed.email,
          password: parsed.password,
          options: {
            data: { name: parsed.name },
          },
        });

        if (signUpError) {
          throw signUpError;
        }
      } else {
        const parsed = loginSchema.parse(form) as LoginInput;
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: parsed.email,
          password: parsed.password,
        });

        if (signInError) {
          throw signInError;
        }
      }

      await mergeGuestCart();

      const next = searchParams.get("next") || "/";
      router.replace(next);
      router.refresh();
    } catch (submitError) {
      const message =
        submitError instanceof Error
          ? submitError.message
          : "Unable to continue. Please try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const onGoogleAuth = async () => {
    setError(null);
    setLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const next = searchParams.get("next") || "/";
      const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`;

      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo,
          queryParams: {
            prompt: "select_account",
          },
        },
      });

      if (oauthError) {
        throw oauthError;
      }
    } catch (oauthError) {
      const message =
        oauthError instanceof Error
          ? oauthError.message
          : "Unable to continue with Google. Please try again.";
      setError(message);
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="w-full max-w-md space-y-4 rounded-2xl border border-black/10 bg-white p-6 shadow-sm"
    >
      <h1 className="text-2xl font-semibold text-black">
        {mode === "signup" ? "Create your account" : "Welcome back"}
      </h1>

      {mode === "signup" && (
        <label className="block space-y-1">
          <span className="text-sm text-black/70">Full Name</span>
          <input
            value={form.name}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, name: event.target.value }))
            }
            className="w-full rounded-lg border border-black/20 px-3 py-2 outline-none focus:border-black"
            placeholder="Jane Doe"
            autoComplete="name"
          />
        </label>
      )}

      <label className="block space-y-1">
        <span className="text-sm text-black/70">Email</span>
        <input
          type="email"
          value={form.email}
          onChange={(event) =>
            setForm((prev) => ({ ...prev, email: event.target.value }))
          }
          className="w-full rounded-lg border border-black/20 px-3 py-2 outline-none focus:border-black"
          placeholder="you@example.com"
          autoComplete="email"
          required
        />
      </label>

      <label className="block space-y-1">
        <span className="text-sm text-black/70">Password</span>
        <input
          type="password"
          value={form.password}
          onChange={(event) =>
            setForm((prev) => ({ ...prev, password: event.target.value }))
          }
          className="w-full rounded-lg border border-black/20 px-3 py-2 outline-none focus:border-black"
          placeholder="********"
          autoComplete={mode === "signup" ? "new-password" : "current-password"}
          required
        />
      </label>

      {error && (
        <p
          role="alert"
          aria-live="polite"
          className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-black px-4 py-2 text-white transition hover:bg-black/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading
          ? "Please wait..."
          : mode === "signup"
            ? "Create account"
            : "Log in"}
      </button>

      <div className="flex items-center gap-3 text-xs text-black/60">
        <span className="h-px flex-1 bg-black/15" />
        <span>or</span>
        <span className="h-px flex-1 bg-black/15" />
      </div>

      <button
        type="button"
        disabled={loading}
        onClick={onGoogleAuth}
        className="w-full rounded-lg border border-black/20 px-4 py-2 text-sm font-medium text-black transition hover:bg-black/5 disabled:cursor-not-allowed disabled:opacity-60"
      >
        Continue with Google
      </button>
    </form>
  );
}
