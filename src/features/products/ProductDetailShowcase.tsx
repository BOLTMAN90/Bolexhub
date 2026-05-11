"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";

import { formatCurrency } from "@/lib/format/currency";
import type { Product } from "@/types/product";
import { AddToCartControl } from "@/features/products/AddToCartControl";

type ProductDetailShowcaseProps = {
  product: Product;
};

export function ProductDetailShowcase({ product }: ProductDetailShowcaseProps) {
  const stableProduct = useMemo(() => product, [product]);

  return (
    <section className="grid gap-8 rounded-[2rem] border border-black/10 bg-white p-6 shadow-sm md:grid-cols-2 md:p-10">
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
        <Image
          src={stableProduct.image_url}
          alt={stableProduct.name}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition duration-500 hover:scale-105"
        />
      </div>
      <div className="space-y-5">
        <p className="text-xs uppercase tracking-[0.24em] text-black/50">{stableProduct.category}</p>
        <h1 className="text-4xl font-semibold tracking-tight text-black md:text-5xl">{stableProduct.name}</h1>
        <p className="text-lg text-black/70">{stableProduct.description}</p>
        <p className="text-3xl font-semibold text-black">{formatCurrency(stableProduct.price)}</p>
        <AddToCartControl product={stableProduct} />
        <Link href="/cart" className="inline-block text-sm text-black/70 underline">
          View cart
        </Link>
      </div>
    </section>
  );
}
