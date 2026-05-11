import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

import { deleteCurrentUserProfile } from "@/application/use-cases/profile";
import { getSupabasePublicEnv, getSupabaseServiceRoleKey } from "@/lib/env";
import { createSupabaseServerClient } from "@/infrastructure/supabase/server";

export async function DELETE() {
  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await deleteCurrentUserProfile(supabase, user.id);

    const publicEnv = getSupabasePublicEnv();
    const serviceRoleKey = getSupabaseServiceRoleKey();

    if (!serviceRoleKey) {
      await supabase.auth.signOut();
      return NextResponse.json({
        success: true,
        warning:
          "Profile was soft-deleted. Set SUPABASE_SERVICE_ROLE_KEY to fully delete auth user.",
      });
    }

    const adminClient = createClient(
      publicEnv.NEXT_PUBLIC_SUPABASE_URL,
      serviceRoleKey,
      {
        auth: { autoRefreshToken: false, persistSession: false },
      },
    );

    const { error: adminDeleteError } =
      await adminClient.auth.admin.deleteUser(user.id);

    if (adminDeleteError) {
      throw new Error(adminDeleteError.message);
    }

    await supabase.auth.signOut();
    return NextResponse.json({ success: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to delete account.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
