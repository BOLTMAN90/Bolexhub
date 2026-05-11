import Link from "next/link";

import { getRequiredUser } from "@/lib/auth";

export default async function CheckoutCancelPage() {
  await getRequiredUser();

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <section className="space-y-4 rounded-2xl border border-amber-200 bg-amber-50 p-8">
        <p className="text-sm uppercase tracking-[0.2em] text-amber-800/80">
          Checkout Cancelled
        </p>
        <h1 className="text-3xl font-semibold text-amber-900">No payment was made.</h1>
        <p className="text-amber-900/90">
          You can return to your cart and continue when ready.
        </p>
        <div className="flex gap-3">
          <Link
            href="/cart"
            className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-black/90"
          >
            Back to cart
          </Link>
          <Link
            href="/products"
            className="rounded-lg border border-black/20 px-4 py-2 text-sm font-medium hover:bg-black/5"
          >
            Keep browsing
          </Link>
        </div>
      </section>
    </main>
  );
}
