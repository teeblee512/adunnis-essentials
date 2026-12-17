"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CATEGORY_NAMES } from "@/data/brand";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";

import { Product } from "@/types";

export function MarketplaceFeed({
  products = PRODUCTS,
}: {
  products?: Product[];
}) {
  const [activeCat, setActiveCat] = useState<string>("All");

  const visibleProducts =
    activeCat === "All"
      ? products
      : products.filter((p) => p.category === activeCat);

  return (
    <section className="mx-auto max-w-7xl px-3 pt-6 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
        <h2 className="text-lg font-extrabold tracking-tight text-[#141414] sm:text-xl">
          More to Love
        </h2>
        <Link
          href="/shop"
          className="text-xs font-bold text-[#A61C3C] underline underline-offset-4"
        >
          Browse Full Catalogue
        </Link>
      </div>

      {/* Temu-style interactive category tabs right inside the feed */}
      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {["All", ...CATEGORY_NAMES].map((cat) => {
          const active = activeCat === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? "bg-[#141414] text-white"
                  : "border border-neutral-200 bg-white text-neutral-700 hover:border-[#141414]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
