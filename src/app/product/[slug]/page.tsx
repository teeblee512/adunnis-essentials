"use client";

import React, { use, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Check,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Truck,
  Zap,
} from "lucide-react";
import { getProductBySlug, PRODUCTS } from "@/data/products";
import { Product } from "@/types";
import { formatNaira } from "@/lib/format";
import { buildProductEnquiryUrl } from "@/lib/whatsapp";
import { useCart } from "@/context/CartContext";
import { ProductCard } from "@/components/product/ProductCard";

export default function ProductDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const router = useRouter();
  const { addToCart } = useCart();

  const [allProducts, setAllProducts] = useState<Product[]>(PRODUCTS);
  const [loadedLive, setLoadedLive] = useState(false);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.products) setAllProducts(data.products);
      })
      .catch(() => {})
      .finally(() => setLoadedLive(true));
  }, []);

  const product =
    allProducts.find((p) => p.slug === slug) ?? getProductBySlug(slug);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    product?.sizes?.[0]
  );
  const [selectedColor, setSelectedColor] = useState<string | undefined>(
    product?.colors?.[0]?.name
  );
  const [quantity, setQuantity] = useState(1);

  if (!product && !loadedLive) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center text-sm text-[#6B5550]">
        Loading product...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-4xl font-semibold text-[#352521]">
          Product Not Found
        </h1>
        <p className="mt-3 text-sm text-[#6B5550]">
          The product you are looking for may have moved or sold out.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#352521] px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#FFF8F2]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Shop
        </Link>
      </div>
    );
  }

  const related = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const enquiryUrl = buildProductEnquiryUrl(
    product,
    selectedSize,
    selectedColor
  );

  function handleBuyNow() {
    if (!product) return;
    addToCart(product, quantity, selectedSize, selectedColor);
    router.push("/checkout");
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Breadcrumb */}
      <nav className="mb-8 flex items-center gap-2 text-xs text-[#6B5550]">
        <Link href="/" className="hover:text-[#352521]">
          Home
        </Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-[#352521]">
          Shop
        </Link>
        <span>/</span>
        <span className="font-medium text-[#352521]">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Image Gallery */}
        <div className="space-y-4 lg:col-span-6">
          <div className="aspect-[4/5] overflow-hidden rounded-[2rem] border border-[#DDAEAD]/35 bg-white shadow-sm">
            <img
              src={product.images[activeImageIndex] || product.images[0]}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>

          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  className={`h-20 w-20 overflow-hidden rounded-xl border-2 transition-all ${
                    activeImageIndex === idx
                      ? "border-[#C6A064] shadow-sm"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} view ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A064]">
              {product.category}
            </span>
            <span className="text-[#DDAEAD]">•</span>
            <span
              className={`rounded-full px-3 py-0.5 text-xs font-semibold ${
                product.stockStatus === "In Stock"
                  ? "bg-[#F4D6D5]/60 text-[#352521]"
                  : product.stockStatus === "Low Stock"
                  ? "bg-[#C6A064]/25 text-[#352521]"
                  : "bg-[#352521]/15 text-[#6B5550]"
              }`}
            >
              {product.stockStatus}
            </span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-semibold text-[#352521] sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-2xl font-bold text-[#352521] sm:text-3xl">
              {formatNaira(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="text-base text-[#6B5550] line-through">
                {formatNaira(product.compareAtPrice)}
              </span>
            )}
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#6B5550] sm:text-base">
            {product.description}
          </p>

          {/* Colour Selector (only when applicable) */}
          {product.colors && product.colors.length > 0 && (
            <div className="mt-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#352521]">
                Colour:{" "}
                <span className="font-normal normal-case text-[#6B5550]">
                  {selectedColor}
                </span>
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {product.colors.map((color) => {
                  const active = selectedColor === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color.name)}
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                        active
                          ? "border-[#352521] bg-[#352521] text-[#FFF8F2]"
                          : "border-[#DDAEAD]/60 bg-white text-[#352521] hover:border-[#C6A064]"
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Size Selector (only when applicable) */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#352521]">
                Size:{" "}
                <span className="font-normal normal-case text-[#6B5550]">
                  {selectedSize}
                </span>
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-12 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all ${
                        active
                          ? "border-[#352521] bg-[#352521] text-[#FFF8F2]"
                          : "border-[#DDAEAD]/60 bg-white text-[#352521] hover:border-[#C6A064]"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity Selector */}
          <div className="mt-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#352521]">
              Quantity
            </p>
            <div className="mt-3 inline-flex items-center rounded-full border border-[#DDAEAD]/60 bg-white p-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#352521] hover:bg-[#F4D6D5]/40"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-12 text-center text-sm font-semibold text-[#352521]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#352521] hover:bg-[#F4D6D5]/40"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              disabled={product.stockStatus === "Out of Stock"}
              onClick={() =>
                addToCart(product, quantity, selectedSize, selectedColor)
              }
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#352521] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFF8F2] shadow-sm transition-colors hover:bg-[#4A3530] disabled:opacity-50"
            >
              <ShoppingBag className="h-4 w-4 text-[#F4D6D5]" />
              <span>Add to Cart</span>
            </button>

            <button
              type="button"
              disabled={product.stockStatus === "Out of Stock"}
              onClick={handleBuyNow}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#C6A064] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#352521] shadow-sm transition-colors hover:bg-[#D4B178] disabled:opacity-50"
            >
              <Zap className="h-4 w-4" />
              <span>Buy Now</span>
            </button>
          </div>

          {/* WhatsApp Enquiry */}
          <a
            href={enquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center justify-center gap-2 rounded-full border border-[#352521]/30 bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#352521] transition-colors hover:border-[#352521] hover:bg-[#F4D6D5]/30"
          >
            <MessageCircle className="h-4 w-4 text-[#25D366]" />
            <span>Enquire About This Product on WhatsApp</span>
          </a>

          {/* Delivery Notice */}
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#DDAEAD]/35 bg-white p-4 text-xs text-[#6B5550]">
            <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A064]" />
            <p>
              Delivered via dispatch riders across Nigeria. Delivery fee is
              confirmed by Adunni&apos;s Essentials on WhatsApp based on your
              exact location.
            </p>
          </div>

          {/* Product Details List */}
          <div className="mt-7 border-t border-[#DDAEAD]/35 pt-6">
            <h2 className="font-display text-lg font-semibold text-[#352521]">
              Product Highlights
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[#6B5550]">
              {product.details.map((detail, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A064]" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-[#6B5550]/80">SKU: {product.sku}</p>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-20 border-t border-[#DDAEAD]/35 pt-14">
          <h2 className="font-display text-3xl font-semibold text-[#352521]">
            You May Also Like
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
