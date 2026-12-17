"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, Phone } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() && !phone.trim()) return;
    setLoading(true);
    try {
      await fetch("/api/subscribers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, phone }),
      });
      setSubmitted(true);
      setEmail("");
      setPhone("");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="mx-auto flex max-w-md items-center justify-center gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-900 shadow-sm">
        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
        <span>
          You&apos;re subscribed! You&apos;ll receive daily flash deals and new
          drop alerts from Adunni&apos;s Essentials &amp; Fashion.
        </span>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex max-w-2xl flex-col gap-2.5 sm:flex-row"
    >
      <div className="relative flex-1">
        <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email for daily deals"
          aria-label="Email address"
          className="w-full rounded-full border border-neutral-300 bg-neutral-50 py-3 pl-10 pr-4 text-xs text-[#141414] focus:border-[#E11D48] focus:bg-white focus:outline-none sm:text-sm"
        />
      </div>
      <div className="relative flex-1">
        <Phone className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="WhatsApp number (optional)"
          aria-label="WhatsApp number"
          className="w-full rounded-full border border-neutral-300 bg-neutral-50 py-3 pl-10 pr-4 text-xs text-[#141414] focus:border-[#E11D48] focus:bg-white focus:outline-none sm:text-sm"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="rounded-full bg-gradient-to-r from-[#F97316] to-[#E11D48] px-7 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm transition-opacity hover:opacity-95 disabled:opacity-60"
      >
        {loading ? "Saving..." : "Get Alerts"}
      </button>
    </form>
  );
}
