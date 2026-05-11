import { getRequiredUser } from "@/lib/auth";

export default async function CheckoutPage() {
  await getRequiredUser();

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <section className="space-y-4 rounded-2xl border border-black/10 bg-white p-8 shadow-sm">
        <p className="text-sm uppercase tracking-[0.2em] text-black/60">Checkout</p>
        <h1 className="text-3xl font-semibold text-black">Secure payment with Google Pay</h1>
        <p className="text-black/70">
          Start checkout from the cart page and continue with Google Pay.
        </p>
      </section>
    </main>
  );
}
