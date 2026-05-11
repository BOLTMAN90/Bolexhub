import type { ProductCategory } from "@/types/product";
import { createSupabaseServerClient } from "@/infrastructure/supabase/server";
import {
  getProductById,
  listFeaturedProducts,
  listProducts,
  type ProductListFilters,
} from "@/infrastructure/repositories/product-repository";

type ProductQueryFilters = ProductListFilters & {
  category?: ProductCategory;
};

export const getProducts = async (filters: ProductQueryFilters = {}) => {
  const supabase = await createSupabaseServerClient();
  return listProducts(supabase, filters);
};

export const getFeaturedProducts = async () => {
  const supabase = await createSupabaseServerClient();
  return listFeaturedProducts(supabase);
};

export const getSingleProduct = async (productId: string) => {
  const supabase = await createSupabaseServerClient();
  return getProductById(supabase, productId);
};

export const getRelatedProducts = async (category: ProductCategory, currentId: string) => {
  const supabase = await createSupabaseServerClient();
  const products = await listProducts(supabase, { category });
  return products.filter((product) => product.id !== currentId).slice(0, 4);
};
