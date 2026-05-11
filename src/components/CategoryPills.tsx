import Link from "next/link";

import { PRODUCT_CATEGORIES } from "@/lib/constants/products";
import type { ProductCategory } from "@/types/product";

type CategoryPillsProps = {
  selectedCategory?: ProductCategory;
};

export function CategoryPills({ selectedCategory }: CategoryPillsProps) {
  return (
    <section className="mb-8 flex flex-wrap gap-2">
      <Link
        href="/products"
        className={`rounded-full border px-4 py-2 text-sm ${
          !selectedCategory
            ? "border-black bg-black text-white"
            : "border-black/20 bg-white text-black hover:bg-black/5"
        }`}
      >
        All
      </Link>
      {PRODUCT_CATEGORIES.map((category) => (
        <Link
          key={category.value}
          href={`/products?category=${category.value}`}
          className={`rounded-full border px-4 py-2 text-sm ${
            selectedCategory === category.value
              ? "border-black bg-black text-white"
              : "border-black/20 bg-white text-black hover:bg-black/5"
          }`}
        >
          {category.label}
        </Link>
      ))}
    </section>
  );
}
