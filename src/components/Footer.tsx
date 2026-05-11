import Link from "next/link";

import { ContactMessageForm } from "@/components/ContactMessageForm";

export function Footer() {
  const year = new Date().getFullYear();
  const mapQuery = encodeURIComponent("Powerline, Osogbo, Osun State");
  const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;

  return (
    <footer className="mt-16 border-t border-black/10 bg-white px-6 py-10 text-black/70">
      <div className="mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-3">
        <section className="space-y-4 text-sm">
          <h2 className="text-lg font-semibold text-black">Contact</h2>
          <p>
            Phone:{" "}
            <a href="tel:+2348087303447" className="underline hover:no-underline">
              +2348087303447
            </a>
          </p>
          <p>
            Email:{" "}
            <a
              href="mailto:Kayodebolu187@gmail.com"
              className="underline hover:no-underline"
            >
              Kayodebolu187@gmail.com
            </a>
          </p>
          <p>Address: Powerline, Osogbo, Osun State</p>
          <p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
              target="_blank"
              rel="noreferrer"
              className="underline hover:no-underline"
            >
              Open location in Google Maps
            </a>
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-black">Find us</h2>
          <div className="overflow-hidden rounded-2xl border border-black/10">
            <iframe
              title="Bolexhub location map"
              src={mapEmbedUrl}
              className="h-56 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>

        <section className="space-y-3">
          <ContactMessageForm />
        </section>
      </div>

      <div className="mx-auto mt-8 flex w-full max-w-6xl flex-col items-start justify-between gap-4 border-t border-black/10 pt-6 text-sm md:flex-row md:items-center">
        <p>© {year} bolexhub. All rights reserved.</p>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/products" className="hover:underline">
            Shop
          </Link>
          <Link href="/testimonials" className="hover:underline">
            Testimonials
          </Link>
          <Link href="/cart" className="hover:underline">
            Cart
          </Link>
          <Link href="/profile" className="hover:underline">
            Profile
          </Link>
        </div>
      </div>
    </footer>
  );
}
