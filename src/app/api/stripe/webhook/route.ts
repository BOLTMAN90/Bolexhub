import { NextResponse } from "next/server";

import { getStripeClient } from "@/infrastructure/stripe/client";
import { createSupabaseAdminClient } from "@/infrastructure/supabase/admin";
import { getStripeWebhookSecret } from "@/lib/env";

export async function POST(request: Request) {
  try {
    const signature = request.headers.get("stripe-signature");
    if (!signature) {
      return NextResponse.json({ error: "Missing stripe signature." }, { status: 400 });
    }

    const body = await request.text();
    const stripe = getStripeClient();
    const event = stripe.webhooks.constructEvent(
      body,
      signature,
      getStripeWebhookSecret(),
    );

    if (
      event.type === "checkout.session.completed" ||
      event.type === "checkout.session.async_payment_succeeded"
    ) {
      const session = event.data.object;
      const supabase = createSupabaseAdminClient();
      const { error } = await supabase
        .from("orders")
        .update({ status: "paid" })
        .eq("stripe_session_id", session.id);

      if (error) {
        throw new Error(error.message);
      }
    }

    if (
      event.type === "checkout.session.expired" ||
      event.type === "checkout.session.async_payment_failed"
    ) {
      const session = event.data.object;
      const supabase = createSupabaseAdminClient();
      const { error } = await supabase
        .from("orders")
        .update({ status: "cancelled" })
        .eq("stripe_session_id", session.id);

      if (error) {
        throw new Error(error.message);
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Webhook error";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
