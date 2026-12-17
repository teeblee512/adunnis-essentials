"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Flame, Heart, Plus, ShoppingCart, Star } from "lucide-react";
import { Product } from "@/types";
import { formatNaira } from "@/lib/format";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, openDrawer } = useCart();
  const [liked, setLiked] = useState(false);

  const savings =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? product.compareAtPrice - product.price
      : 0;

  const discountPercent =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round((savings / product.compareAtPrice) * 100)
      : null;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
      {/* Image + Jumia-Style '+' Quick Add */}
      <div className="relative aspect-square w-full overflow-hidden bg-neutral-100">
        <Link href={`/product/${product.slug}`} className="block h-full w-full">
          <img
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Quick-Add Circle Button (Jumia Style) */}
        <button
          type="button"
          disabled={product.stockStatus === "Out of Stock"}
          onClick={() => {
            addToCart(product, 1);
            openDrawer();
          }}
          aria-label={`Quick add ${product.name}`}
          className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#141414]/85 text-white shadow-md transition-transform hover:scale-110 hover:bg-[#E11D48] disabled:opacity-40"
        >
          <Plus className="h-4 w-4" />
        </button>

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={() => setLiked((prev) => !prev)}
          aria-label={liked ? "Remove from saved" : "Save item"}
          className="absolute left-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-neutral-600 shadow-sm hover:scale-110"
        >
          <Heart
            className={`h-3.5 w-3.5 ${
              liked ? "fill-[#E11D48] text-[#E11D48]" : ""
            }`}
          />
        </button>
      </div>

      {/* Jumia Stock Status Strip */}
      <div
        className={`px-2.5 py-1 text-center text-[10px] font-bold ${
          product.stockStatus === "Low Stock"
            ? "bg-rose-100 text-[#BE123C]"
            : "bg-amber-50 text-amber-800"
        }`}
      >
        {product.stockStatus === "Low Stock"
          ? `${product.stockCount} items left!`
          : `${product.stockCount} items in stock`}
      </div>

      {/* Card Body (Temu × Jumia Conversion Layout) */}
      <div className="flex flex-1 flex-col p-2.5 sm:p-3">
        <Link
          href={`/product/${product.slug}`}
          className="line-clamp-2 text-xs font-semibold leading-snug text-[#141414] hover:text-[#E11D48] sm:text-sm"
        >
          {product.name}
        </Link>

        {/* Price + Green Discount Pill */}
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <span className="text-sm font-black text-[#141414] sm:text-base">
            {formatNaira(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-[11px] text-neutral-400 line-through">
              {formatNaira(product.compareAtPrice)}
            </span>
          )}
          {discountPercent && (
            <span className="rounded bg-[#15803D] px-1.5 py-0.5 text-[10px] font-bold text-white">
              -{discountPercent}%
            </span>
          )}
        </div>

        {/* Temu-Style Orange Savings Strip */}
        {savings > 0 && (
          <div className="mt-1.5 inline-flex w-fit items-center gap-1 rounded bg-[#F97316] px-2 py-0.5 text-[10px] font-bold text-white">
            <span>Save {formatNaira(savings)}</span>
          </div>
        )}

        {/* Rating + Sold Count + Star Seller Badge */}
        <div className="mt-2 flex items-center justify-between gap-1 text-[10px] text-neutral-500">
          <span className="inline-flex items-center gap-1">
            <Star className="h-3 w-3 fill-[#F59E0B] text-[#F59E0B]" />
            <strong className="text-[#141414]">
              {product.rating.toFixed(1)}
            </strong>
            <span className="inline-flex items-center gap-0.5 text-[#EA580C]">
              <Flame className="h-3 w-3" />
              {product.soldCount}+ sold
            </span>
          </span>
        </div>

        {/* Bottom Action Row */}
        <div className="mt-auto flex items-center justify-between gap-2 pt-2.5">
          <span className="rounded bg-purple-700 px-1.5 py-0.5 text-[9px] font-bold text-white">
            ★ Star Seller
          </span>
          <button
            type="button"
            disabled={product.stockStatus === "Out of Stock"}
            onClick={() => {
              addToCart(product, 1);
              openDrawer();
            }}
            aria-label={`Add ${product.name} to cart`}
            className="inline-flex items-center gap-1 rounded-full border border-neutral-300 bg-white px-2.5 py-1 text-[10px] font-bold text-[#141414] transition-colors hover:border-[#F97316] hover:bg-[#F97316] hover:text-white"
          >
            <ShoppingCart className="h-3 w-3" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}
