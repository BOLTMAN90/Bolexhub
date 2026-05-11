import Link from "next/link";
import { getFeaturedProducts, getProducts } from "@/application/use-cases/products";
import { FeaturedCarousel } from "@/components/FeaturedCarousel";
import { HeroSection } from "@/components/HeroSection";
import { ProductGrid } from "@/components/ProductGrid";
import { createSupabaseServerClient } from "@/infrastructure/supabase/server";

export const revalidate = 120;

export default async function Home() {
  const [featuredProducts, allProducts] = await Promise.all([
    getFeaturedProducts(),
    getProducts(),
  ]);
  let isLoggedIn = false;
  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    isLoggedIn = Boolean(user);
  } catch {
    isLoggedIn = false;
  }
  const ageSections = [
    {
      slug: "kids",
      title: "Kids",
      description: "Colorful essentials designed for comfort, play, and movement.",
    },
    {
      slug: "teen",
      title: "Teen",
      description: "Street-inspired fits with trend-forward layers and everyday staples.",
    },
    {
      slug: "youth",
      title: "Youth",
      description: "Clean silhouettes and versatile looks for school, weekends, and nights out.",
    },
    {
      slug: "adult",
      title: "Adult",
      description: "Refined wardrobe pieces built for work, travel, and everything between.",
    },
  ] as const;

  return (
    <main
      className="mx-auto flex min-h-screen w-full max-w-[1480px] flex-col px-4 py-10 sm:px-6 md:py-12"
      aria-label="Homepage"
    >
      <HeroSection isLoggedIn={isLoggedIn} />

      <section className="mt-8">
        <FeaturedCarousel products={featuredProducts} />
      </section>

      <section className="mt-8" aria-label="Shop all clothing">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-black/55">
              Full catalog
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-black md:text-3xl">
              Shop all clothing
            </h2>
            <p className="mt-1 text-sm text-black/65">
              Browse every active style across kids, teen, youth, and adult.
            </p>
          </div>
          <Link
            href="/products"
            className="rounded-full border border-black/20 px-4 py-2 text-sm font-medium hover:bg-black/5"
          >
            Open catalog
          </Link>
        </div>
        {allProducts.length > 0 ? (
          <ProductGrid products={allProducts} />
        ) : (
          <p className="rounded-2xl border border-black/10 bg-white p-6 text-sm text-black/70">
            No products available right now. Check back soon.
          </p>
        )}
      </section>

      <section
        className="mt-10 rounded-[2rem] border border-black/10 bg-white p-6 shadow-sm md:p-8"
        aria-label="Shop categories"
      >
        <h2 className="text-2xl font-semibold tracking-tight text-black md:text-3xl">
          Shop by Category
        </h2>

        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
          <Link
            href="/products?category=kids"
            className="rounded-xl border border-black/15 px-4 py-3 text-center text-sm font-medium hover:bg-black/5"
          >
            Kids
          </Link>
          <Link
            href="/products?category=teen"
            className="rounded-xl border border-black/15 px-4 py-3 text-center text-sm font-medium hover:bg-black/5"
          >
            Teen
          </Link>
          <Link
            href="/products?category=youth"
            className="rounded-xl border border-black/15 px-4 py-3 text-center text-sm font-medium hover:bg-black/5"
          >
            Youth
          </Link>
          <Link
            href="/products?category=adult"
            className="rounded-xl border border-black/15 px-4 py-3 text-center text-sm font-medium hover:bg-black/5"
          >
            Adult
          </Link>
        </div>
      </section>

      <section
        className="mt-10 rounded-3xl border border-black/10 bg-white p-6 shadow-sm"
        aria-label="Age section highlights"
      >
        <h2 className="text-2xl font-semibold tracking-tight text-black">
          Explore Every Age Section
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-black/70">
          Start from your age group and browse a bigger, curated catalog.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {ageSections.map((section) => (
            <Link
              key={section.slug}
              href={`/products?category=${section.slug}`}
              className="rounded-3xl border border-black/10 p-5 transition hover:-translate-y-0.5 hover:border-black/20 hover:bg-black/[0.02]"
            >
              <h3 className="text-lg font-semibold text-black">{section.title}</h3>
              <p className="mt-1 text-sm text-black/70">{section.description}</p>
              <p className="mt-3 text-sm font-medium text-black">
                Browse {section.title} products
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
