"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { formatCurrency } from "@/lib/format/currency";
import type { Product } from "@/types/product";

type FeaturedCarouselProps = {
  products: Product[];
};

export function FeaturedCarousel({ products }: FeaturedCarouselProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  const safeProducts = useMemo(() => products.slice(0, 6), [products]);

  useEffect(() => {
    if (paused || safeProducts.length <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % safeProducts.length);
    }, 3500);

    return () => window.clearInterval(timer);
  }, [paused, safeProducts.length]);

  if (safeProducts.length === 0) {
    return null;
  }

  const active = safeProducts[index];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured products carousel"
      className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-sm md:p-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.24em] text-black/55">
            Featured Collections
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-black md:text-3xl">
            Best Sellers
          </h2>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full border border-black/15 px-3 py-1 text-xs text-black/70">
              New Arrivals
            </span>
            <span className="rounded-full bg-brand-surface px-3 py-1 text-xs text-black/75">
              Best Sellers
            </span>
            <span className="rounded-full border border-black/15 px-3 py-1 text-xs text-black/70">
              Sale Items
            </span>
            <span className="rounded-full border border-black/15 px-3 py-1 text-xs text-black/70">
              Trending Now
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/products?featured=1"
            className="rounded-full border border-black/20 px-4 py-2 text-sm font-medium hover:bg-black/5"
          >
            Explore All
          </Link>
          <button
            type="button"
            aria-label="Previous featured product"
            onClick={() =>
              setIndex((prev) => (prev - 1 + safeProducts.length) % safeProducts.length)
            }
            className="rounded-full border border-black/20 px-4 py-2 text-sm font-medium hover:bg-black/5"
          >
            Prev
          </button>
          <button
            type="button"
            aria-label="Next featured product"
            onClick={() => setIndex((prev) => (prev + 1) % safeProducts.length)}
            className="rounded-full border border-black/20 px-4 py-2 text-sm font-medium hover:bg-black/5"
          >
            Next
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.article
          key={active.id}
          initial={reduceMotion ? false : { opacity: 0, x: 12 }}
          animate={reduceMotion ? undefined : { opacity: 1, x: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, x: -12 }}
          transition={{ duration: 0.28 }}
          className="grid gap-5 md:grid-cols-[1.12fr_1fr]"
        >
          <div className="relative min-h-72 overflow-hidden rounded-3xl">
            <Image
              src={active.image_url}
              alt={active.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition duration-500 hover:scale-105"
            />
          </div>
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-black/55">
              {active.category}
            </p>
            <h3 className="text-3xl font-semibold tracking-tight text-black md:text-4xl">
              {active.name}
            </h3>
            <p className="text-black/70">{active.description}</p>
            <p className="text-2xl font-semibold">{formatCurrency(active.price)}</p>
            <Link
              href={`/products/${active.id}`}
              className="inline-block rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-black/90"
            >
              View Product
            </Link>
          </div>
        </motion.article>
      </AnimatePresence>
      {safeProducts.length > 1 ? (
        <div className="mt-4 flex items-center justify-center gap-2" aria-label="Carousel slide indicators">
          {safeProducts.map((item, itemIndex) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setIndex(itemIndex)}
              className={`h-2.5 w-2.5 rounded-full transition ${
                itemIndex === index ? "bg-black" : "bg-black/30 hover:bg-black/50"
              }`}
              aria-label={`Go to slide ${itemIndex + 1}`}
              aria-current={itemIndex === index}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}
