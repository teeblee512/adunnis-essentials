"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Info,
  Landmark,
  MessageCircle,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { BRAND, NIGERIAN_STATES } from "@/data/brand";
import { formatNaira } from "@/lib/format";
import { buildWhatsAppOrderUrl } from "@/lib/whatsapp";
import { CheckoutFormData } from "@/types";

const INITIAL_FORM: CheckoutFormData = {
  fullName: "",
  phone: "",
  email: "",
  state: "Lagos",
  city: "",
  address: "",
  landmark: "",
  instructions: "",
};

export default function CheckoutPage() {
  const { items, isHydrated, subtotal, totalItems } = useCart();
  const [form, setForm] = useState<CheckoutFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormData, string>>>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [generatedOrderCode, setGeneratedOrderCode] = useState<string | null>(null);
  const [copiedAcct, setCopiedAcct] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function updateField<K extends keyof CheckoutFormData>(
    key: K,
    value: CheckoutFormData[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  function validate(): boolean {
    const nextErrors: Partial<Record<keyof CheckoutFormData, string>> = {};
    if (!form.fullName.trim()) nextErrors.fullName = "Please enter your full name.";
    if (!form.phone.trim() || form.phone.trim().length < 7) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    if (!form.state.trim()) nextErrors.state = "Please select your state.";
    if (!form.city.trim()) nextErrors.city = "Please enter your city or area.";
    if (!form.address.trim()) {
      nextErrors.address = "Please enter your delivery address.";
    }
    if (!form.landmark.trim()) {
      nextErrors.landmark = "Please provide the nearest landmark for dispatch.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (items.length === 0) return;
    if (!validate()) return;

    setSubmitting(true);
    let orderCode = `ADN-${Math.floor(100000 + Math.random() * 900000)}`;

    // Save order + customer to Supabase CRM & notify Admin via email
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: form,
          items,
          subtotal,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.orderCode) orderCode = data.orderCode;
      }
    } catch {
      // Proceed to WhatsApp even if background save fails
    } finally {
      setSubmitting(false);
    }

    setGeneratedOrderCode(orderCode);
    const whatsappUrl = buildWhatsAppOrderUrl(items, subtotal, form, orderCode);
    setPreparedUrl(whatsappUrl);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[#6B5550]">
        Loading checkout...
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F4D6D5]/50">
          <ShoppingBag className="h-7 w-7 text-[#A98349]" />
        </div>
        <h1 className="mt-5 font-display text-3xl font-semibold text-[#352521]">
          Your bag is empty
        </h1>
        <p className="mt-2 text-sm text-[#6B5550]">
          Add items to your bag before proceeding to WhatsApp checkout.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#352521] px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#FFF8F2]"
        >
          Browse Catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="border-b border-[#DDAEAD]/35 pb-6">
        <Link
          href="/cart"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B5550] hover:text-[#352521]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Shopping Bag</span>
        </Link>
        <h1 className="mt-3 font-display text-4xl font-semibold text-[#352521]">
          WhatsApp Checkout
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#6B5550]">
          Enter your delivery details below. Clicking{" "}
          <strong className="text-[#352521]">
            Complete Order via WhatsApp
          </strong>{" "}
          will prepare your formatted order message and open our official
          WhatsApp chat so you can send it directly.
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        {/* Delivery Form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-6 lg:col-span-7">
          <div className="rounded-[2rem] border border-[#DDAEAD]/35 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-[#352521]">
              Customer &amp; Delivery Information
            </h2>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="fullName"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#352521]"
                >
                  Full Name *
                </label>
                <input
                  id="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  placeholder="e.g., Adunni Adeyemi"
                  className="mt-1.5 w-full rounded-xl border border-[#DDAEAD]/60 bg-[#FFF8F2]/50 px-4 py-3 text-sm text-[#352521] focus:border-[#C6A064] focus:bg-white focus:outline-none"
                />
                {errors.fullName && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#352521]"
                >
                  Phone Number *
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="e.g., 0803 123 4567"
                  className="mt-1.5 w-full rounded-xl border border-[#DDAEAD]/60 bg-[#FFF8F2]/50 px-4 py-3 text-sm text-[#352521] focus:border-[#C6A064] focus:bg-white focus:outline-none"
                />
                {errors.phone && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#352521]"
                >
                  Email <span className="font-normal text-[#6B5550]">(Optional)</span>
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-xl border border-[#DDAEAD]/60 bg-[#FFF8F2]/50 px-4 py-3 text-sm text-[#352521] focus:border-[#C6A064] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="state"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#352521]"
                >
                  State *
                </label>
                <select
                  id="state"
                  value={form.state}
                  onChange={(e) => updateField("state", e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#DDAEAD]/60 bg-[#FFF8F2]/50 px-4 py-3 text-sm text-[#352521] focus:border-[#C6A064] focus:bg-white focus:outline-none"
                >
                  {NIGERIAN_STATES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
                {errors.state && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.state}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="city"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#352521]"
                >
                  City / Area *
                </label>
                <input
                  id="city"
                  type="text"
                  value={form.city}
                  onChange={(e) => updateField("city", e.target.value)}
                  placeholder="e.g., Lekki Phase 1, Wuse II"
                  className="mt-1.5 w-full rounded-xl border border-[#DDAEAD]/60 bg-[#FFF8F2]/50 px-4 py-3 text-sm text-[#352521] focus:border-[#C6A064] focus:bg-white focus:outline-none"
                />
                {errors.city && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.city}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="address"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#352521]"
                >
                  Delivery Address *
                </label>
                <input
                  id="address"
                  type="text"
                  value={form.address}
                  onChange={(e) => updateField("address", e.target.value)}
                  placeholder="House number, street name, estate or compound"
                  className="mt-1.5 w-full rounded-xl border border-[#DDAEAD]/60 bg-[#FFF8F2]/50 px-4 py-3 text-sm text-[#352521] focus:border-[#C6A064] focus:bg-white focus:outline-none"
                />
                {errors.address && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.address}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="landmark"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#352521]"
                >
                  Nearest Landmark *
                </label>
                <input
                  id="landmark"
                  type="text"
                  value={form.landmark}
                  onChange={(e) => updateField("landmark", e.target.value)}
                  placeholder="e.g., Opposite Admiralty Way roundabout"
                  className="mt-1.5 w-full rounded-xl border border-[#DDAEAD]/60 bg-[#FFF8F2]/50 px-4 py-3 text-sm text-[#352521] focus:border-[#C6A064] focus:bg-white focus:outline-none"
                />
                {errors.landmark && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.landmark}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="instructions"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#352521]"
                >
                  Delivery Instructions{" "}
                  <span className="font-normal text-[#6B5550]">(Optional)</span>
                </label>
                <textarea
                  id="instructions"
                  rows={3}
                  value={form.instructions}
                  onChange={(e) => updateField("instructions", e.target.value)}
                  placeholder="Preferred delivery window, gate code, or gift note..."
                  className="mt-1.5 w-full rounded-xl border border-[#DDAEAD]/60 bg-[#FFF8F2]/50 px-4 py-3 text-sm text-[#352521] focus:border-[#C6A064] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* Official OPay Bank Transfer Payment Box */}
            <div className="mt-6 rounded-2xl border-2 border-[#16A34A]/40 bg-emerald-50/70 p-5">
              <div className="flex items-center gap-2 text-emerald-900">
                <Landmark className="h-5 w-5 text-[#16A34A]" />
                <h3 className="text-sm font-extrabold uppercase tracking-wide">
                  Direct Bank Transfer Payment (OPay)
                </h3>
              </div>
              <p className="mt-1 text-xs text-emerald-800">
                Transfer your subtotal ({formatNaira(subtotal)}) to the official
                account below, then tap the button to generate your{" "}
                <strong>Order Code</strong> and send your receipt on WhatsApp:
              </p>

              <div className="mt-3 grid gap-2 rounded-xl bg-white p-3.5 text-xs shadow-sm sm:grid-cols-3">
                <div>
                  <p className="text-[10px] font-bold uppercase text-neutral-500">
                    Bank Name
                  </p>
                  <p className="mt-0.5 font-extrabold text-[#141414]">
                    {BRAND.bankDetails.bankName}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase text-neutral-500">
                    Account Name
                  </p>
                  <p className="mt-0.5 font-extrabold text-[#141414]">
                    {BRAND.bankDetails.accountName}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[10px] font-bold uppercase text-neutral-500">
                      Account Number
                    </p>
                    <p className="mt-0.5 font-mono text-sm font-black text-[#16A34A]">
                      {BRAND.bankDetails.accountNumber}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(
                        BRAND.bankDetails.accountNumber
                      );
                      setCopiedAcct(true);
                      window.setTimeout(() => setCopiedAcct(false), 2000);
                    }}
                    className="inline-flex items-center gap-1 rounded-full bg-[#141414] px-3 py-1.5 text-[10px] font-bold text-white"
                  >
                    {copiedAcct ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Dispatch Delivery Notice */}
            <div className="mt-4 flex items-start gap-3 rounded-2xl border border-[#C6A064]/40 bg-[#FFF8F2] p-4 text-xs text-[#6B5550]">
              <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A064]" />
              <div>
                <p className="font-semibold text-[#352521]">
                  Dispatch Rider Delivery
                </p>
                <p className="mt-0.5">
                  Delivery fees are not included in the subtotal. Once you send
                  your Order Code on WhatsApp, Adunni&apos;s Essentials will
                  confirm your dispatch delivery fee based on your location.
                </p>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-7 flex w-full items-center justify-center gap-2.5 rounded-full bg-[#16A34A] px-8 py-4 text-xs font-extrabold uppercase tracking-[0.16em] text-white shadow-md transition-colors hover:bg-[#15803D] disabled:opacity-60"
            >
              <MessageCircle className="h-4 w-4" />
              <span>
                {submitting
                  ? "GENERATING ORDER CODE..."
                  : "I HAVE PAID — COMPLETE ORDER VIA WHATSAPP"}
              </span>
            </button>

            <p className="mt-3 text-center text-xs text-[#6B5550]">
              Generates your unique Order Code and opens WhatsApp so you can
              send your order &amp; payment receipt directly.
            </p>

            {preparedUrl && (
              <div className="mt-5 rounded-2xl border border-emerald-300 bg-emerald-50 p-4 text-xs text-[#141414]">
                <div className="flex items-start gap-2.5">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                  <div className="space-y-2">
                    <p className="font-extrabold text-emerald-900">
                      Order Code Generated:{" "}
                      <span className="rounded bg-[#141414] px-2 py-0.5 font-mono text-white">
                        {generatedOrderCode}
                      </span>
                    </p>
                    <p className="text-neutral-700">
                      Please tap <strong>Send</strong> in WhatsApp (and attach
                      your OPay transfer screenshot) so Adunni&apos;s Essentials
                      can verify your Order Code right away:
                    </p>
                    <a
                      href={preparedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] px-4 py-2 text-xs font-bold text-white"
                    >
                      <span>Open WhatsApp Chat</span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#C6A064]" />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </form>

        {/* Order Summary Sidebar */}
        <aside className="lg:col-span-5">
          <div className="sticky top-28 rounded-[2rem] border border-[#DDAEAD]/40 bg-white p-6 shadow-sm sm:p-7">
            <h2 className="font-display text-2xl font-semibold text-[#352521]">
              Order Summary ({totalItems})
            </h2>

            <ul className="mt-5 divide-y divide-[#DDAEAD]/25">
              {items.map((item) => (
                <li key={item.cartItemId} className="flex gap-3.5 py-3.5">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-14 shrink-0 rounded-xl object-cover"
                  />
                  <div className="flex-1 text-xs">
                    <p className="font-semibold text-[#352521]">{item.name}</p>
                    {(item.selectedSize || item.selectedColor) && (
                      <p className="mt-0.5 text-[#6B5550]">
                        {[item.selectedSize, item.selectedColor]
                          .filter(Boolean)
                          .join(" • ")}
                      </p>
                    )}
                    <p className="mt-1 text-[#6B5550]">
                      Qty: {item.quantity} × {formatNaira(item.price)}
                    </p>
                  </div>
                  <p className="text-sm font-bold text-[#352521]">
                    {formatNaira(item.price * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2.5 border-t border-[#DDAEAD]/30 pt-4 text-sm">
              <div className="flex justify-between text-[#6B5550]">
                <span>Subtotal</span>
                <span className="font-semibold text-[#352521]">
                  {formatNaira(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#6B5550]">
                <span>Delivery Fee</span>
                <span className="font-medium text-[#A98349]">
                  Awaiting confirmation
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
