"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatNaira } from "@/lib/format";

export default function CartPage() {
  const { items, isHydrated, subtotal, totalItems, updateQuantity, removeFromCart } =
    useCart();

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[#6B5550]">
        Loading your shopping bag...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="border-b border-[#DDAEAD]/35 pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A064]">
          Your Selection
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-[#352521]">
          Shopping Bag ({totalItems})
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="mt-12 rounded-[2rem] border border-[#DDAEAD]/35 bg-white p-12 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F4D6D5]/50 text-[#352521]">
            <ShoppingBag className="h-7 w-7 text-[#A98349]" />
          </div>
          <h2 className="mt-5 font-display text-2xl font-semibold text-[#352521]">
            Your shopping bag is empty
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#6B5550]">
            Explore our curated women&apos;s fashion, kids&apos; essentials,
            home décor, and lifestyle pieces to get started.
          </p>
          <Link
            href="/shop"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#352521] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFF8F2] transition-colors hover:bg-[#4A3530]"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="h-4 w-4 text-[#C6A064]" />
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Cart Items */}
          <div className="space-y-4 lg:col-span-8">
            {items.map((item) => (
              <div
                key={item.cartItemId}
                className="flex flex-col gap-4 rounded-2xl border border-[#DDAEAD]/30 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:p-5"
              >
                <Link
                  href={`/product/${item.slug}`}
                  className="h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-[#FFF8F2]"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </Link>

                <div className="flex flex-1 flex-col">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C6A064]">
                    {item.category}
                  </p>
                  <Link
                    href={`/product/${item.slug}`}
                    className="mt-1 font-display text-xl font-semibold text-[#352521] hover:text-[#A98349]"
                  >
                    {item.name}
                  </Link>

                  {(item.selectedSize || item.selectedColor) && (
                    <div className="mt-1.5 flex flex-wrap gap-2 text-xs text-[#6B5550]">
                      {item.selectedSize && (
                        <span className="rounded-full bg-[#FFF8F2] px-2.5 py-0.5">
                          Size: {item.selectedSize}
                        </span>
                      )}
                      {item.selectedColor && (
                        <span className="rounded-full bg-[#FFF8F2] px-2.5 py-0.5">
                          Colour: {item.selectedColor}
                        </span>
                      )}
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="inline-flex items-center rounded-full border border-[#DDAEAD]/50 bg-[#FFF8F2] p-0.5">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.cartItemId, item.quantity - 1)
                        }
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded-full text-[#352521] hover:bg-[#F4D6D5]/50"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-9 text-center text-xs font-semibold text-[#352521]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.cartItemId, item.quantity + 1)
                        }
                        aria-label={`Increase quantity of ${item.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded-full text-[#352521] hover:bg-[#F4D6D5]/50"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-xs text-[#6B5550]">
                          {formatNaira(item.price)} each
                        </p>
                        <p className="text-base font-bold text-[#352521]">
                          {formatNaira(item.price * item.quantity)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.cartItemId)}
                        aria-label={`Remove ${item.name} from bag`}
                        className="rounded-full p-2 text-[#6B5550] transition-colors hover:bg-[#F4D6D5]/50 hover:text-[#352521]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#352521] underline decoration-[#C6A064] underline-offset-4 hover:text-[#A98349]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Continue Shopping</span>
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-[2rem] border border-[#DDAEAD]/40 bg-white p-6 shadow-sm sm:p-7">
              <h2 className="font-display text-2xl font-semibold text-[#352521]">
                Order Summary
              </h2>

              <div className="mt-6 space-y-3 border-b border-[#DDAEAD]/30 pb-5 text-sm">
                <div className="flex justify-between text-[#6B5550]">
                  <span>Items ({totalItems})</span>
                  <span className="font-semibold text-[#352521]">
                    {formatNaira(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-[#6B5550]">
                  <span>Dispatch Delivery Fee</span>
                  <span className="font-medium text-[#A98349]">
                    Awaiting confirmation
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-baseline justify-between">
                <span className="text-sm font-semibold text-[#352521]">
                  Subtotal
                </span>
                <span className="text-2xl font-bold text-[#352521]">
                  {formatNaira(subtotal)}
                </span>
              </div>

              <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-[#FFF8F2] p-3.5 text-xs text-[#6B5550]">
                <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A064]" />
                <p>
                  Delivery fees are confirmed by Adunni&apos;s Essentials on
                  WhatsApp based on your delivery location.
                </p>
              </div>

              <Link
                href="/checkout"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#352521] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFF8F2] shadow-sm transition-colors hover:bg-[#4A3530]"
              >
                <span>Proceed to WhatsApp Checkout</span>
                <ArrowRight className="h-4 w-4 text-[#C6A064]" />
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
