import type { SupabaseClient } from "@supabase/supabase-js";

import { FALLBACK_PRODUCTS } from "@/lib/constants/products";
import type { Product, ProductCategory } from "@/types/product";

const mapProduct = (row: Product): Product => row;

export type ProductListFilters = {
  category?: ProductCategory;
  featuredOnly?: boolean;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
};

const applyFilters = (products: Product[], filters: ProductListFilters) =>
  products.filter((product) => {
    if (filters.category && product.category !== filters.category) {
      return false;
    }
    if (filters.featuredOnly && !product.featured) {
      return false;
    }
    if (typeof filters.minPrice === "number" && product.price < filters.minPrice) {
      return false;
    }
    if (typeof filters.maxPrice === "number" && product.price > filters.maxPrice) {
      return false;
    }
    if (
      filters.search &&
      !product.name.toLowerCase().includes(filters.search.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

export const listProducts = async (
  supabase: SupabaseClient,
  filters: ProductListFilters = {},
): Promise<Product[]> => {
  try {
    let query = supabase
      .from("products")
      .select(
        "id, name, description, price, category, image_url, featured, active",
      )
      .eq("active", true)
      .order("featured", { ascending: false })
      .order("name", { ascending: true });

    if (filters.category) {
      query = query.eq("category", filters.category);
    }
    if (filters.featuredOnly) {
      query = query.eq("featured", true);
    }
    if (typeof filters.minPrice === "number") {
      query = query.gte("price", filters.minPrice);
    }
    if (typeof filters.maxPrice === "number") {
      query = query.lte("price", filters.maxPrice);
    }
    if (filters.search) {
      query = query.ilike("name", `%${filters.search}%`);
    }

    const { data, error } = await query.returns<Product[]>();

    if (error) {
      throw new Error(error.message);
    }

    return (data ?? []).map(mapProduct);
  } catch {
    const activeFallback = FALLBACK_PRODUCTS.filter((product) => product.active);
    return applyFilters(activeFallback, filters);
  }
};

export const listFeaturedProducts = async (
  supabase: SupabaseClient,
): Promise<Product[]> => {
  const products = await listProducts(supabase);
  return products.filter((product) => product.featured);
};

export const getProductById = async (
  supabase: SupabaseClient,
  productId: string,
): Promise<Product | null> => {
  try {
    const { data, error } = await supabase
      .from("products")
      .select(
        "id, name, description, price, category, image_url, featured, active",
      )
      .eq("id", productId)
      .eq("active", true)
      .maybeSingle<Product>();

    if (error) {
      throw new Error(error.message);
    }

    return data ? mapProduct(data) : null;
  } catch {
    return (
      FALLBACK_PRODUCTS.find(
        (product) => product.id === productId && product.active,
      ) ?? null
    );
  }
};
