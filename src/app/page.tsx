import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  Gift,
  MessageCircle,
  Sparkles,
  Tag,
  Truck,
  Users,
  Zap,
} from "lucide-react";
import { BRAND } from "@/data/brand";
import { getAllProducts } from "@/lib/productsRepo";
import { ProductCard } from "@/components/product/ProductCard";
import { NewsletterForm } from "@/components/home/NewsletterForm";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { FlashDealsHeader } from "@/components/home/FlashDealsHeader";
import { MarketplaceFeed } from "@/components/home/MarketplaceFeed";

export const dynamic = "force-dynamic";

const PROMO_TILES = [
  {
    title: "Flash Deals",
    subtitle: "Up to 20% Off",
    href: "/shop",
    bg: "from-[#F97316] to-[#EA580C]",
    icon: Zap,
  },
  {
    title: "Women's Fashion",
    subtitle: "Kaftans & Sets",
    href: "/shop?category=Women's%20Fashion",
    bg: "from-[#E11D48] to-[#BE123C]",
    icon: Sparkles,
  },
  {
    title: "Gift Bundles",
    subtitle: "Ready to Dispatch",
    href: "/shop?category=Accessories%20and%20Gifts",
    bg: "from-[#7C3AED] to-[#6D28D9]",
    icon: Gift,
  },
  {
    title: "Under ₦30,000",
    subtitle: "Smart Buys",
    href: "/shop?sort=price-asc",
    bg: "from-[#059669] to-[#047857]",
    icon: Tag,
  },
  {
    title: "VIP WhatsApp",
    subtitle: "First-Access Drops",
    href: BRAND.whatsappCommunityUrl,
    external: true,
    bg: "from-[#0284C7] to-[#0369A1]",
    icon: Users,
  },
  {
    title: "Fast Dispatch",
    subtitle: "Nationwide Nigeria",
    href: "/contact",
    bg: "from-[#D97706] to-[#B45309]",
    icon: Truck,
  },
];

