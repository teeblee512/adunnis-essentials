"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { CATEGORY_NAMES } from "@/data/brand";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { Product, ProductCategory } from "@/types";

type SortOption = "featured" | "newest" | "price-asc" | "price-desc";

function ShopCatalogueContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";
  const initialSort = (searchParams.get("sort") as SortOption) || "featured";
  const initialQuery = searchParams.get("q") || "";

  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState<string>(
    CATEGORY_NAMES.includes(initialCategory as ProductCategory)
      ? initialCategory
      : "All"
  );
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.products) setProducts(data.products);
      })
      .catch(() => {});
  }, []);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "newest") {
        return Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival));
      }
      return Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured));
    });
  }, [products, selectedCategory, searchQuery, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* Page Header */}
      <div className="border-b border-[#DDAEAD]/35 pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A064]">
          Adunni&apos;s Essentials Catalogue
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-[#352521] sm:text-5xl">
          Shop All Essentials
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#6B5550] sm:text-base">
          Browse our curated women&apos;s fashion, kids&apos; essentials, home
          décor, home essentials, lifestyle pieces, and luxury gift sets.
        </p>
      </div>

      {/* Search & Sort Controls */}
      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 md:max-w-md">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B5550]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search fashion, kids, home décor, gifts..."
            aria-label="Search products"
            className="w-full rounded-full border border-[#DDAEAD]/50 bg-white py-3 pl-11 pr-10 text-sm text-[#352521] placeholder:text-[#6B5550]/70 focus:border-[#C6A064] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6B5550] hover:text-[#352521]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          <SlidersHorizontal className="h-4 w-4 text-[#C6A064]" />
          <label htmlFor="sort-select" className="text-xs font-medium text-[#6B5550]">
            Sort by:
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="rounded-full border border-[#DDAEAD]/50 bg-white px-4 py-2.5 text-xs font-medium text-[#352521] focus:border-[#C6A064] focus:outline-none"
          >
            <option value="featured">Featured</option>
            <option value="newest">New Arrivals</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-6 flex flex-wrap gap-2">
        {["All", ...CATEGORY_NAMES].map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-all ${
                active
                  ? "bg-[#352521] text-[#FFF8F2] shadow-sm"
                  : "border border-[#DDAEAD]/45 bg-white text-[#6B5550] hover:border-[#C6A064] hover:text-[#352521]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Results Count */}
      <p className="mt-6 text-xs text-[#6B5550]">
        Showing{" "}
        <span className="font-semibold text-[#352521]">
          {filteredProducts.length}
        </span>{" "}
        {filteredProducts.length === 1 ? "product" : "products"}
        {selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}
      </p>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-[#DDAEAD]/35 bg-white p-12 text-center">
          <p className="font-display text-2xl font-semibold text-[#352521]">
            No matching products found
          </p>
          <p className="mt-2 text-sm text-[#6B5550]">
            Try clearing your search or selecting another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="mt-6 rounded-full bg-[#352521] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#FFF8F2]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[#6B5550]">
          Loading catalogue...
        </div>
      }
    >
      <ShopCatalogueContent />
    </Suspense>
  );
}
