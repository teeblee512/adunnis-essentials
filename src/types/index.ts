export type ProductCategory =
  | "Women's Fashion"
  | "Kids' Essentials"
  | "Home Décor"
  | "Home Essentials"
  | "Lifestyle Products"
  | "Accessories and Gifts";

export type StockStatus = "In Stock" | "Low Stock" | "Out of Stock";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number; // Nigerian Naira (NGN)
  compareAtPrice?: number;
  shortDescription: string;
  description: string;
  images: string[];
  sizes?: string[];
  colors?: { name: string; hex: string }[];
  stockStatus: StockStatus;
  stockCount: number;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  isFlashDeal?: boolean;
  rating: number;
  soldCount: number;
  details: string[];
  sku: string;
}

export interface CartItem {
  cartItemId: string; // unique per product + size + color
  productId: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  image: string;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export interface CheckoutFormData {
  fullName: string;
  phone: string;
  email: string;
  state: string;
  city: string;
  address: string;
  landmark: string;
  instructions: string;
}

export interface CategoryInfo {
  name: ProductCategory;
  slug: string;
  tagline: string;
  image: string;
}
