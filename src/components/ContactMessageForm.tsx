"use client";

import { useState } from "react";

import { createSupabaseBrowserClient } from "@/infrastructure/supabase/browser";

export function ContactMessageForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setStatus(null);

    try {
      const supabase = createSupabaseBrowserClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        throw new Error("Please log in before sending a message.");
      }

      const { error } = await supabase.from("contact_messages").insert({
        user_id: user.id,
        name,
        email,
        description,
      });

      if (error) {
        throw error;
      }

      setName("");
      setEmail("");
      setDescription("");
      setStatus("Message sent successfully.");
    } catch (submitError) {
      setStatus(
        submitError instanceof Error
          ? submitError.message
          : "Unable to send message right now.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-4 rounded-2xl border border-black/10 bg-white p-6 shadow-sm"
    >
      <h1 className="text-2xl font-semibold text-black">Send us a short message</h1>

      <label className="block space-y-1">
        <span className="text-sm text-black/70">Name</span>
        <input
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="w-full rounded-lg border border-black/20 px-3 py-2 outline-none focus:border-black"
          placeholder="Your name"
        />
      </label>

      <label className="block space-y-1">
        <span className="text-sm text-black/70">Email address</span>
        <input
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="w-full rounded-lg border border-black/20 px-3 py-2 outline-none focus:border-black"
          placeholder="you@example.com"
        />
      </label>

      <label className="block space-y-1">
        <span className="text-sm text-black/70">Description</span>
        <textarea
          required
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          className="h-28 w-full rounded-lg border border-black/20 px-3 py-2 outline-none focus:border-black"
          placeholder="Tell us what you need..."
        />
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition hover:bg-black/90"
      >
        {submitting ? "Sending..." : "Send message"}
      </button>

      {status ? (
        <p className="text-sm text-black/70" role="status" aria-live="polite">
          {status}
        </p>
      ) : null}
    </form>
  );
}
