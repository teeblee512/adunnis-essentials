import {
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Truck,
  Users,
} from "lucide-react";
import { BRAND } from "@/data/brand";
import { readStore } from "@/lib/db";

export const dynamic = "force-dynamic";

export default function ContactPage() {
  const locations = readStore().locations;
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A064]">
          Get in Touch
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-[#352521] sm:text-5xl">
          Contact Adunni&apos;s Essentials
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#6B5550] sm:text-base">
          Have a question about sizing, product availability, custom gift boxes,
          or dispatch delivery? Reach us directly on WhatsApp or connect with
          our community.
        </p>
      </div>

      {/* Three Distinct Social / Contact Actions */}
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {/* 1. Chat With Us */}
        <div className="flex flex-col justify-between rounded-[2rem] border border-[#C6A064]/50 bg-white p-7 shadow-sm">
          <div>
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#352521] text-[#25D366]">
              <MessageCircle className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-display text-2xl font-semibold text-[#352521]">
              Direct Customer Service
            </h2>
            <p className="mt-2 text-sm text-[#6B5550]">
              Chat directly with Adunni&apos;s Essentials for orders, product
              enquiries, and dispatch fee confirmation.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#352521]">
              <Phone className="h-4 w-4 text-[#C6A064]" />
              <span>{BRAND.whatsappNumber}</span>
            </p>
          </div>
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#352521] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFF8F2] transition-colors hover:bg-[#4A3530]"
          >
            <span>CHAT WITH US</span>
            <ExternalLink className="h-4 w-4 text-[#C6A064]" />
          </a>
        </div>

        {/* 2. Follow Us on TikTok */}
        <div className="flex flex-col justify-between rounded-[2rem] border border-[#DDAEAD]/40 bg-white p-7 shadow-sm">
          <div>
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F4D6D5] text-[#352521]">
              <Sparkles className="h-6 w-6 text-[#A98349]" />
            </div>
            <h2 className="mt-5 font-display text-2xl font-semibold text-[#352521]">
              Follow Us on TikTok
            </h2>
            <p className="mt-2 text-sm text-[#6B5550]">
              See styling reels, product close-ups, home décor inspiration, and
              behind-the-scenes packaging on our official TikTok.
            </p>
            <p className="mt-4 text-sm font-semibold text-[#A98349]">
              {BRAND.tiktokHandle}
            </p>
          </div>
          <a
            href={BRAND.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-full border border-[#352521] bg-[#FFF8F2] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#352521] transition-colors hover:bg-[#352521] hover:text-[#FFF8F2]"
          >
            <span>FOLLOW US ON TIKTOK</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        {/* 3. Join Our WhatsApp Community */}
        <div className="flex flex-col justify-between rounded-[2rem] border border-[#DDAEAD]/40 bg-[#F4D6D5]/35 p-7 shadow-sm">
          <div>
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#352521] text-[#C6A064]">
              <Users className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-display text-2xl font-semibold text-[#352521]">
              WhatsApp Community
            </h2>
            <p className="mt-2 text-sm text-[#6B5550]">
              Join our broadcast community for early access to new drops,
              restock alerts, and seasonal edits. (Separate from direct customer
              care.)
            </p>
          </div>
          <a
            href={BRAND.whatsappCommunityUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#352521] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFF8F2] transition-colors hover:bg-[#4A3530]"
          >
            <span>JOIN OUR WHATSAPP COMMUNITY</span>
            <ExternalLink className="h-4 w-4 text-[#C6A064]" />
          </a>
        </div>
      </div>

      {/* Store Headquarters & Branches */}
      <div className="mt-12 rounded-[2rem] border border-[#DDAEAD]/35 bg-white p-8 shadow-sm">
        <div className="flex items-center gap-2.5">
          <MapPin className="h-5 w-5 text-[#C6A064]" />
          <h2 className="font-display text-2xl font-semibold text-[#352521]">
            Our Headquarters &amp; Branches
          </h2>
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {locations.map((loc) => (
            <div
              key={loc.id}
              className="rounded-2xl border border-[#DDAEAD]/35 bg-[#FFF8F2] p-5"
            >
              <span
                className={`inline-block rounded-full px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                  loc.label.toLowerCase().includes("head")
                    ? "bg-[#352521] text-[#FFF8F2]"
                    : "bg-[#F4D6D5] text-[#352521]"
                }`}
              >
                {loc.label}
              </span>
              <h3 className="mt-2.5 font-display text-lg font-semibold text-[#352521]">
                {loc.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6B5550]">
                {loc.address}
              </p>
              <p className="mt-2 text-xs font-semibold text-[#A98349]">
                {loc.state}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-start gap-4 border-t border-[#DDAEAD]/25 pt-6">
          <Truck className="mt-1 h-5 w-5 shrink-0 text-[#C6A064]" />
          <div>
            <h3 className="font-display text-lg font-semibold text-[#352521]">
              Dispatch Delivery Policy
            </h3>
            <p className="mt-1 text-sm text-[#6B5550]">
              Orders are delivered via trusted dispatch riders nationwide.
              Delivery fees are confirmed directly by our team on WhatsApp based
              on your selected state, city, and address.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
