import Link from "next/link";

import { CheckoutSuccessClient } from "@/features/checkout/CheckoutSuccessClient";
import { getRequiredUser } from "@/lib/auth";

export default async function CheckoutSuccessPage() {
  await getRequiredUser();

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <CheckoutSuccessClient />
      <section className="space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-8">
        <p className="text-sm uppercase tracking-[0.2em] text-emerald-800/80">
          Payment Success
        </p>
        <h1 className="text-3xl font-semibold text-emerald-900">
          Thank you for your order.
        </h1>
        <p className="text-emerald-900/90">
          Your payment has been received. You can continue shopping or go to your
          dashboard.
        </p>
        <div className="flex gap-3">
          <Link
            href="/products"
            className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-black/90"
          >
            Continue shopping
          </Link>
          <Link
            href="/dashboard"
            className="rounded-lg border border-black/20 px-4 py-2 text-sm font-medium hover:bg-black/5"
          >
            Dashboard
          </Link>
        </div>
      </section>
    </main>
  );
}
