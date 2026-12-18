import { PRODUCTS } from "@/data/products";
import { Product, ProductCategory, StockStatus } from "@/types";
import { readStore, writeStore } from "./db";
import { getSupabaseAdmin } from "./supabase";

interface SupabaseProductRow {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  compare_at_price: number | null;
  short_description: string;
  description: string;
  images: string[];
  sizes: string[] | null;
  colors: { name: string; hex: string }[] | null;
  stock_status: string;
  stock_count: number;
  is_featured: boolean;
  is_new_arrival: boolean;
  is_best_seller: boolean;
  is_flash_deal: boolean;
  rating: number;
  sold_count: number;
  details: string[];
  sku: string;
}

function fromRow(row: SupabaseProductRow): Product {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    category: row.category as ProductCategory,
    price: Number(row.price),
    compareAtPrice: row.compare_at_price ? Number(row.compare_at_price) : undefined,
    shortDescription: row.short_description || "",
    description: row.description || "",
    images: Array.isArray(row.images) && row.images.length > 0 ? row.images : ["/images/cat-fashion.png"],
    sizes: Array.isArray(row.sizes) && row.sizes.length > 0 ? row.sizes : undefined,
    colors: Array.isArray(row.colors) && row.colors.length > 0 ? row.colors : undefined,
    stockStatus: (row.stock_status as StockStatus) || "In Stock",
    stockCount: Number(row.stock_count ?? 10),
    isFeatured: Boolean(row.is_featured),
    isNewArrival: Boolean(row.is_new_arrival),
    isBestSeller: Boolean(row.is_best_seller),
    isFlashDeal: Boolean(row.is_flash_deal),
    rating: Number(row.rating ?? 4.9),
    soldCount: Number(row.sold_count ?? 0),
    details: Array.isArray(row.details) ? row.details : [],
    sku: row.sku,
  };
}

function toRow(p: Product): SupabaseProductRow {
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    category: p.category,
    price: p.price,
    compare_at_price: p.compareAtPrice ?? null,
    short_description: p.shortDescription,
    description: p.description,
    images: p.images,
    sizes: p.sizes ?? null,
    colors: p.colors ?? null,
    stock_status: p.stockStatus,
    stock_count: p.stockCount,
    is_featured: Boolean(p.isFeatured),
    is_new_arrival: Boolean(p.isNewArrival),
    is_best_seller: Boolean(p.isBestSeller),
    is_flash_deal: Boolean(p.isFlashDeal),
    rating: p.rating,
    sold_count: p.soldCount,
    details: p.details,
    sku: p.sku,
  };
}

export async function getAllProducts(): Promise<Product[]> {
  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      if (data.length === 0) {
        // Seed initial catalogue into Supabase on first run
        await supabase.from("products").upsert(PRODUCTS.map(toRow));
        return PRODUCTS;
      }
      return (data as SupabaseProductRow[]).map(fromRow);
    }
  }
  return readStore().products;
}

export async function insertProducts(newProducts: Product[]): Promise<void> {
  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { error } = await supabase
      .from("products")
      .insert(newProducts.map(toRow));
    if (!error) return;
  }
  const db = readStore();
  db.products = [...newProducts, ...db.products];
  writeStore(db);
}

export async function updateProductPriceStock(
  id: string,
  price: number,
  stockCount: number
): Promise<Product | null> {
  const stockStatus: StockStatus =
    stockCount <= 0 ? "Out of Stock" : stockCount <= 4 ? "Low Stock" : "In Stock";

  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data, error } = await supabase
      .from("products")
      .update({
        price,
        stock_count: stockCount,
        stock_status: stockStatus,
      })
      .eq("id", id)
      .select("*")
      .single();

    if (!error && data) {
      return fromRow(data as SupabaseProductRow);
    }
  }

  const db = readStore();
  const idx = db.products.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  db.products[idx] = {
    ...db.products[idx],
    price,
    stockCount,
    stockStatus,
  };
  writeStore(db);
  return db.products[idx];
}

export async function applyCategoryDiscount(
  category: string,
  pct: number
): Promise<number> {
  const all = await getAllProducts();
  const targets = all.filter((p) => category === "All" || p.category === category);
  const supabase = getSupabaseAdmin();

  if (supabase) {
    for (const p of targets) {
      const basePrice = p.compareAtPrice || p.price;
      const discountedPrice = Math.round((basePrice * (100 - pct)) / 100);
      await supabase
        .from("products")
        .update({
          compare_at_price: basePrice,
          price: discountedPrice,
          is_flash_deal: true,
        })
        .eq("id", p.id);
    }
    return targets.length;
  }

  const db = readStore();
  db.products = db.products.map((p) => {
    if (category === "All" || p.category === category) {
      const basePrice = p.compareAtPrice || p.price;
      return {
        ...p,
        compareAtPrice: basePrice,
        price: Math.round((basePrice * (100 - pct)) / 100),
        isFlashDeal: true,
      };
    }
    return p;
  });
  writeStore(db);
  return targets.length;
}

export async function deleteProductById(id: string): Promise<void> {
  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (!error) return;
  }
  const db = readStore();
  db.products = db.products.filter((p) => p.id !== id);
  writeStore(db);
}
