import { NextResponse } from "next/server";

import { createSupabaseServerClient } from "@/infrastructure/supabase/server";
import { getDiscountEligibility } from "@/lib/checkout-discount";

export async function GET() {
  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ eligible: false, remaining: 0 }, { status: 401 });
    }

    const { count, error } = await supabase
      .from("orders")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)
      .eq("status", "paid");

    if (error) {
      throw new Error(error.message);
    }

    const { eligible, remaining } = getDiscountEligibility(count ?? 0);
    return NextResponse.json({ eligible, remaining });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to load offer.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
