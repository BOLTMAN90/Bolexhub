import { NextResponse } from "next/server";

import { createSupabaseServerClient } from "@/infrastructure/supabase/server";
import type { CartItem } from "@/store/cart-store";

type MergeBody = {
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

    const body = (await request.json()) as MergeBody;
    const items = (body.items ?? []).filter((item) => item?.id && item.quantity > 0);

    if (items.length === 0) {
      return NextResponse.json({ merged: true, count: 0 });
    }

    const rows = items.map((item) => ({
      user_id: user.id,
      product_id: item.id,
      quantity: item.quantity,
    }));

    const { error } = await supabase.from("cart_items").upsert(rows, {
      onConflict: "user_id,product_id",
      ignoreDuplicates: false,
    });

    if (error) {
      // Optional backend sync should never block login UX.
      if (error.message.includes("Could not find the table 'public.cart_items'")) {
        return NextResponse.json({
          merged: false,
          warning:
            "CART_ITEMS_TABLE_MISSING: Run supabase/step-7-cart-sync.sql to enable backend cart sync.",
        });
      }

      throw new Error(error.message);
    }

    return NextResponse.json({ merged: true, count: rows.length });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to merge cart.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
