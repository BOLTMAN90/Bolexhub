"use client";

import { useRouter } from "next/navigation";

import { createSupabaseBrowserClient } from "@/infrastructure/supabase/browser";

export function LogoutButton() {
  const router = useRouter();

  const onLogout = async () => {
    const supabase = createSupabaseBrowserClient();
    await supabase.auth.signOut();
    router.replace("/auth/login");
    router.refresh();
  };

  return (
    <button
      onClick={onLogout}
      className="rounded-lg border border-black/20 px-3 py-2 text-sm font-medium transition hover:bg-black/5"
      type="button"
    >
      Logout
    </button>
  );
}
