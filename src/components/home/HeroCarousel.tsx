"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

const SLIDES = [
  {
    id: "s1",
    eyebrow: "ADUNNI'S SEASONAL SALE • LIMITED TIME",
    headline: "EVERYTHING BEAUTIFUL.",
    subheadline: "EVERYTHING ESSENTIAL.",
    pill: "Up to 20% OFF",
    note: "Fashion, Kids, Home Décor & Gifts • Fast WhatsApp Checkout",
    cta: "Shop Now",
    href: "/shop",
    gradient: "from-[#E11D48] via-[#DC2626] to-[#059669]",
    image: "/images/hero-banner.png",
  },
  {
    id: "s2",
    eyebrow: "CURATED GIFTING & LUXURY HAMPERS",
    headline: "UNWRAP LUXURY",
    subheadline: "GIFT BOXES & SETS",
    pill: "Save up to ₦10,000",
    note: "Ready-to-gift hampers for birthdays, bridal showers & home",
    cta: "Shop Gift Boxes",
    href: "/shop?category=Accessories%20and%20Gifts",
    gradient: "from-[#7C3AED] via-[#DB2777] to-[#F97316]",
    image: "/images/promo-gift.png",
  },
  {
    id: "s3",
    eyebrow: "HOME & LIFESTYLE REFRESH",
    headline: "UPGRADE YOUR",
    subheadline: "HOME & DAILY STYLE",
    pill: "New Drops Live",
    note: "Ribbed ceramic vases, organic towels & kids' linen outfits",
    cta: "Explore Home",
    href: "/shop?category=Home%20D%C3%A9cor",
    gradient: "from-[#0F766E] via-[#059669] to-[#F59E0B]",
    image: "/images/cat-decor.png",
  },
];

export function HeroCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, []);

  const slide = SLIDES[index];

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-r ${slide.gradient} text-white shadow-md transition-all duration-500`}
    >
      <div className="grid items-center md:grid-cols-12">
        {/* Left Campaign Copy */}
        <div className="relative z-10 space-y-3 p-6 sm:p-9 md:col-span-7 lg:p-11">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-yellow-200">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{slide.eyebrow}</span>
          </div>

          <h1 className="text-3xl font-black leading-[1.05] tracking-tight text-white drop-shadow-sm sm:text-4xl lg:text-5xl">
            {slide.headline}
            <span className="block text-yellow-300">{slide.subheadline}</span>
          </h1>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <span className="rounded-full bg-white px-4 py-1.5 text-sm font-black text-[#141414] shadow-sm">
              {slide.pill}
            </span>
            <span className="text-xs font-medium text-white/90 sm:text-sm">
              {slide.note}
            </span>
          </div>

          <div className="pt-2">
            <Link
              href={slide.href}
              className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-md transition-transform hover:scale-105"
            >
              <span>{slide.cta}</span>
              <ArrowRight className="h-4 w-4 text-yellow-300" />
            </Link>
          </div>
        </div>

        {/* Right Showcase Visual */}
        <div className="relative h-56 sm:h-64 md:col-span-5 md:h-full">
          <img
            src={slide.image}
            alt={slide.headline}
            className="h-full w-full object-cover md:rounded-l-[2.5rem]"
          />
        </div>
      </div>

      {/* Bottom Slide Dots & Arrows */}
      <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/40 px-3 py-1.5 backdrop-blur-sm">
        {SLIDES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            aria-label={`Slide ${idx + 1}`}
            onClick={() => setIndex(idx)}
            className={`h-2 rounded-full transition-all ${
              idx === index ? "w-5 bg-yellow-300" : "w-2 bg-white/60"
            }`}
          />
        ))}
      </div>

      <button
        type="button"
        aria-label="Previous slide"
        onClick={() =>
          setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)
        }
        className="absolute left-3 top-1/2 z-20 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white hover:bg-black/55 sm:flex"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => setIndex((prev) => (prev + 1) % SLIDES.length)}
        className="absolute right-3 top-1/2 z-20 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white hover:bg-black/55 sm:flex"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}
