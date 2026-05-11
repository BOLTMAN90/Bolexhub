"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

import { createSupabaseBrowserClient } from "@/infrastructure/supabase/browser";
import { formatCurrency } from "@/lib/format/currency";
import { useCartStore } from "@/store/cart-store";
import type { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const reduceMotion = useReducedMotion();
  const pathname = usePathname();
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);
  const [adding, setAdding] = useState(false);

  const discountPercent = 8 + (product.id.length % 23);
  const originalPrice = Number(
    (product.price / (1 - discountPercent / 100)).toFixed(2),
  );
  const sellerByCategory = {
    kids: "Kids Studio",
    teen: "Teen Edit",
    youth: "Youth Atelier",
    adult: "Adult Signature",
  } as const;

  const onAddToCart = async () => {
    setAdding(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push(`/auth/signup?next=${encodeURIComponent(pathname || "/products")}`);
        return;
      }
      addItem(product, "Default", 1);
    } finally {
      setAdding(false);
    }
  };

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative aspect-[5/4] w-full overflow-hidden">
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <span className="absolute left-2 top-2 rounded-full bg-[#e11d48] px-2 py-1 text-[10px] font-semibold text-white">
            {discountPercent}% OFF
          </span>
        </div>
      </Link>
      <div className="space-y-1 p-3">
        <Link href={`/products/${product.id}`} className="block">
          <h3 className="line-clamp-1 text-base font-semibold text-black">{product.name}</h3>
          <p className="line-clamp-2 text-xs text-black/65">{product.description}</p>
          <p className="mt-1 text-xs font-medium uppercase tracking-wide text-black/60">
            {sellerByCategory[product.category]}
          </p>
          <div className="mt-1 flex items-center gap-2">
            <p className="text-lg font-semibold text-black">{formatCurrency(product.price)}</p>
            <p className="text-sm text-black/45 line-through">
              {formatCurrency(originalPrice)}
            </p>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => void onAddToCart()}
          disabled={adding}
          className="mt-2 w-full rounded-xl bg-black px-3 py-2 text-sm font-semibold text-white transition hover:bg-black/90 disabled:opacity-60"
        >
          {adding ? "Adding..." : "Add to Cart"}
        </button>
      </div>
    </motion.article>
  );
}
