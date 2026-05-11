import { NextResponse } from "next/server";

import { createSupabaseServerClient } from "@/infrastructure/supabase/server";

type CompleteBody = {
  orderId?: string;
  paymentToken?: string;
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

    const body = (await request.json()) as CompleteBody;
    const orderId = body.orderId?.trim();

    if (!orderId) {
      return NextResponse.json({ error: "Missing order id." }, { status: 400 });
    }

    const { data: order, error: orderError } = await supabase
      .from("orders")
      .select("id, user_id, status")
      .eq("id", orderId)
      .single<{ id: string; user_id: string; status: string }>();

    if (orderError || !order) {
      throw new Error(orderError?.message ?? "Order not found.");
    }

    if (order.user_id !== user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    if (order.status !== "pending") {
      return NextResponse.json({ ok: true });
    }

    const paymentMarker = `gpay_order_${order.id}`;

    const { error: updateError } = await supabase
      .from("orders")
      .update({
        status: "paid",
        stripe_session_id: paymentMarker,
      })
      .eq("id", orderId)
      .eq("user_id", user.id);

    if (updateError) {
      throw new Error(updateError.message);
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to complete payment.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
