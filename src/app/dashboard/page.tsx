import Link from "next/link";

import { getOrCreateCurrentUserProfile } from "@/application/use-cases/profile";
import { LogoutButton } from "@/features/auth/LogoutButton";
import { getRequiredUser } from "@/lib/auth";

export default async function DashboardPage() {
  const { supabase, user } = await getRequiredUser();
  let profile: Awaited<ReturnType<typeof getOrCreateCurrentUserProfile>> | null =
    null;
  let setupRequired = false;

  try {
    profile = await getOrCreateCurrentUserProfile(supabase, user);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";

    if (message.startsWith("PROFILES_TABLE_MISSING:")) {
      setupRequired = true;
    } else {
      throw error;
    }
  }

  if (setupRequired || !profile) {
    return (
      <main className="mx-auto w-full max-w-3xl px-6 py-16">
        <section className="space-y-4 rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <h1 className="text-2xl font-semibold text-amber-900">
            One-time Supabase setup needed
          </h1>
          <p className="text-amber-900/90">
            Login worked, but your profile table is missing. Run
            <span className="mx-1 rounded bg-amber-100 px-1.5 py-0.5 font-mono text-sm">
              supabase/step-2-auth-profile.sql
            </span>
            in Supabase SQL Editor, then refresh this page.
          </p>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-16">
      <section className="space-y-6 rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-black/60">
              Dashboard
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-black">
              Welcome, {profile.name ?? user.email}
            </h1>
          </div>
          <LogoutButton />
        </div>

        <div className="grid gap-4 text-sm text-black/80 sm:grid-cols-2">
          <div className="rounded-xl border border-black/10 p-4">
            <p className="mb-1 text-black/50">Email</p>
            <p className="font-medium">{profile.email}</p>
          </div>
          <div className="rounded-xl border border-black/10 p-4">
            <p className="mb-1 text-black/50">Address</p>
            <p className="font-medium">{profile.address || "No address yet"}</p>
          </div>
        </div>

        <div className="flex gap-3">
          <Link
            href="/profile"
            className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-black/90"
          >
            Manage Profile
          </Link>
          <Link
            href="/checkout"
            className="rounded-lg border border-black/20 px-4 py-2 text-sm font-medium hover:bg-black/5"
          >
            Go to Checkout
          </Link>
        </div>
      </section>
    </main>
  );
}
