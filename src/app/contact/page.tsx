import { ContactMessageForm } from "@/components/ContactMessageForm";

export default function ContactPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl items-start justify-center px-6 py-16">
      <div className="w-full max-w-2xl space-y-4">
        <p className="text-sm uppercase tracking-[0.2em] text-black/60">Contact us</p>
        <p className="text-black/70">
          Fill this short form and your mail app will open a message draft to send to us.
        </p>
        <ContactMessageForm />
      </div>
    </main>
  );
}
