import { NextResponse } from "next/server";

import { createSupabaseAdminClient } from "@/infrastructure/supabase/admin";
import { createSupabaseServerClient } from "@/infrastructure/supabase/server";
import { getSupabaseServiceRoleKey } from "@/lib/env";

export async function GET() {
  try {
    const supabase = await createSupabaseServerClient();
    const { error: sessionError } = await supabase.auth.getSession();

    if (sessionError) {
      return NextResponse.json(
        { connected: false, error: sessionError.message },
        { status: 500 },
      );
    }

    const { error: productsError } = await supabase
      .from("products")
      .select("id", { head: true, count: "exact" })
      .eq("active", true);

    const serviceRoleConfigured = Boolean(getSupabaseServiceRoleKey());
    let adminCheck: {
      serviceRoleConfigured: boolean;
      ok: boolean;
      error?: string;
    } = {
      serviceRoleConfigured,
      ok: false,
    };

    if (serviceRoleConfigured) {
      const admin = createSupabaseAdminClient();
      const { error: adminError } = await admin
        .from("profiles")
        .select("id", { head: true, count: "exact" });

      adminCheck = {
        serviceRoleConfigured: true,
        ok: !adminError,
        ...(adminError ? { error: adminError.message } : {}),
      };
    }

    const ok = !productsError && (!serviceRoleConfigured || adminCheck.ok);

    return NextResponse.json(
      {
        connected: ok,
        service: "supabase",
        checks: {
          authSession: { ok: true },
          publicProductsRead: {
            ok: !productsError,
            ...(productsError ? { error: productsError.message } : {}),
          },
          adminProfilesRead: adminCheck,
        },
      },
      { status: ok ? 200 : 500 },
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Supabase connection failed.";
    return NextResponse.json(
      { connected: false, error: message },
      { status: 500 },
    );
  }
}
