import { NextResponse } from "next/server";

import {
  getOrCreateCurrentUserProfile,
  updateCurrentUserProfile,
} from "@/application/use-cases/profile";
import { updateProfileSchema } from "@/features/profile/schemas";
import { createSupabaseServerClient } from "@/infrastructure/supabase/server";

export async function GET() {
  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const profile = await getOrCreateCurrentUserProfile(supabase, user);
    return NextResponse.json({ profile });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch profile.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const payload = updateProfileSchema.parse(body);

    await supabase.auth.updateUser({
      email: payload.email,
      data: { name: payload.name, avatar_url: payload.avatar_url || null },
    });

    const profile = await updateCurrentUserProfile(supabase, user.id, payload);

    return NextResponse.json({ profile });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to update profile.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
