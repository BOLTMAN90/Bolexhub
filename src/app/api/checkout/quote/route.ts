import { NextResponse } from "next/server";

import { createSupabaseServerClient } from "@/infrastructure/supabase/server";
import { applyDiscount, getDiscountEligibility } from "@/lib/checkout-discount";
import type { CartItem } from "@/store/cart-store";

type QuoteBody = {
  items?: CartItem[];
};

export async function POST(request: Request) {
  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as QuoteBody;
    const requestedItems = (body.items ?? []).filter(
      (item) => item?.id && item.quantity > 0,
    );

    if (requestedItems.length === 0) {
      return NextResponse.json({
        subtotal: 0,
        discountAmount: 0,
        total: 0,
        discountEligible: false,
        discountRemaining: 0,
      });
    }

    const productIds = [...new Set(requestedItems.map((item) => item.id))];
    const { data: products, error: productsError } = await supabase
      .from("products")
      .select("id, price, active")
      .in("id", productIds)
      .eq("active", true);

    if (productsError) {
      throw new Error(productsError.message);
    }

    const byId = new Map((products ?? []).map((product) => [product.id, product]));
    const subtotal = requestedItems.reduce((total, item) => {
      const product = byId.get(item.id);
      if (!product) return total;
      const quantity = Math.min(20, Math.max(1, item.quantity));
      return total + Number(product.price) * quantity;
    }, 0);

    const { count: paidOrdersCount, error: paidOrdersError } = await supabase
      .from("orders")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)
      .eq("status", "paid");

    if (paidOrdersError) {
      throw new Error(paidOrdersError.message);
    }

    const { eligible, remaining } = getDiscountEligibility(paidOrdersCount ?? 0);
    const { discountAmount, total } = applyDiscount(subtotal, eligible);

    return NextResponse.json({
      subtotal,
      discountAmount,
      total,
      discountEligible: eligible,
      discountRemaining: remaining,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to quote checkout.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
