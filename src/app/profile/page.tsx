import Link from "next/link";

import { getOrCreateCurrentUserProfile } from "@/application/use-cases/profile";
import { ProfileForm } from "@/features/profile/ProfileForm";
import { getRequiredUser } from "@/lib/auth";
import { formatCurrency } from "@/lib/format/currency";

type ProfileOrder = {
  id: string;
  status: string;
  total_amount: number;
  created_at: string;
  order_items: Array<{
    quantity: number;
    unit_price: number;
    products:
      | {
          name: string;
        }
      | Array<{
          name: string;
        }>
      | null;
  }>;
};

export default async function ProfilePage() {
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
            Run
            <span className="mx-1 rounded bg-amber-100 px-1.5 py-0.5 font-mono text-sm">
              supabase/step-2-auth-profile.sql
            </span>
            in Supabase SQL Editor, then refresh this page.
          </p>
        </section>
      </main>
    );
  }

  const { data: ordersData } = await supabase
    .from("orders")
    .select(
      "id, status, total_amount, created_at, order_items(quantity, unit_price, products(name))",
    )
    .eq("user_id", user.id)
    .in("status", ["pending", "paid"])
    .order("created_at", { ascending: false })
    .limit(20);

  const orders = (ordersData ?? []) as ProfileOrder[];
  const getProductName = (
    products: ProfileOrder["order_items"][number]["products"],
  ) => {
    if (!products) return "Product";
    if (Array.isArray(products)) return products[0]?.name ?? "Product";
    return products.name;
  };

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <div className="mb-4">
        <Link href="/dashboard" className="text-sm text-black/70 underline">
          Back to dashboard
        </Link>
      </div>
      <ProfileForm profile={profile} />
      <section className="mt-6 rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-xl font-semibold text-black">Orders In Progress</h2>
          <span className="text-xs uppercase tracking-[0.18em] text-black/60">
            Paid + Pending
          </span>
        </div>

        {orders.length === 0 ? (
          <p className="text-sm text-black/70">
            No active orders yet. Once you complete a purchase, it will appear
            here.
          </p>
        ) : (
          <div className="space-y-3">
            {orders.map((order) => (
              <article
                key={order.id}
                className="rounded-xl border border-black/10 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-medium text-black">
                    Order #{order.id.slice(0, 8).toUpperCase()}
                  </p>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      order.status === "paid"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {order.status === "paid" ? "In progress" : "Pending payment"}
                  </span>
                </div>
                <p className="mt-1 text-sm text-black/70">
                  Placed {new Date(order.created_at).toLocaleString()}
                </p>
                <p className="mt-1 text-sm font-semibold text-black">
                  Total: {formatCurrency(Number(order.total_amount))}
                </p>
                <ul className="mt-2 space-y-1 text-sm text-black/75">
                  {order.order_items.map((item, index) => (
                    <li key={`${order.id}-${index}`}>
                      {item.quantity} x {getProductName(item.products)} -{" "}
                      {formatCurrency(Number(item.unit_price))}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
