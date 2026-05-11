import type { Product, ProductCategory } from "@/types/product";

const categoryColors: Record<ProductCategory, string[]> = {
  kids: ["Sky Blue", "Sun Yellow", "Mint Green", "Coral", "Navy", "White"],
  teen: ["Black", "White", "Charcoal", "Olive", "Royal Blue", "Burgundy"],
  youth: ["Black", "White", "Stone", "Navy", "Forest Green", "Mocha"],
  adult: ["Black", "White", "Navy", "Charcoal", "Beige", "Wine"],
};

export const getProductColors = (product: Product) => {
  const fromProduct = product.available_colors?.filter(Boolean) ?? [];
  if (fromProduct.length > 0) {
    return fromProduct;
  }
  return categoryColors[product.category];
};
