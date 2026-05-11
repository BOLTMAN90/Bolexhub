import { CartClientView } from "@/features/cart/CartClientView";

export default function CartPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-16">
      <section className="mb-8 space-y-2">
        <p className="text-sm uppercase tracking-[0.2em] text-black/60">Cart</p>
        <h1 className="text-4xl font-semibold tracking-tight text-black">
          Your Shopping Cart
        </h1>
      </section>
      <CartClientView />
    </main>
  );
}
