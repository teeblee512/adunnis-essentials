import Link from "next/link";
import { MessageCircle, Users, ExternalLink, MapPin, Phone } from "lucide-react";
import { BRAND, CATEGORIES } from "@/data/brand";

export function Footer() {
  return (
    <footer className="border-t border-[#DDAEAD]/40 bg-[#352521] text-[#FFF8F2]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-14 w-14 overflow-hidden rounded-full border border-[#C6A064] bg-[#F4D6D5]">
                <img
                  src={BRAND.logoPath}
                  alt="Adunni's Essentials Logo"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#FFF8F2]">
                  Adunni&apos;s
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#C6A064]">
                  Essentials
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#FFF8F2]/80">
              {BRAND.tagline} Curated women&apos;s fashion, kids&apos;
              essentials, home décor, and lifestyle pieces delivered across
              Nigeria.
            </p>
            <div className="space-y-1.5 text-xs text-[#F4D6D5]">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A064]" />
                <span>
                  <strong>HQ:</strong> 2, Al-Hassan Close, Teribiya, Alafia
                  Estate, Aseese Bus Stop, Mowe-Ibafo, Ogun State
                </span>
              </div>
              <p className="pl-6 text-[#FFF8F2]/75">
                <strong>Branches:</strong> Ago-Iwoye (OOU Axis) • Berger, Lagos
              </p>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#C6A064]">
              Shop Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FFF8F2]/80">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/shop?category=${encodeURIComponent(cat.name)}`}
                    className="transition-colors hover:text-[#F4D6D5]"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#C6A064]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FFF8F2]/80">
              <li>
                <Link href="/" className="transition-colors hover:text-[#F4D6D5]">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/shop"
                  className="transition-colors hover:text-[#F4D6D5]"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-[#F4D6D5]"
                >
                  About Adunni&apos;s Essentials
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-[#F4D6D5]"
                >
                  Contact &amp; Delivery Info
                </Link>
              </li>
              <li>
                <Link
                  href="/cart"
                  className="transition-colors hover:text-[#F4D6D5]"
                >
                  Shopping Bag
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-semibold text-[#C6A064]">
              Connect With Us
            </h3>
            <div className="flex items-center gap-2 text-sm text-[#FFF8F2]/85">
              <Phone className="h-4 w-4 text-[#C6A064]" />
              <span>{BRAND.whatsappNumber}</span>
            </div>
            <div className="flex flex-col gap-2.5">
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-xl border border-[#C6A064]/40 bg-white/5 px-4 py-2.5 text-sm font-medium text-[#FFF8F2] transition-colors hover:border-[#C6A064] hover:bg-white/10"
              >
                <span className="inline-flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 text-[#C6A064]" />
                  Chat With Us
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-[#F4D6D5]" />
              </a>

              <a
                href={BRAND.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-xl border border-[#C6A064]/40 bg-white/5 px-4 py-2.5 text-sm font-medium text-[#FFF8F2] transition-colors hover:border-[#C6A064] hover:bg-white/10"
              >
                <span>Follow Us on TikTok ({BRAND.tiktokHandle})</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#F4D6D5]" />
              </a>

              <a
                href={BRAND.whatsappCommunityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-xl border border-[#F4D6D5]/40 bg-[#F4D6D5]/10 px-4 py-2.5 text-sm font-medium text-[#F4D6D5] transition-colors hover:bg-[#F4D6D5]/20"
              >
                <span className="inline-flex items-center gap-2">
                  <Users className="h-4 w-4 text-[#C6A064]" />
                  Join Our WhatsApp Community
                </span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#FFF8F2]/15 pt-8 text-xs text-[#FFF8F2]/65 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <p>
            Orders are completed via official WhatsApp • Dispatch delivery fees
            confirmed per location.
          </p>
        </div>
      </div>
    </footer>
  );
}
