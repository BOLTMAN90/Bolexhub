import { ProductCard } from "@/features/products/ProductCard";
import type { Product } from "@/types/product";

type ProductGridProps = {
  products: Product[];
  columns?: "three" | "four";
};

export function ProductGrid({ products, columns = "four" }: ProductGridProps) {
  const gridClass =
    columns === "three"
      ? "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      : "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6";

  return (
    <section className={gridClass}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </section>
  );
}
