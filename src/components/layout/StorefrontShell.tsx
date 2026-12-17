"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { AnnouncementBar } from "./AnnouncementBar";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { FloatingWhatsApp } from "./FloatingWhatsApp";
import { CartDrawer } from "./CartDrawer";
import { useCart } from "@/context/CartContext";
import { CheckCircle2 } from "lucide-react";

export function StorefrontShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");
  const { lastAddedMessage } = useCart();

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingWhatsApp />
      <CartDrawer />

      {lastAddedMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 right-5 z-50 flex items-center gap-2.5 rounded-full border border-[#C6A064]/40 bg-[#352521] px-5 py-3 text-sm font-medium text-[#FFF8F2] shadow-xl"
        >
          <CheckCircle2 className="h-4 w-4 text-[#C6A064]" />
          <span>{lastAddedMessage}</span>
        </div>
      )}
    </div>
  );
}
