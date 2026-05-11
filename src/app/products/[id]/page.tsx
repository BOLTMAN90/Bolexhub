import Link from "next/link";
import { notFound } from "next/navigation";

import { getRelatedProducts, getSingleProduct } from "@/application/use-cases/products";
import { ProductGrid } from "@/components/ProductGrid";
import { ProductDetailShowcase } from "@/features/products/ProductDetailShowcase";

export const revalidate = 120;

type ProductDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { id } = await params;
  const product = await getSingleProduct(id);

  if (!product) {
    notFound();
  }

  const relatedProducts = await getRelatedProducts(product.category, product.id);

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-16">
      <Link href="/products" className="mb-6 inline-block text-sm text-black/70 underline">
        Back to products
      </Link>
      <ProductDetailShowcase product={product} />

      {relatedProducts.length > 0 ? (
        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight text-black">
            Related Products
          </h2>
          <ProductGrid products={relatedProducts} columns="three" />
        </section>
      ) : null}
    </main>
  );
}
