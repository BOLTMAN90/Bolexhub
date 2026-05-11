import type { SupabaseClient, User } from "@supabase/supabase-js";

import type { UpdateProfileInput } from "@/features/profile/schemas";
import {
  ensureProfileExists,
  getProfileById,
  softDeleteProfileById,
  updateProfileById,
} from "@/infrastructure/repositories/profile-repository";

export const getOrCreateCurrentUserProfile = async (
  supabase: SupabaseClient,
  user: User,
) => {
  try {
    const existing = await getProfileById(supabase, user.id);
    if (existing) {
      return existing;
    }

    return ensureProfileExists(supabase, user);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to load profile.";

    if (message.includes("Could not find the table 'public.profiles'")) {
      throw new Error(
        "PROFILES_TABLE_MISSING: Run supabase/step-2-auth-profile.sql in your Supabase SQL editor.",
      );
    }

    throw error;
  }
};

export const updateCurrentUserProfile = async (
  supabase: SupabaseClient,
  userId: string,
  payload: UpdateProfileInput,
) =>
  updateProfileById(supabase, userId, {
    name: payload.name,
    email: payload.email,
    avatar_url: payload.avatar_url || null,
    address: payload.address,
  });

export const deleteCurrentUserProfile = async (
  supabase: SupabaseClient,
  userId: string,
) => {
  await softDeleteProfileById(supabase, userId);
};
