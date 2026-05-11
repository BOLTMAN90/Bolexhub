import type { SupabaseClient, User } from "@supabase/supabase-js";

import type { UserProfile } from "@/types/profile";

type ProfileRow = {
  id: string;
  email: string;
  name: string | null;
  avatar_url: string | null;
  address: string | null;
  is_deleted: boolean | null;
  created_at: string | null;
  updated_at: string | null;
};

export const ensureProfileExists = async (
  supabase: SupabaseClient,
  user: User,
): Promise<UserProfile> => {
  const payload = {
    id: user.id,
    email: user.email ?? "",
    name: user.user_metadata?.name ?? null,
    avatar_url: user.user_metadata?.avatar_url ?? null,
    address: null,
    is_deleted: false,
  };

  const { data, error } = await supabase
    .from("profiles")
    .upsert(payload, { onConflict: "id" })
    .select(
      "id, email, name, avatar_url, address, is_deleted, created_at, updated_at",
    )
    .single<ProfileRow>();

  if (error || !data) {
    throw new Error(error?.message ?? "Unable to create or fetch profile.");
  }

  return data;
};

export const getProfileById = async (
  supabase: SupabaseClient,
  userId: string,
): Promise<UserProfile | null> => {
  const { data, error } = await supabase
    .from("profiles")
    .select(
      "id, email, name, avatar_url, address, is_deleted, created_at, updated_at",
    )
    .eq("id", userId)
    .maybeSingle<ProfileRow>();

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

export const updateProfileById = async (
  supabase: SupabaseClient,
  userId: string,
  input: Pick<UserProfile, "name" | "email" | "avatar_url" | "address">,
): Promise<UserProfile> => {
  const { data, error } = await supabase
    .from("profiles")
    .update({
      name: input.name,
      email: input.email,
      avatar_url: input.avatar_url || null,
      address: input.address,
      updated_at: new Date().toISOString(),
    })
    .eq("id", userId)
    .select(
      "id, email, name, avatar_url, address, is_deleted, created_at, updated_at",
    )
    .single<ProfileRow>();

  if (error || !data) {
    throw new Error(error?.message ?? "Unable to update profile.");
  }

  return data;
};

export const softDeleteProfileById = async (
  supabase: SupabaseClient,
  userId: string,
): Promise<void> => {
  const { error } = await supabase
    .from("profiles")
    .update({
      is_deleted: true,
      updated_at: new Date().toISOString(),
    })
    .eq("id", userId);

  if (error) {
    throw new Error(error.message);
  }
};
