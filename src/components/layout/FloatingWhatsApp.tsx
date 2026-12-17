import { MessageCircle } from "lucide-react";
import { BRAND } from "@/data/brand";

export function FloatingWhatsApp() {
  return (
    <a
      href={BRAND.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Adunni's Essentials on WhatsApp"
      className="group fixed bottom-20 right-4 z-40 inline-flex items-center gap-2 rounded-full border border-[#C6A064]/60 bg-[#352521] px-3.5 py-2.5 text-xs font-semibold text-[#FFF8F2] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#4A3530] hover:shadow-xl md:bottom-5 md:right-5"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-white shadow-inner">
        <MessageCircle className="h-4 w-4 fill-current" />
      </span>
      <span className="hidden pr-1 sm:inline">Chat With Us</span>
    </a>
  );
}
