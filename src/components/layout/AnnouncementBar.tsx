import { PhoneCall, Sparkles } from "lucide-react";
import { BRAND } from "@/data/brand";

export function AnnouncementBar() {
  return (
    <div className="bg-gradient-to-r from-[#E11D48] via-[#F97316] to-[#F59E0B] text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-2 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-xs font-extrabold tracking-wide sm:text-sm">
          <Sparkles className="h-4 w-4 shrink-0 text-yellow-200" />
          <span className="truncate">
            ADUNNI&apos;S ESSENTIALS &amp; FASHION — BRAND DAY &amp; FLASH DEALS
          </span>
        </div>
        <a
          href={BRAND.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden shrink-0 items-center gap-1.5 rounded-lg bg-white px-3 py-1 text-xs font-extrabold text-[#141414] shadow-sm transition-transform hover:scale-105 sm:inline-flex"
        >
          <PhoneCall className="h-3.5 w-3.5 text-[#E11D48]" />
          <span>Order via WhatsApp: {BRAND.whatsappNumber}</span>
        </a>
      </div>
    </div>
  );
}
