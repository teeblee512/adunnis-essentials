import Link from "next/link";
import { ArrowRight, Heart, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { BRAND, CATEGORIES } from "@/data/brand";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Hero */}
      <div className="grid items-center gap-10 rounded-[2rem] border border-[#DDAEAD]/35 bg-white p-8 shadow-sm sm:p-12 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A064]">
            About Adunni&apos;s Essentials
          </p>
          <h1 className="font-display text-4xl font-semibold leading-tight text-[#352521] sm:text-5xl">
            Everything Beautiful. Everything Essential.
          </h1>
          <p className="text-sm leading-relaxed text-[#6B5550] sm:text-base">
            Adunni&apos;s Essentials is a Nigerian lifestyle retail destination
            thoughtfully curated to bring elegance, quality, and everyday
            convenience into one welcoming place. From statement women&apos;s
            fashion and soft kids&apos; essentials to refined home décor, home
            essentials, and bespoke gift sets, every item is selected with care.
          </p>
          <p className="text-sm leading-relaxed text-[#6B5550] sm:text-base">
            We believe shopping should feel personal, trustworthy, and
            effortless. That is why we pair a refined online browsing experience
            with direct, responsive WhatsApp ordering and nationwide dispatch
            delivery.
          </p>
          <div className="pt-2">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-[#352521] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFF8F2] transition-colors hover:bg-[#4A3530]"
            >
              <span>Explore Our Collections</span>
              <ArrowRight className="h-4 w-4 text-[#C6A064]" />
            </Link>
          </div>
        </div>

        <div className="flex justify-center lg:col-span-5">
          <div className="h-72 w-72 overflow-hidden rounded-full border-4 border-[#C6A064]/70 bg-[#F4D6D5] shadow-lg sm:h-80 sm:w-80">
            <img
              src={BRAND.logoPath}
              alt="Adunni's Essentials Official Brand Logo"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Brand Pillars */}
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            icon: Sparkles,
            title: "Curated Elegance",
            text: "Timeless pieces chosen for craftsmanship, aesthetic harmony, and everyday beauty.",
          },
          {
            icon: Heart,
            title: "One-Stop Convenience",
            text: "Shop for yourself, your children, your home, and special gifts in a single order.",
          },
          {
            icon: ShieldCheck,
            title: "Trusted Quality",
            text: "Every product is inspected before dispatch so what arrives matches what you love.",
          },
          {
            icon: Truck,
            title: "Transparent Dispatch",
            text: "Dispatch rider fees are confirmed clearly on WhatsApp based on your exact location.",
          },
        ].map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.title}
              className="rounded-2xl border border-[#DDAEAD]/30 bg-white p-6 shadow-sm"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4D6D5]/60 text-[#352521]">
                <Icon className="h-5 w-5 text-[#A98349]" />
              </div>
              <h2 className="mt-4 font-display text-xl font-semibold text-[#352521]">
                {pillar.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#6B5550]">
                {pillar.text}
              </p>
            </div>
          );
        })}
      </div>

      {/* What We Offer */}
      <div className="mt-16">
        <h2 className="font-display text-3xl font-semibold text-[#352521]">
          Six Essential Worlds, One Destination
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/shop?category=${encodeURIComponent(cat.name)}`}
              className="flex items-center justify-between rounded-2xl border border-[#DDAEAD]/30 bg-white p-5 transition-all hover:border-[#C6A064]"
            >
              <div>
                <p className="font-display text-lg font-semibold text-[#352521]">
                  {cat.name}
                </p>
                <p className="mt-0.5 text-xs text-[#6B5550]">{cat.tagline}</p>
              </div>
              <ArrowRight className="h-4 w-4 text-[#C6A064]" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
