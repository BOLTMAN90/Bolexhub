import { NextResponse } from "next/server";

import { createSupabaseServerClient } from "@/infrastructure/supabase/server";
import { applyDiscount, getDiscountEligibility } from "@/lib/checkout-discount";
import type { CartItem } from "@/store/cart-store";

type PrepareBody = {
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

    const body = (await request.json()) as PrepareBody;
    const requestedItems = (body.items ?? []).filter(
      (item) => item?.id && item.quantity > 0,
    );

    if (requestedItems.length === 0) {
      return NextResponse.json({ error: "Cart is empty." }, { status: 400 });
    }

    const productIds = [...new Set(requestedItems.map((item) => item.id))];
    const { data: products, error: productsError } = await supabase
      .from("products")
      .select("id, name, description, price, image_url, active")
      .in("id", productIds)
      .eq("active", true);

    if (productsError) {
      throw new Error(productsError.message);
    }

    const byId = new Map((products ?? []).map((product) => [product.id, product]));
    const normalized = requestedItems.map((item) => {
      const product = byId.get(item.id);
      if (!product) {
        throw new Error(`Product not available: ${item.id}`);
      }

      return {
        product,
        quantity: Math.min(20, Math.max(1, item.quantity)),
      };
    });

    const subtotalAmount = normalized.reduce(
      (total, item) => total + Number(item.product.price) * item.quantity,
      0,
    );

    const { count: paidOrdersCount, error: paidOrdersError } = await supabase
      .from("orders")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)
      .eq("status", "paid");

    if (paidOrdersError) {
      throw new Error(paidOrdersError.message);
    }

    const { eligible, remaining } = getDiscountEligibility(paidOrdersCount ?? 0);
    const { discountAmount, total } = applyDiscount(subtotalAmount, eligible);

    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert({
        user_id: user.id,
        status: "pending",
        total_amount: total,
      })
      .select("id")
      .single<{ id: string }>();

    if (orderError || !order) {
      throw new Error(orderError?.message ?? "Failed to create order.");
    }

    const { error: orderItemsError } = await supabase.from("order_items").insert(
      normalized.map((item) => ({
        order_id: order.id,
        product_id: item.product.id,
        quantity: item.quantity,
        unit_price: item.product.price,
      })),
    );

    if (orderItemsError) {
      throw new Error(orderItemsError.message);
    }

    return NextResponse.json({
      orderId: order.id,
      subtotal: Number(subtotalAmount.toFixed(2)),
      discountAmount,
      total,
      currencyCode: "USD",
      eligibleDiscount: eligible,
      discountRemainingAfterPurchase: eligible ? Math.max(0, remaining - 1) : 0,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to prepare checkout.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
