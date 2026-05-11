"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

type HeroSectionProps = {
  isLoggedIn: boolean;
};

export function HeroSection({ isLoggedIn }: HeroSectionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="relative overflow-hidden rounded-[2rem] border border-black/10 bg-white p-6 shadow-sm md:grid-cols-2 md:p-10"
    >
      <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-rose-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-indigo-200/30 blur-3xl" />
      <div className="relative space-y-5">
        <p className="text-xs uppercase tracking-[0.28em] text-black/60">bolexhub studio</p>
        <h1 className="text-4xl font-semibold tracking-tight text-black md:text-6xl">
          Fashion for every age, from kids to adults.
        </h1>
        <p className="max-w-xl text-base text-black/70 md:text-lg">
          Discover minimal, modern pieces curated for children, teenagers,
          youths, and adults.
        </p>
        <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.15em] text-black/60">
          <span className="rounded-full border border-black/20 px-3 py-1">New drop</span>
          <span className="rounded-full border border-black/20 px-3 py-1">Premium fabrics</span>
          <span className="rounded-full border border-black/20 px-3 py-1">Trend-forward fits</span>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/products"
            className="rounded-full bg-black px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-black/90"
          >
            Shop Now
          </Link>
          {!isLoggedIn ? (
            <Link
              href="/auth/signup"
              className="rounded-full border border-black/20 bg-white/80 px-6 py-3 text-sm font-semibold hover:bg-black/5"
            >
              Create account
            </Link>
          ) : null}
        </div>
      </div>

      <div className="relative grid grid-cols-2 gap-3">
        <div className="absolute inset-0 rounded-3xl border border-white/40" />
        <div className="relative min-h-56 overflow-hidden rounded-2xl">
          <Image
            src="https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=900&q=80"
            alt="Male fashion model"
            fill
            priority
            className="object-cover transition duration-500 hover:scale-105"
          />
        </div>
        <div className="relative min-h-56 overflow-hidden rounded-2xl">
          <Image
            src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80"
            alt="Female fashion model"
            fill
            priority
            className="object-cover transition duration-500 hover:scale-105"
          />
        </div>
      </div>
    </motion.section>
  );
}
