"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

import type { UserProfile } from "@/types/profile";
import { updateProfileSchema } from "@/features/profile/schemas";

type ProfileFormProps = {
  profile: UserProfile;
};

export function ProfileForm({ profile }: ProfileFormProps) {
  const router = useRouter();
  const [form, setForm] = useState({
    name: profile.name ?? "",
    email: profile.email ?? "",
    avatar_url: profile.avatar_url ?? "",
    address: profile.address ?? "",
  });
  const [loading, setLoading] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onAvatarSelected = async (file: File | null) => {
    if (!file) return;
    setUploadingAvatar(true);
    setError(null);
    setMessage(null);
    try {
      const data = new FormData();
      data.append("file", file);
      const response = await fetch("/api/profile/avatar", {
        method: "POST",
        body: data,
      });
      const body = (await response.json()) as {
        error?: string;
        avatar_url?: string;
      };
      if (!response.ok || !body.avatar_url) {
        throw new Error(body.error ?? "Failed to upload avatar.");
      }
      setForm((prev) => ({ ...prev, avatar_url: body.avatar_url ?? "" }));
      setMessage("Avatar uploaded. Click Save Profile to confirm.");
    } catch (uploadError) {
      const messageText =
        uploadError instanceof Error
          ? uploadError.message
          : "Unable to upload avatar.";
      setError(messageText);
    } finally {
      setUploadingAvatar(false);
    }
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);

    try {
      const payload = updateProfileSchema.parse(form);

      const response = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const body = (await response.json()) as { error?: string };
        throw new Error(body.error ?? "Failed to update profile.");
      }

      setMessage("Profile updated successfully.");
      router.refresh();
    } catch (submitError) {
      const messageText =
        submitError instanceof Error
          ? submitError.message
          : "Unable to save profile.";
      setError(messageText);
    } finally {
      setLoading(false);
    }
  };

  const onDeleteAccount = async () => {
    const confirmed = window.confirm(
      "Are you sure? This will delete your account permanently.",
    );
    if (!confirmed) {
      return;
    }

    setLoading(true);
    setMessage(null);
    setError(null);

    try {
      const response = await fetch("/api/account", {
        method: "DELETE",
      });

      if (!response.ok) {
        const body = (await response.json()) as { error?: string };
        throw new Error(body.error ?? "Failed to delete account.");
      }

      router.replace("/auth/login");
      router.refresh();
    } catch (deleteError) {
      const messageText =
        deleteError instanceof Error
          ? deleteError.message
          : "Unable to delete account.";
      setError(messageText);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={onSubmit}
        className="space-y-4 rounded-2xl border border-black/10 bg-white p-6 shadow-sm"
      >
        <h1 className="text-2xl font-semibold text-black">Your Profile</h1>

        <label className="block space-y-1">
          <span className="text-sm text-black/70">Name</span>
          <input
            value={form.name}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, name: event.target.value }))
            }
            className="w-full rounded-lg border border-black/20 px-3 py-2 outline-none focus:border-black"
            required
          />
        </label>

        <label className="block space-y-1">
          <span className="text-sm text-black/70">Email</span>
          <input
            type="email"
            value={form.email}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, email: event.target.value }))
            }
            className="w-full rounded-lg border border-black/20 px-3 py-2 outline-none focus:border-black"
            required
          />
        </label>

        <div className="space-y-2">
          <span className="text-sm text-black/70">Avatar</span>
          <div className="flex items-center gap-4">
            <div className="relative h-16 w-16 overflow-hidden rounded-full border border-black/15 bg-black/5">
              {form.avatar_url ? (
                <Image
                  src={form.avatar_url}
                  alt="Profile avatar"
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              ) : null}
            </div>
            <label className="inline-flex cursor-pointer items-center rounded-full border border-black/20 px-4 py-2 text-sm font-medium hover:bg-black/5">
              <input
                type="file"
                accept="image/*"
                className="hidden"
                disabled={uploadingAvatar || loading}
                onChange={(event) =>
                  void onAvatarSelected(event.target.files?.[0] ?? null)
                }
              />
              {uploadingAvatar ? "Uploading..." : "Upload picture"}
            </label>
          </div>
          <p className="text-xs text-black/60">
            Upload an image file (jpg, png, webp, gif). No avatar URL link needed.
          </p>
        </div>

        <label className="block space-y-1">
          <span className="text-sm text-black/70">Address</span>
          <textarea
            value={form.address}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, address: event.target.value }))
            }
            className="h-24 w-full rounded-lg border border-black/20 px-3 py-2 outline-none focus:border-black"
            required
          />
        </label>

        {message && (
          <p className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
            {message}
          </p>
        )}
        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-black/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Saving..." : "Save Profile"}
        </button>
      </form>

      <section className="rounded-2xl border border-red-200 bg-red-50 p-6">
        <h2 className="text-lg font-semibold text-red-700">Danger Zone</h2>
        <p className="mt-2 text-sm text-red-700/80">
          Deleting your account is permanent and cannot be undone.
        </p>
        <button
          type="button"
          onClick={onDeleteAccount}
          disabled={loading}
          className="mt-4 rounded-lg border border-red-300 bg-white px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Delete Account
        </button>
      </section>
    </div>
  );
}
