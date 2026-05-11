import Link from "next/link";

import { getProducts } from "@/application/use-cases/products";
import { CategoryPills } from "@/components/CategoryPills";
import { ProductGrid } from "@/components/ProductGrid";
import { PRODUCT_CATEGORIES } from "@/lib/constants/products";
import type { ProductCategory } from "@/types/product";

export const revalidate = 120;

type ProductsPageProps = {
  searchParams: Promise<{
    category?: string;
    featured?: string;
    price?: string;
    q?: string;
  }>;
};

const isValidCategory = (value?: string): value is ProductCategory =>
  PRODUCT_CATEGORIES.some((category) => category.value === value);

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const selectedCategory = isValidCategory(params.category)
    ? params.category
    : undefined;
  const featuredOnly = params.featured === "1";
  const searchQuery = params.q?.trim();

  const hasValidPriceRange =
    params.price === "under-75" ||
    params.price === "75-150" ||
    params.price === "150-plus";

  const minPrice =
    params.price === "75-150" ? 75 : params.price === "150-plus" ? 150 : undefined;
  const maxPrice =
    params.price === "under-75" ? 75 : params.price === "75-150" ? 150 : undefined;

  const products = await getProducts({
    category: selectedCategory,
    featuredOnly,
    minPrice,
    maxPrice,
    search: searchQuery,
  });

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-14 md:py-16">
      <section className="mb-8 space-y-3">
        <p className="text-xs uppercase tracking-[0.26em] text-black/60">Catalog</p>
        <h1 className="text-4xl font-semibold tracking-tight text-black md:text-5xl">
          Shop by Age Group
        </h1>
        <p className="max-w-2xl text-black/70">
          Explore curated styles for kids, teens, youths, and adults.
        </p>
      </section>

      <CategoryPills selectedCategory={selectedCategory} />

      <section className="mb-6 rounded-3xl border border-black/10 bg-white p-4 shadow-sm md:p-5">
        <form action="/products" method="get" className="flex flex-wrap items-center gap-2">
          {selectedCategory ? (
            <input type="hidden" name="category" value={selectedCategory} />
          ) : null}
          {featuredOnly ? <input type="hidden" name="featured" value="1" /> : null}
          {hasValidPriceRange && params.price ? (
            <input type="hidden" name="price" value={params.price} />
          ) : null}
          <input
            type="search"
            name="q"
            defaultValue={searchQuery}
            placeholder="Search products by name..."
            className="w-full max-w-md rounded-full border border-black/20 bg-white px-4 py-2.5 text-sm outline-none focus:border-black"
          />
          <button
            type="submit"
            className="rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white hover:bg-black/90"
          >
            Search
          </button>
          {searchQuery ? (
            <Link
              href={{
                pathname: "/products",
                query: {
                  ...(selectedCategory ? { category: selectedCategory } : {}),
                  ...(featuredOnly ? { featured: "1" } : {}),
                  ...(hasValidPriceRange && params.price ? { price: params.price } : {}),
                },
              }}
              className="rounded-full border border-black/20 px-5 py-2.5 text-sm hover:bg-black/5"
            >
              Clear
            </Link>
          ) : null}
        </form>
      </section>

      <section className="mb-8 flex flex-wrap items-center gap-2">
        <Link
          href={{
            pathname: "/products",
            query: {
              ...(selectedCategory ? { category: selectedCategory } : {}),
              ...(searchQuery ? { q: searchQuery } : {}),
              ...(hasValidPriceRange && params.price ? { price: params.price } : {}),
              ...(featuredOnly ? {} : { featured: "1" }),
            },
          }}
          className={`rounded-full border px-4 py-2 text-sm ${
            featuredOnly
              ? "border-black bg-black text-white"
              : "border-black/20 bg-white text-black hover:bg-black/5"
          }`}
        >
          Featured only
        </Link>

        <Link
          href={{
            pathname: "/products",
            query: {
              ...(selectedCategory ? { category: selectedCategory } : {}),
              ...(searchQuery ? { q: searchQuery } : {}),
              ...(featuredOnly ? { featured: "1" } : {}),
            },
          }}
          className={`rounded-full border px-4 py-2 text-sm ${
            !hasValidPriceRange
              ? "border-black bg-black text-white"
              : "border-black/20 bg-white text-black hover:bg-black/5"
          }`}
        >
          All prices
        </Link>
        <Link
          href={{
            pathname: "/products",
            query: {
              ...(selectedCategory ? { category: selectedCategory } : {}),
              ...(searchQuery ? { q: searchQuery } : {}),
              ...(featuredOnly ? { featured: "1" } : {}),
              price: "under-75",
            },
          }}
          className={`rounded-full border px-4 py-2 text-sm ${
            params.price === "under-75"
              ? "border-black bg-black text-white"
              : "border-black/20 bg-white text-black hover:bg-black/5"
          }`}
        >
          Under $75
        </Link>
        <Link
          href={{
            pathname: "/products",
            query: {
              ...(selectedCategory ? { category: selectedCategory } : {}),
              ...(searchQuery ? { q: searchQuery } : {}),
              ...(featuredOnly ? { featured: "1" } : {}),
              price: "75-150",
            },
          }}
          className={`rounded-full border px-4 py-2 text-sm ${
            params.price === "75-150"
              ? "border-black bg-black text-white"
              : "border-black/20 bg-white text-black hover:bg-black/5"
          }`}
        >
          $75-$150
        </Link>
        <Link
          href={{
            pathname: "/products",
            query: {
              ...(selectedCategory ? { category: selectedCategory } : {}),
              ...(searchQuery ? { q: searchQuery } : {}),
              ...(featuredOnly ? { featured: "1" } : {}),
              price: "150-plus",
            },
          }}
          className={`rounded-full border px-4 py-2 text-sm ${
            params.price === "150-plus"
              ? "border-black bg-black text-white"
              : "border-black/20 bg-white text-black hover:bg-black/5"
          }`}
        >
          $150+
        </Link>
      </section>

      {products.length === 0 ? (
        <section className="rounded-2xl border border-black/10 bg-white p-8 text-center text-black/70">
          No products found. Try a different name or filter.
        </section>
      ) : (
        <ProductGrid products={products} />
      )}
    </main>
  );
}
