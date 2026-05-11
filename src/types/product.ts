export type ProductCategory = "kids" | "teen" | "youth" | "adult";

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  image_url: string;
  available_colors?: string[];
  featured: boolean;
  active: boolean;
};
