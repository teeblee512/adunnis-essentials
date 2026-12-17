"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatNaira } from "@/lib/format";

export function CartDrawer() {
  const {
    items,
    totalItems,
    subtotal,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeFromCart,
  } = useCart();

  if (!isDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#141414]/50 backdrop-blur-sm"
        onClick={closeDrawer}
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FFF8F2] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#DDAEAD]/35 bg-white px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[#C6A064]" />
            <h2 className="font-display text-xl font-bold text-[#352521]">
              Your Bag ({totalItems})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close shopping bag"
            className="rounded-full p-1.5 text-[#6B5550] hover:bg-[#F4D6D5]/40 hover:text-[#352521]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="h-10 w-10 text-[#DDAEAD]" />
              <p className="mt-3 font-display text-xl font-semibold text-[#352521]">
                Your bag is empty
              </p>
              <p className="mt-1 text-xs text-[#6B5550]">
                Tap &ldquo;Add to Cart&rdquo; on any product to start shopping.
              </p>
              <Link
                href="/shop"
                onClick={closeDrawer}
                className="mt-5 rounded-full bg-[#352521] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FFF8F2]"
              >
                Explore Deals
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li
                  key={item.cartItemId}
                  className="flex gap-3 rounded-xl border border-[#DDAEAD]/30 bg-white p-3"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-16 shrink-0 rounded-lg object-cover"
                  />
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={closeDrawer}
                        className="line-clamp-2 text-xs font-semibold text-[#352521] hover:text-[#A98349]"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.cartItemId)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#6B5550] hover:text-red-700"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    {(item.selectedSize || item.selectedColor) && (
                      <p className="mt-0.5 text-[10px] text-[#6B5550]">
                        {[item.selectedSize, item.selectedColor]
                          .filter(Boolean)
                          .join(" • ")}
                      </p>
                    )}
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="inline-flex items-center rounded-full border border-[#DDAEAD]/50 bg-[#FFF8F2]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.cartItemId, item.quantity - 1)
                          }
                          className="px-2 py-1 text-[#352521]"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2 text-xs font-bold text-[#352521]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.cartItemId, item.quantity + 1)
                          }
                          className="px-2 py-1 text-[#352521]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-xs font-extrabold text-[#352521]">
                        {formatNaira(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#DDAEAD]/35 bg-white p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-[#6B5550]">Subtotal</span>
              <span className="text-lg font-extrabold text-[#352521]">
                {formatNaira(subtotal)}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-[#6B5550]">
              Dispatch delivery fee confirmed on WhatsApp per location.
            </p>
            <div className="mt-3.5 grid grid-cols-2 gap-2">
              <Link
                href="/cart"
                onClick={closeDrawer}
                className="flex items-center justify-center rounded-full border border-[#352521] py-3 text-xs font-bold text-[#352521] hover:bg-[#FFF8F2]"
              >
                View Cart
              </Link>
              <Link
                href="/checkout"
                onClick={closeDrawer}
                className="flex items-center justify-center gap-1 rounded-full bg-[#352521] py-3 text-xs font-bold text-[#FFF8F2] hover:bg-[#4A3530]"
              >
                <span>WhatsApp Checkout</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#C6A064]" />
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