export default async function HomePage() {
  const allProducts = await getAllProducts();
  const flashDeals = allProducts.filter((p) => p.isFlashDeal).slice(0, 4);

  return (
    <div className="pb-16 md:pb-0">
      {/* FULL-WIDTH COLOURFUL JUMIA-STYLE HERO CAMPAIGN */}
      <section className="mx-auto max-w-7xl px-3 pt-4 sm:px-6 lg:px-8">
        <HeroCarousel />
      </section>

      {/* 6 COLOURFUL PROMO DEAL TILES (EXACT JUMIA VIBE) */}
      <section className="mx-auto max-w-7xl px-3 pt-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {PROMO_TILES.map((tile) => {
            const Icon = tile.icon;
            const cardClass = `group flex items-center justify-between rounded-2xl bg-gradient-to-br ${tile.bg} p-4 text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:shadow-md`;

            const content = (
              <>
                <div>
                  <p className="text-xs font-extrabold sm:text-sm">
                    {tile.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-white/90">
                    {tile.subtitle}
                  </p>
                </div>
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20">
                  <Icon className="h-4 w-4 text-white" />
                </div>
              </>
            );

            return tile.external ? (
              <a
                key={tile.title}
                href={tile.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cardClass}
              >
                {content}
              </a>
            ) : (
              <Link key={tile.title} href={tile.href} className={cardClass}>
                {content}
              </Link>
            );
          })}
        </div>
      </section>

      {/* VIBRANT CRIMSON FLASH SALES CONTAINER (EXACT JUMIA LOOK) */}
      <section className="mx-auto max-w-7xl px-3 pt-6 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl bg-[#BE123C] p-3 shadow-md sm:p-4">
          <FlashDealsHeader />
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
            {flashDeals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 2-COLUMN COLOURFUL BRAND PROMO BANNERS */}
      <section className="mx-auto max-w-7xl px-3 pt-6 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2">
          <Link
            href="/shop?category=Women's%20Fashion"
            className="group relative flex items-center justify-between overflow-hidden rounded-2xl bg-gradient-to-r from-[#F97316] to-[#EC4899] p-6 text-white shadow-sm"
          >
            <div className="z-10 max-w-xs space-y-2">
              <span className="rounded-full bg-white/20 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                Style Spotlight
              </span>
              <h3 className="text-xl font-black sm:text-2xl">
                Women&apos;s Luxury Fashion
              </h3>
              <p className="text-xs text-white/90">
                Silk boubou kaftans, two-piece sets &amp; evening wraps.
              </p>
              <span className="inline-flex items-center gap-1 pt-1 text-xs font-extrabold underline underline-offset-4">
                Shop Fashion <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
            <img
              src="/images/cat-fashion.png"
              alt="Women's Fashion"
              className="h-32 w-28 rounded-xl object-cover shadow-md transition-transform group-hover:scale-105 sm:h-36 sm:w-32"
            />
          </Link>

          <Link
            href="/shop?category=Kids'%20Essentials"
            className="group relative flex items-center justify-between overflow-hidden rounded-2xl bg-gradient-to-r from-[#059669] to-[#0284C7] p-6 text-white shadow-sm"
          >
            <div className="z-10 max-w-xs space-y-2">
              <span className="rounded-full bg-white/20 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                Family Favourites
              </span>
              <h3 className="text-xl font-black sm:text-2xl">
                Kids&apos; &amp; Home Essentials
              </h3>
              <p className="text-xs text-white/90">
                Breathable kids&apos; linen sets, plush towels &amp; décor.
              </p>
              <span className="inline-flex items-center gap-1 pt-1 text-xs font-extrabold underline underline-offset-4">
                Shop Now <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
            <img
              src="/images/cat-kids.png"
              alt="Kids Essentials"
              className="h-32 w-28 rounded-xl object-cover shadow-md transition-transform group-hover:scale-105 sm:h-36 sm:w-32"
            />
          </Link>
        </div>
      </section>

      {/* TEMU-STYLE "EXPLORE YOUR INTERESTS" 5-COLUMN TABBED FEED */}
      <MarketplaceFeed products={allProducts} />

      {/* SOCIAL & COMMUNITY ACTION STRIP */}
      <section className="mx-auto max-w-7xl px-3 pt-8 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-2xl bg-[#16A34A] p-5 text-white shadow-sm transition-transform hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-3">
              <MessageCircle className="h-7 w-7 shrink-0" />
              <div>
                <p className="text-sm font-extrabold">CHAT WITH US</p>
                <p className="text-xs text-white/90">{BRAND.whatsappNumber}</p>
              </div>
            </div>
            <ExternalLink className="h-4 w-4 shrink-0" />
          </a>

          <a
            href={BRAND.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-2xl bg-[#141414] p-5 text-white shadow-sm transition-transform hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-3">
              <Sparkles className="h-7 w-7 shrink-0 text-[#F97316]" />
              <div>
                <p className="text-sm font-extrabold">FOLLOW US ON TIKTOK</p>
                <p className="text-xs text-white/80">{BRAND.tiktokHandle}</p>
              </div>
            </div>
            <ExternalLink className="h-4 w-4 shrink-0" />
          </a>

          <a
            href={BRAND.whatsappCommunityUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#E11D48] p-5 text-white shadow-sm transition-transform hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-3">
              <Users className="h-7 w-7 shrink-0" />
              <div>
                <p className="text-sm font-extrabold">JOIN WHATSAPP COMMUNITY</p>
                <p className="text-xs text-white/90">VIP drops &amp; restocks</p>
              </div>
            </div>
            <ExternalLink className="h-4 w-4 shrink-0" />
          </a>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="mx-auto max-w-7xl px-3 py-8 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 text-center shadow-sm">
          <h2 className="text-xl font-black text-[#141414]">
            Get Flash Deals &amp; Restock Alerts
          </h2>
          <p className="mt-1 text-xs text-neutral-500">
            Subscribe for new arrivals across fashion, kids&apos; essentials,
            home décor, and gifts.
          </p>
          <div className="mt-4">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </div>
  );
}
