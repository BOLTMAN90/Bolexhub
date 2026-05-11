import { NextResponse } from "next/server";

import { createSupabaseAdminClient } from "@/infrastructure/supabase/admin";
import { createSupabaseServerClient } from "@/infrastructure/supabase/server";

const AVATAR_BUCKET = "avatars";
const MAX_BYTES = 5 * 1024 * 1024;

export async function POST(request: Request) {
  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No avatar file provided." }, { status: 400 });
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json({ error: "Avatar must be an image." }, { status: 400 });
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Avatar is too large. Maximum size is 5MB." },
        { status: 400 },
      );
    }

    const admin = createSupabaseAdminClient();
    const { data: bucket } = await admin.storage.getBucket(AVATAR_BUCKET);
    if (!bucket) {
      const { error: createBucketError } = await admin.storage.createBucket(
        AVATAR_BUCKET,
        {
          public: true,
          fileSizeLimit: MAX_BYTES,
          allowedMimeTypes: ["image/png", "image/jpeg", "image/webp", "image/gif"],
        },
      );
      if (createBucketError && !createBucketError.message.includes("already exists")) {
        throw new Error(createBucketError.message);
      }
    }

    const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const objectPath = `${user.id}/${Date.now()}.${ext}`;

    const { error: uploadError } = await admin.storage
      .from(AVATAR_BUCKET)
      .upload(objectPath, file, { contentType: file.type, upsert: true });

    if (uploadError) {
      throw new Error(uploadError.message);
    }

    const { data: publicData } = admin.storage
      .from(AVATAR_BUCKET)
      .getPublicUrl(objectPath);

    const avatarUrl = publicData.publicUrl;

    const { error: profileUpdateError } = await admin
      .from("profiles")
      .update({ avatar_url: avatarUrl, updated_at: new Date().toISOString() })
      .eq("id", user.id);

    if (profileUpdateError) {
      throw new Error(profileUpdateError.message);
    }

    await admin.auth.admin.updateUserById(user.id, {
      user_metadata: {
        ...(user.user_metadata ?? {}),
        avatar_url: avatarUrl,
      },
    });

    return NextResponse.json({ avatar_url: avatarUrl });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to upload avatar.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
