"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Baby,
  Gift,
  Grid2X2,
  HelpCircle,
  Home,
  Lamp,
  MessageCircle,
  Phone,
  Search,
  Shirt,
  ShoppingBag,
  Sparkles,
  Store,
  Users,
  Coffee,
} from "lucide-react";
import { BRAND } from "@/data/brand";
import { useCart } from "@/context/CartContext";

const CATEGORY_BAR = [
  { label: "Official Store", href: "/shop", icon: Store },
  {
    label: "Women's Fashion",
    href: "/shop?category=Women's%20Fashion",
    icon: Shirt,
  },
  {
    label: "Kids' Essentials",
    href: "/shop?category=Kids'%20Essentials",
    icon: Baby,
  },
  {
    label: "Home Décor",
    href: "/shop?category=Home%20D%C3%A9cor",
    icon: Lamp,
  },
  {
    label: "Home Essentials",
    href: "/shop?category=Home%20Essentials",
    icon: Home,
  },
  {
    label: "Lifestyle",
    href: "/shop?category=Lifestyle%20Products",
    icon: Coffee,
  },
  {
    label: "Accessories & Gifts",
    href: "/shop?category=Accessories%20and%20Gifts",
    icon: Gift,
  },
  { label: "New Drops", href: "/shop?sort=newest", icon: Sparkles },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { totalItems, isHydrated, openDrawer } = useCart();
  const [searchTerm, setSearchTerm] = useState("");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = searchTerm.trim();
    if (q) {
      router.push(`/shop?q=${encodeURIComponent(q)}`);
    } else {
      router.push("/shop");
    }
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white shadow-sm">
        {/* Main Jumia-Style Top Row */}
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-3 py-3 sm:gap-5 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 focus:outline-none"
            aria-label="Adunni's Essentials & Fashion Home"
          >
            <div className="h-10 w-10 overflow-hidden rounded-full border-2 border-[#C6A064] bg-[#F4D6D5] sm:h-11 sm:w-11">
              <img
                src={BRAND.logoPath}
                alt="Adunni's Essentials Logo"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="hidden flex-col sm:flex">
              <span className="text-base font-black tracking-tight text-[#141414]">
                ADUNNI&apos;S
              </span>
              <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#E11D48]">
                Essentials &amp; Fashion
              </span>
            </div>
          </Link>

          {/* Jumia-Style Search Bar with Vibrant Search Button */}
          <form onSubmit={handleSearch} className="relative flex flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products, fashion, kids, home décor & gifts..."
              aria-label="Search products"
              className="w-full rounded-full border border-neutral-300 bg-neutral-50 py-2.5 pl-10 pr-24 text-xs text-[#141414] placeholder:text-neutral-500 focus:border-[#F97316] focus:bg-white focus:outline-none sm:text-sm"
            />
            <button
              type="submit"
              className="absolute bottom-1 right-1 top-1 rounded-full bg-gradient-to-r from-[#F97316] to-[#E11D48] px-4 text-xs font-bold text-white shadow-sm transition-opacity hover:opacity-95 sm:px-5"
            >
              Search
            </button>
          </form>

          {/* Desktop Quick Actions */}
          <div className="hidden items-center gap-5 lg:flex">
            <a
              href={BRAND.whatsappCommunityUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-700 hover:text-[#E11D48]"
            >
              <Users className="h-4 w-4 text-[#F97316]" />
              <span>VIP Community</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-700 hover:text-[#E11D48]"
            >
              <HelpCircle className="h-4 w-4 text-neutral-500" />
              <span>Help</span>
            </Link>
          </div>

          {/* Cart Button */}
          <button
            type="button"
            onClick={openDrawer}
            className="relative inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#141414] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-neutral-800 sm:px-4 sm:py-2.5"
            aria-label={`Shopping cart with ${isHydrated ? totalItems : 0} items`}
          >
            <ShoppingBag className="h-4 w-4 text-[#F97316]" />
            <span className="hidden sm:inline">Cart</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#E11D48] px-1 text-[11px] font-extrabold text-white">
              {isHydrated ? totalItems : 0}
            </span>
          </button>
        </div>

        {/* Jumia-Style Icon + Label Category Bar */}
        <div className="border-t border-neutral-100 bg-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 overflow-x-auto px-3 py-2 sm:px-6 lg:px-8">
            {CATEGORY_BAR.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-neutral-700 transition-colors hover:text-[#E11D48]"
                >
                  <Icon className="h-3.5 w-3.5 text-neutral-500" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </header>

      {/* Mobile App-Style Sticky Bottom Navigation */}
      <nav
        aria-label="Mobile app navigation"
        className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-5 border-t border-neutral-200 bg-white/95 py-1.5 backdrop-blur-md md:hidden"
      >
        <Link
          href="/"
          className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold ${
            pathname === "/" ? "text-[#E11D48]" : "text-neutral-500"
          }`}
        >
          <Home className="h-5 w-5" />
          <span>Home</span>
        </Link>
        <Link
          href="/shop"
          className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold ${
            pathname?.startsWith("/shop") ? "text-[#E11D48]" : "text-neutral-500"
          }`}
        >
          <Grid2X2 className="h-5 w-5" />
          <span>Categories</span>
        </Link>
        <button
          type="button"
          onClick={openDrawer}
          className="relative flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold text-neutral-600"
        >
          <div className="relative">
            <ShoppingBag className="h-5 w-5" />
            {isHydrated && totalItems > 0 && (
              <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E11D48] px-1 text-[9px] font-bold text-white">
                {totalItems}
              </span>
            )}
          </div>
          <span>Cart</span>
        </button>
        <a
          href={BRAND.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold text-[#16A34A]"
        >
          <MessageCircle className="h-5 w-5" />
          <span>WhatsApp</span>
        </a>
        <Link
          href="/contact"
          className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold ${
            pathname === "/contact" ? "text-[#E11D48]" : "text-neutral-500"
          }`}
        >
          <Phone className="h-5 w-5" />
          <span>Help</span>
        </Link>
      </nav>
    </>
  );
}
