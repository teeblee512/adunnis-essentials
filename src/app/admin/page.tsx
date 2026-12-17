"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bell,
  CheckCircle2,
  Copy,
  ImagePlus,
  LayoutDashboard,
  Lock,
  LogOut,
  MapPin,
  Megaphone,
  Package,
  Pencil,
  Percent,
  Plus,
  Save,
  ShoppingBag,
  Trash2,
  Upload,
  Users,
  X,
} from "lucide-react";
import { BRAND, CATEGORY_NAMES } from "@/data/brand";
import { formatNaira } from "@/lib/format";
import { Product, ProductCategory } from "@/types";
import type {
  OrderStatus,
  PromoCampaign,
  StoredCustomer,
  StoredOrder,
  StoredSubscriber,
  StoreLocation,
} from "@/lib/db";

type AdminTab =
  | "overview"
  | "upload"
  | "orders"
  | "customers"
  | "promos"
  | "alerts"
  | "locations";

interface ProductDraft {
  tempId: string;
  imageUrl: string;
  name: string;
  category: ProductCategory;
  price: string;
  compareAtPrice: string;
  stockCount: string;
  sizes: string;
}

const ORDER_STATUSES: OrderStatus[] = [
  "New",
  "Dispatch Quoted",
  "Confirmed",
  "Dispatched",
  "Delivered",
];

function cleanNameFromFile(filename: string): string {
  return filename
    .replace(/\.[^/.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

export default function AdminDashboardPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  // Forgot / Reset password state
  const [authView, setAuthView] = useState<"login" | "forgot" | "reset">(
    "login"
  );
  const [resetEmail, setResetEmail] = useState("");
  const [resetCode, setResetCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [resetNotice, setResetNotice] = useState<string | null>(null);
  const [devResetCode, setDevResetCode] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<AdminTab>("upload");
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<StoredOrder[]>([]);
  const [customers, setCustomers] = useState<StoredCustomer[]>([]);
  const [subscribers, setSubscribers] = useState<StoredSubscriber[]>([]);
  const [campaigns, setCampaigns] = useState<PromoCampaign[]>([]);
  const [locations, setLocations] = useState<StoreLocation[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  // Inline product price/stock edit state
  const [editingProdId, setEditingProdId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState<string>("");
  const [editStock, setEditStock] = useState<string>("");

  // Add new branch form state
  const [newLocLabel, setNewLocLabel] = useState("Branch");
  const [newLocTitle, setNewLocTitle] = useState("");
  const [newLocAddress, setNewLocAddress] = useState("");
  const [newLocState, setNewLocState] = useState("Lagos State");

  // Photo-First Batch Uploader State
  const [drafts, setDrafts] = useState<ProductDraft[]>([]);
  const [selectedDraftIds, setSelectedDraftIds] = useState<string[]>([]);
  const [defaultCategory, setDefaultCategory] =
    useState<ProductCategory>("Women's Fashion");
  const [uploadingPhotos, setUploadingPhotos] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [notifyOnPublish, setNotifyOnPublish] = useState(true);

  // Bulk discount state
  const [promoCategory, setPromoCategory] = useState<string>("All");
  const [discountPct, setDiscountPct] = useState<number>(15);

  // Daily alert campaign state
  const [alertTitle, setAlertTitle] = useState(
    "🔥 Today's Flash Deals at Adunni's Essentials & Fashion!"
  );
  const [alertMessage, setAlertMessage] = useState(
    "New silk kaftans, kids' sets & luxury gift boxes just dropped — up to 20% OFF today! Shop now and order via WhatsApp."
  );
  const [alertChannel, setAlertChannel] = useState<"both" | "email" | "whatsapp">(
    "both"
  );

  function showToast(msg: string) {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3500);
  }

  async function refreshAll() {
    const [prodRes, ordRes, subRes, cmpRes, locRes] = await Promise.all([
      fetch("/api/products"),
      fetch("/api/orders"),
      fetch("/api/subscribers"),
      fetch("/api/campaigns"),
      fetch("/api/locations"),
    ]);
    if (prodRes.ok) {
      const d = await prodRes.json();
      setProducts(d.products || []);
    }
    if (ordRes.ok) {
      const d = await ordRes.json();
      setOrders(d.orders || []);
      setCustomers(d.customers || []);
    }
    if (subRes.ok) {
      const d = await subRes.json();
      setSubscribers(d.subscribers || []);
    }
    if (cmpRes.ok) {
      const d = await cmpRes.json();
      setCampaigns(d.campaigns || []);
    }
    if (locRes.ok) {
      const d = await locRes.json();
      setLocations(d.locations || []);
    }
  }

  useEffect(() => {
    fetch("/api/admin/me")
      .then((res) => (res.ok ? res.json() : { authenticated: false }))
      .then((data) => {
        setIsAuthenticated(Boolean(data.authenticated));
        if (data.authenticated) {
          refreshAll();
        }
      })
      .finally(() => setAuthChecked(true));
  }, []);

  async function handleAdminLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError(null);
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      if (res.ok) {
        setIsAuthenticated(true);
        setLoginPassword("");
        refreshAll();
      } else {
        const d = await res.json().catch(() => ({}));
        setLoginError(d.error || "Invalid email or password");
      }
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleAdminLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setIsAuthenticated(false);
  }

  async function handleRequestResetCode(e: React.FormEvent) {
    e.preventDefault();
    setLoginError(null);
    setResetNotice(null);
    setDevResetCode(null);
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: resetEmail }),
      });
      const data = await res.json();
      if (res.ok) {
        setResetNotice(data.message);
        if (data.devCode) setDevResetCode(data.devCode);
        setAuthView("reset");
      } else {
        setLoginError(data.error || "Could not send reset code.");
      }
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleConfirmPasswordReset(e: React.FormEvent) {
    e.preventDefault();
    setLoginError(null);
    if (newPassword !== confirmNewPassword) {
      setLoginError("Passwords do not match.");
      return;
    }
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: resetCode, newPassword }),
      });
      const data = await res.json();
      if (res.ok) {
        setResetNotice(data.message);
        setDevResetCode(null);
        setResetCode("");
        setNewPassword("");
        setConfirmNewPassword("");
        setAuthView("login");
      } else {
        setLoginError(data.error || "Failed to reset password.");
      }
    } finally {
      setLoggingIn(false);
    }
  }

  // Step 1: Select 1 or 30 photos straight from phone/computer
  async function handlePhotoSelection(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploadingPhotos(true);
    try {
      const formData = new FormData();
      Array.from(files).forEach((f) => formData.append("files", f));

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        const newDrafts: ProductDraft[] = data.files.map(
          (f: { url: string; originalName: string }, idx: number) => ({
            tempId: `${Date.now()}-${idx}`,
            imageUrl: f.url,
            name: cleanNameFromFile(f.originalName) || "New Product",
            category: defaultCategory,
            price: "",
            compareAtPrice: "",
            stockCount: "10",
            sizes: defaultCategory === "Women's Fashion" ? "S, M, L, XL" : "",
          })
        );
        setDrafts((prev) => [...newDrafts, ...prev]);
        showToast(
          `${newDrafts.length} photo(s) uploaded! Add prices & tap Publish All.`
        );
      } else {
        showToast("Could not upload photos. Please try again.");
      }
    } finally {
      setUploadingPhotos(false);
      e.target.value = "";
    }
  }

  function updateDraft(
    tempId: string,
    field: keyof ProductDraft,
    value: string
  ) {
    setDrafts((prev) =>
      prev.map((d) => (d.tempId === tempId ? { ...d, [field]: value } : d))
    );
  }

  function removeDraft(tempId: string) {
    setDrafts((prev) => prev.filter((d) => d.tempId !== tempId));
    setSelectedDraftIds((prev) => prev.filter((id) => id !== tempId));
  }

  function toggleSelectDraft(tempId: string) {
    setSelectedDraftIds((prev) =>
      prev.includes(tempId)
        ? prev.filter((id) => id !== tempId)
        : [...prev, tempId]
    );
  }

  function removeSelectedDrafts() {
    if (selectedDraftIds.length === 0) return;
    setDrafts((prev) =>
      prev.filter((d) => !selectedDraftIds.includes(d.tempId))
    );
    showToast(`Removed ${selectedDraftIds.length} selected draft(s).`);
    setSelectedDraftIds([]);
  }

  function clearAllDrafts() {
    setDrafts([]);
    setSelectedDraftIds([]);
    showToast("Cleared all pending drafts.");
  }

  function applyCategoryToAllDrafts(cat: ProductCategory) {
    setDefaultCategory(cat);
    setDrafts((prev) => prev.map((d) => ({ ...d, category: cat })));
  }

  // Step 2: Publish all photo drafts to live store in 1 click
  async function handlePublishAllDrafts() {
    const valid = drafts.filter((d) => d.name.trim() && Number(d.price) > 0);
    if (valid.length === 0) {
      showToast("Please enter a valid price (₦) for at least one product.");
      return;
    }

    setPublishing(true);
    try {
      const payload = valid.map((d) => ({
        name: d.name.trim(),
        category: d.category,
        price: Number(d.price),
        compareAtPrice: d.compareAtPrice
          ? Number(d.compareAtPrice)
          : undefined,
        stockCount: Number(d.stockCount) || 10,
        sizes: d.sizes.trim()
          ? d.sizes.split(",").map((s) => s.trim()).filter(Boolean)
          : undefined,
        images: [d.imageUrl],
      }));

      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          products: payload,
          notifySubscribers: notifyOnPublish,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const alertMsg = notifyOnPublish ? " + alerts triggered!" : "!";
        showToast(
          `🎉 Published ${data.importedCount} new product(s)${alertMsg}`
        );
        setDrafts([]);
        refreshAll();
      }
    } finally {
      setPublishing(false);
    }
  }

  async function handleDeleteProduct(id: string) {
    const res = await fetch("/api/products", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      showToast("Product removed from catalogue.");
      refreshAll();
    }
  }

  function startEditProduct(p: Product) {
    setEditingProdId(p.id);
    setEditPrice(String(p.price));
    setEditStock(String(p.stockCount));
  }

  async function saveEditProduct(id: string) {
    const res = await fetch("/api/products", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id,
        price: Number(editPrice),
        stockCount: Number(editStock),
      }),
    });
    if (res.ok) {
      setEditingProdId(null);
      showToast("Price & stock updated live on storefront!");
      refreshAll();
    } else {
      showToast("Please enter a valid price.");
    }
  }

  async function handleAddLocation(e: React.FormEvent) {
    e.preventDefault();
    if (!newLocTitle.trim() || !newLocAddress.trim()) return;
    const res = await fetch("/api/locations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        label: newLocLabel,
        title: newLocTitle,
        address: newLocAddress,
        state: newLocState,
      }),
    });
    if (res.ok) {
      setNewLocTitle("");
      setNewLocAddress("");
      showToast("New branch added and live on Contact page!");
      refreshAll();
    }
  }

  async function handleDeleteLocation(id: string) {
    const res = await fetch("/api/locations", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      showToast("Location removed.");
      refreshAll();
    }
  }

  async function handleBulkDiscount(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/products", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        category: promoCategory,
        discountPercent: discountPct,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      showToast(
        `Applied ${discountPct}% Flash Sale to ${data.updatedCount} products!`
      );
      refreshAll();
    }
  }

  async function handleOrderStatusChange(orderId: string, status: OrderStatus) {
    const res = await fetch("/api/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId, status }),
    });
    if (res.ok) {
      showToast(`Order ${orderId} updated to ${status}`);
      refreshAll();
    }
  }

  async function handleSendAlertCampaign(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/campaigns", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: alertTitle,
        message: alertMessage,
        channel: alertChannel,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      const d = data.delivery;
      if (d?.emailsSent > 0) {
        showToast(`Sent ${d.emailsSent} email(s) & ${d.smsSent} SMS live!`);
      } else if (d?.lastError) {
        showToast(`Email error: ${d.lastError}`);
      } else if (d?.emailTargets === 0) {
        showToast("No subscriber emails found yet. Subscribe on homepage first!");
      } else {
        showToast("Daily alert campaign logged!");
      }
      refreshAll();
    }
  }

  function copyForWhatsAppCommunity() {
    navigator.clipboard.writeText(`${alertTitle}\n\n${alertMessage}`);
    showToast("Copied! Paste directly into your WhatsApp Community.");
  }

  const totalRevenue = orders.reduce((s, o) => s + o.subtotal, 0);

  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F5F7] text-xs font-semibold text-neutral-500">
        Checking admin session...
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F5F7] px-4 py-10">
        <div className="w-full max-w-md rounded-3xl border border-neutral-200 bg-white p-7 shadow-lg sm:p-9">
          <div className="flex flex-col items-center text-center">
            <img
              src={BRAND.logoPath}
              alt="Adunni's Essentials & Fashion"
              className="h-16 w-16 rounded-full border-2 border-[#C6A064] object-cover shadow-sm"
            />
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-[11px] font-bold text-[#E11D48]">
              <Lock className="h-3.5 w-3.5" />
              <span>Protected Seller Portal</span>
            </div>
            <h1 className="mt-3 text-2xl font-black text-[#141414]">
              {authView === "login"
                ? "Admin Sign In"
                : authView === "forgot"
                  ? "Reset Password"
                  : "Enter Reset Code"}
            </h1>
            <p className="mt-1 text-xs text-neutral-500">
              {authView === "login"
                ? "Sign in to upload products, manage orders, and send daily deal alerts."
                : authView === "forgot"
                  ? "Enter your admin email to receive a 6-digit password reset code."
                  : "Enter the 6-digit code and choose a new password."}
            </p>
          </div>

          {resetNotice && (
            <div className="mt-4 rounded-xl bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-800">
              {resetNotice}
              {devResetCode && (
                <p className="mt-1 font-mono text-sm font-black text-[#141414]">
                  Local Reset Code: {devResetCode}
                </p>
              )}
            </div>
          )}

          {authView === "login" && (
            <form onSubmit={handleAdminLogin} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#141414]">
                  Admin Email
                </label>
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="Enter admin email"
                  className="mt-1 w-full rounded-xl border border-neutral-300 bg-neutral-50 px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#E11D48] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold text-[#141414]">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setLoginError(null);
                      setResetNotice(null);
                      setResetEmail(loginEmail);
                      setAuthView("forgot");
                    }}
                    className="text-xs font-bold text-[#E11D48] hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter password"
                  className="mt-1 w-full rounded-xl border border-neutral-300 bg-neutral-50 px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#E11D48] focus:bg-white focus:outline-none"
                />
              </div>

              {loginError && (
                <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                  {loginError}
                </p>
              )}

              <button
                type="submit"
                disabled={loggingIn}
                className="w-full rounded-full bg-gradient-to-r from-[#F97316] to-[#E11D48] py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm transition-opacity hover:opacity-95 disabled:opacity-50"
              >
                {loggingIn ? "Signing In..." : "Sign In to Seller Hub"}
              </button>
            </form>
          )}

          {authView === "forgot" && (
            <form onSubmit={handleRequestResetCode} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#141414]">
                  Registered Admin Email
                </label>
                <input
                  type="email"
                  required
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="Enter admin email"
                  className="mt-1 w-full rounded-xl border border-neutral-300 bg-neutral-50 px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#E11D48] focus:bg-white focus:outline-none"
                />
              </div>

              {loginError && (
                <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                  {loginError}
                </p>
              )}

              <button
                type="submit"
                disabled={loggingIn}
                className="w-full rounded-full bg-[#141414] py-3 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-neutral-800 disabled:opacity-50"
              >
                {loggingIn ? "Sending Code..." : "Send 6-Digit Reset Code"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setLoginError(null);
                  setAuthView("login");
                }}
                className="w-full text-center text-xs font-semibold text-neutral-500 hover:text-[#141414]"
              >
                Back to Sign In
              </button>
            </form>
          )}

          {authView === "reset" && (
            <form
              onSubmit={handleConfirmPasswordReset}
              className="mt-6 space-y-4"
            >
              <div>
                <label className="block text-xs font-bold text-[#141414]">
                  6-Digit Reset Code
                </label>
                <input
                  type="text"
                  required
                  value={resetCode}
                  onChange={(e) => setResetCode(e.target.value)}
                  placeholder="e.g. 123456"
                  className="mt-1 w-full rounded-xl border border-neutral-300 bg-neutral-50 px-3.5 py-2.5 text-sm font-mono tracking-widest text-[#141414] focus:border-[#E11D48] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#141414]">
                  New Password
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="mt-1 w-full rounded-xl border border-neutral-300 bg-neutral-50 px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#E11D48] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#141414]">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  placeholder="Re-enter new password"
                  className="mt-1 w-full rounded-xl border border-neutral-300 bg-neutral-50 px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#E11D48] focus:bg-white focus:outline-none"
                />
              </div>

              {loginError && (
                <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                  {loginError}
                </p>
              )}

              <button
                type="submit"
                disabled={loggingIn}
                className="w-full rounded-full bg-[#16A34A] py-3 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#15803D] disabled:opacity-50"
              >
                {loggingIn ? "Updating..." : "Update Password"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setLoginError(null);
                  setAuthView("login");
                }}
                className="w-full text-center text-xs font-semibold text-neutral-500 hover:text-[#141414]"
              >
                Back to Sign In
              </button>
            </form>
          )}

          <div className="mt-6 text-center">
            <Link
              href="/"
              className="text-xs font-semibold text-neutral-500 hover:text-[#141414]"
            >
              ← Return to Storefront
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#141414]">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#141414] px-5 py-3 text-xs font-bold text-white shadow-xl">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}

      <div className="mx-auto flex max-w-7xl flex-col lg:flex-row">
        {/* Sidebar */}
        <aside className="border-b border-neutral-200 bg-white p-5 lg:min-h-screen lg:w-64 lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between lg:block">
            <div className="flex items-center gap-2.5">
              <img
                src={BRAND.logoPath}
                alt="Adunni's Essentials"
                className="h-10 w-10 rounded-full border-2 border-[#C6A064] object-cover"
              />
              <div>
                <p className="text-sm font-black text-[#141414]">
                  ADUNNI&apos;S ADMIN
                </p>
                <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">
                  Seller Hub
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 lg:mt-4 lg:flex-col">
              <Link
                href="/"
                className="inline-flex items-center gap-1 rounded-full border border-neutral-300 px-3 py-1.5 text-xs font-semibold text-[#141414] hover:border-[#141414] lg:w-full lg:justify-center"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Storefront</span>
              </Link>
              <button
                type="button"
                onClick={handleAdminLogout}
                className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 lg:w-full lg:justify-center"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          <nav className="mt-6 flex gap-1.5 overflow-x-auto pb-1 lg:flex-col">
            {[
              { id: "overview", label: "Overview", icon: LayoutDashboard },
              { id: "upload", label: "Upload Products", icon: ImagePlus },
              {
                id: "orders",
                label: `Orders (${orders.length})`,
                icon: ShoppingBag,
              },
              {
                id: "customers",
                label: `Customers (${customers.length})`,
                icon: Users,
              },
              { id: "promos", label: "Flash Sale & Promos", icon: Percent },
              {
                id: "alerts",
                label: "Daily Alerts (Email/WA)",
                icon: Megaphone,
              },
              {
                id: "locations",
                label: `Locations (${locations.length})`,
                icon: MapPin,
              },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as AdminTab)}
                  className={`inline-flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-bold transition-colors ${active
                      ? "bg-[#141414] text-white"
                      : "text-neutral-600 hover:bg-neutral-100 hover:text-[#141414]"
                    }`}
                >
                  <Icon className="h-4 w-4 text-[#F97316]" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 pb-24 sm:p-8 lg:pb-8">
          {/* OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              <h1 className="text-2xl font-black text-[#141414]">
                Store Operations Overview
              </h1>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  { label: "Total Products", value: String(products.length) },
                  { label: "Saved Orders", value: String(orders.length) },
                  { label: "Order Revenue", value: formatNaira(totalRevenue) },
                  {
                    label: "Alert Audience",
                    value: `${customers.length + subscribers.length} contacts`,
                  },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm"
                  >
                    <p className="text-xs font-medium text-neutral-500">
                      {kpi.label}
                    </p>
                    <p className="mt-2 text-2xl font-black text-[#141414]">
                      {kpi.value}
                    </p>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
                <h2 className="text-base font-extrabold text-[#141414]">
                  Quick Actions
                </h2>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab("upload")}
                    className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-5 py-2.5 text-xs font-bold text-white"
                  >
                    <ImagePlus className="h-4 w-4 text-[#F97316]" />
                    Batch Upload Product Photos
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("promos")}
                    className="inline-flex items-center gap-2 rounded-full bg-[#E11D48] px-5 py-2.5 text-xs font-bold text-white"
                  >
                    <Percent className="h-4 w-4" />
                    Run Category Flash Sale
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("alerts")}
                    className="inline-flex items-center gap-2 rounded-full bg-[#F97316] px-5 py-2.5 text-xs font-bold text-white"
                  >
                    <Bell className="h-4 w-4" />
                    Send Daily Customer Alert
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* PHOTO-FIRST MULTI-PRODUCT BATCH UPLOADER */}
          {activeTab === "upload" && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h1 className="text-xl font-black text-[#141414]">
                      Multi-Photo Product Uploader
                    </h1>
                    <p className="mt-1 text-xs text-neutral-600">
                      Select 1 or 30 product photos directly from your phone or
                      computer — every photo becomes a ready-to-price product
                      card.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-neutral-600">
                      Default Category:
                    </span>
                    <select
                      value={defaultCategory}
                      onChange={(e) =>
                        applyCategoryToAllDrafts(
                          e.target.value as ProductCategory
                        )
                      }
                      className="rounded-full border border-neutral-300 bg-neutral-50 px-3 py-1.5 text-xs font-bold text-[#141414]"
                    >
                      {CATEGORY_NAMES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Big Visual Dropzone */}
                <label className="mt-5 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-neutral-300 bg-neutral-50 px-6 py-8 text-center transition-colors hover:border-[#E11D48] hover:bg-rose-50/30">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-[#F97316] to-[#E11D48] text-white shadow-sm">
                    <Upload className="h-6 w-6" />
                  </div>
                  <p className="mt-3 text-sm font-extrabold text-[#141414]">
                    {uploadingPhotos
                      ? "Uploading photos..."
                      : "Click to select product photos (multiple allowed)"}
                  </p>
                  <p className="mt-1 text-xs text-neutral-500">
                    JPG, PNG, or WEBP — select 5, 15, or 30 photos at once from
                    your gallery
                  </p>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    disabled={uploadingPhotos}
                    onChange={handlePhotoSelection}
                    className="hidden"
                  />
                </label>

                {/* Live Draft Cards Ready to Price & Publish */}
                {drafts.length > 0 && (
                  <div className="mt-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-5">
                      <div>
                        <h2 className="text-sm font-extrabold text-[#141414]">
                          Ready to Publish ({drafts.length} items)
                        </h2>
                        <label className="mt-1.5 inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-neutral-700">
                          <input
                            type="checkbox"
                            checked={notifyOnPublish}
                            onChange={(e) =>
                              setNotifyOnPublish(e.target.checked)
                            }
                            className="h-4 w-4 rounded border-neutral-300 accent-[#E11D48]"
                          />
                          <span>
                            Notify all subscribers &amp; customers of new stock
                            (Email &amp; SMS)
                          </span>
                        </label>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedDraftIds(
                              selectedDraftIds.length === drafts.length
                                ? []
                                : drafts.map((d) => d.tempId)
                            )
                          }
                          className="rounded-full border border-neutral-300 bg-white px-3.5 py-2 text-xs font-bold text-[#141414] hover:border-[#141414]"
                        >
                          {selectedDraftIds.length === drafts.length
                            ? "Deselect All"
                            : "Select All"}
                        </button>
                        {selectedDraftIds.length > 0 && (
                          <button
                            type="button"
                            onClick={removeSelectedDrafts}
                            className="inline-flex items-center gap-1 rounded-full bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Delete Selected ({selectedDraftIds.length})</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={clearAllDrafts}
                          className="rounded-full border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-bold text-red-700 hover:bg-red-100"
                        >
                          Clear All
                        </button>
                        <button
                          type="button"
                          disabled={publishing}
                          onClick={handlePublishAllDrafts}
                          className="rounded-full bg-[#16A34A] px-6 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm hover:bg-[#15803D] disabled:opacity-50"
                        >
                          {publishing
                            ? "Publishing..."
                            : `Publish All ${drafts.length} Products`}
                        </button>
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      {drafts.map((draft) => {
                        const isSelected = selectedDraftIds.includes(
                          draft.tempId
                        );
                        return (
                          <div
                            key={draft.tempId}
                            className={`relative flex gap-3.5 rounded-xl border p-3.5 transition-colors ${isSelected
                                ? "border-[#E11D48] bg-rose-50/40"
                                : "border-neutral-200 bg-neutral-50"
                              }`}
                          >
                            <button
                              type="button"
                              onClick={() => removeDraft(draft.tempId)}
                              aria-label="Remove draft"
                              className="absolute right-2 top-2 rounded-full p-1 text-neutral-400 hover:bg-neutral-200 hover:text-neutral-800"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>

                            <div className="relative shrink-0">
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => toggleSelectDraft(draft.tempId)}
                                aria-label={`Select ${draft.name}`}
                                className="absolute left-1.5 top-1.5 z-10 h-4 w-4 cursor-pointer rounded accent-[#E11D48]"
                              />
                              <img
                                src={draft.imageUrl}
                                alt={draft.name}
                                onClick={() => toggleSelectDraft(draft.tempId)}
                                className="h-28 w-24 cursor-pointer rounded-lg border border-neutral-200 object-cover"
                              />
                            </div>

                            <div className="flex-1 space-y-2 pr-4">
                              <input
                                type="text"
                                value={draft.name}
                                onChange={(e) =>
                                  updateDraft(draft.tempId, "name", e.target.value)
                                }
                                placeholder="Product Name"
                                className="w-full rounded-lg border border-neutral-300 bg-white px-2.5 py-1.5 text-xs font-bold"
                              />
                              <div className="grid grid-cols-2 gap-2">
                                <input
                                  type="number"
                                  value={draft.price}
                                  onChange={(e) =>
                                    updateDraft(
                                      draft.tempId,
                                      "price",
                                      e.target.value
                                    )
                                  }
                                  placeholder="Price (₦) *"
                                  className="w-full rounded-lg border border-neutral-300 bg-white px-2.5 py-1.5 text-xs font-semibold"
                                />
                                <input
                                  type="number"
                                  value={draft.compareAtPrice}
                                  onChange={(e) =>
                                    updateDraft(
                                      draft.tempId,
                                      "compareAtPrice",
                                      e.target.value
                                    )
                                  }
                                  placeholder="Old Price (₦)"
                                  className="w-full rounded-lg border border-neutral-300 bg-white px-2.5 py-1.5 text-xs"
                                />
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                <select
                                  value={draft.category}
                                  onChange={(e) =>
                                    updateDraft(
                                      draft.tempId,
                                      "category",
                                      e.target.value
                                    )
                                  }
                                  className="w-full rounded-lg border border-neutral-300 bg-white px-2 py-1.5 text-[11px] font-semibold"
                                >
                                  {CATEGORY_NAMES.map((cat) => (
                                    <option key={cat} value={cat}>
                                      {cat}
                                    </option>
                                  ))}
                                </select>
                                <input
                                  type="number"
                                  value={draft.stockCount}
                                  onChange={(e) =>
                                    updateDraft(
                                      draft.tempId,
                                      "stockCount",
                                      e.target.value
                                    )
                                  }
                                  placeholder="Stock Qty"
                                  className="w-full rounded-lg border border-neutral-300 bg-white px-2.5 py-1.5 text-xs"
                                />
                              </div>
                              <input
                                type="text"
                                value={draft.sizes}
                                onChange={(e) =>
                                  updateDraft(
                                    draft.tempId,
                                    "sizes",
                                    e.target.value
                                  )
                                }
                                placeholder="Sizes (optional, e.g. S, M, L, XL)"
                                className="w-full rounded-lg border border-neutral-300 bg-white px-2.5 py-1.5 text-[11px]"
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Current Catalogue — Mobile Cards + Desktop Table */}
              <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-6">
                <h2 className="flex items-center gap-2 text-base font-extrabold text-[#141414]">
                  <Package className="h-4 w-4 text-[#F97316]" />
                  <span>Current Catalogue ({products.length} items)</span>
                </h2>

                {/* Mobile Card List (Phone-Friendly) */}
                <div className="mt-4 space-y-3 md:hidden">
                  {products.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-neutral-50 p-3"
                    >
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="h-14 w-14 shrink-0 rounded-lg border border-neutral-200 object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-bold text-[#141414]">
                          {p.name}
                        </p>
                        {editingProdId === p.id ? (
                          <div className="mt-1.5 flex items-center gap-1.5">
                            <input
                              type="number"
                              value={editPrice}
                              onChange={(e) => setEditPrice(e.target.value)}
                              className="w-24 rounded border border-neutral-300 bg-white px-2 py-1 text-xs font-bold"
                              aria-label="Edit price"
                            />
                            <input
                              type="number"
                              value={editStock}
                              onChange={(e) => setEditStock(e.target.value)}
                              className="w-16 rounded border border-neutral-300 bg-white px-2 py-1 text-xs"
                              aria-label="Edit stock"
                            />
                            <button
                              type="button"
                              onClick={() => saveEditProduct(p.id)}
                              className="rounded-full bg-[#16A34A] px-2.5 py-1 text-[10px] font-bold text-white"
                            >
                              Save
                            </button>
                          </div>
                        ) : (
                          <>
                            <p className="text-[11px] text-neutral-500">
                              {p.category} • {p.stockCount} pcs
                            </p>
                            <p className="mt-0.5 text-xs font-extrabold text-[#E11D48]">
                              {formatNaira(p.price)}
                            </p>
                          </>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        {editingProdId !== p.id && (
                          <button
                            type="button"
                            onClick={() => startEditProduct(p)}
                            aria-label={`Edit ${p.name}`}
                            className="rounded-full bg-white p-2 text-neutral-700 shadow-sm"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(p.id)}
                          aria-label={`Delete ${p.name}`}
                          className="rounded-full bg-white p-2 text-red-600 shadow-sm"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Desktop Table */}
                <div className="mt-4 hidden overflow-x-auto md:block">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b text-neutral-500">
                        <th className="py-2 pr-4">Product</th>
                        <th className="py-2 pr-4">Category</th>
                        <th className="py-2 pr-4">Price</th>
                        <th className="py-2 pr-4">Stock</th>
                        <th className="py-2 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {products.map((p) => (
                        <tr key={p.id}>
                          <td className="py-2.5 pr-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={p.images[0]}
                                alt={p.name}
                                className="h-10 w-10 rounded-lg border border-neutral-200 object-cover"
                              />
                              <span className="font-semibold text-[#141414]">
                                {p.name}
                              </span>
                            </div>
                          </td>
                          <td className="py-2.5 pr-4 text-neutral-600">
                            {p.category}
                          </td>
                          <td className="py-2.5 pr-4 font-bold">
                            {editingProdId === p.id ? (
                              <input
                                type="number"
                                value={editPrice}
                                onChange={(e) => setEditPrice(e.target.value)}
                                className="w-28 rounded-lg border border-[#E11D48] bg-white px-2 py-1 text-xs font-bold"
                              />
                            ) : (
                              formatNaira(p.price)
                            )}
                          </td>
                          <td className="py-2.5 pr-4">
                            {editingProdId === p.id ? (
                              <input
                                type="number"
                                value={editStock}
                                onChange={(e) => setEditStock(e.target.value)}
                                className="w-20 rounded-lg border border-neutral-300 bg-white px-2 py-1 text-xs"
                              />
                            ) : (
                              `${p.stockCount} pcs`
                            )}
                          </td>
                          <td className="py-2.5 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              {editingProdId === p.id ? (
                                <button
                                  type="button"
                                  onClick={() => saveEditProduct(p.id)}
                                  className="inline-flex items-center gap-1 rounded-full bg-[#16A34A] px-3 py-1 text-[11px] font-bold text-white hover:bg-[#15803D]"
                                >
                                  <Save className="h-3.5 w-3.5" />
                                  <span>Save</span>
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => startEditProduct(p)}
                                  className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold text-neutral-700 hover:bg-neutral-100"
                                >
                                  <Pencil className="h-3.5 w-3.5" />
                                  <span>Edit</span>
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => handleDeleteProduct(p.id)}
                                aria-label={`Delete ${p.name}`}
                                className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold text-red-600 hover:bg-red-50"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                <span>Delete</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ORDERS */}
          {activeTab === "orders" && (
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
              <h1 className="text-xl font-black text-[#141414]">
                Customer Orders ({orders.length})
              </h1>
              {orders.length === 0 ? (
                <p className="mt-4 text-xs text-neutral-500">
                  No orders saved yet. Place a test order from Checkout to see
                  it appear here automatically!
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-xs"
                    >
                      <div>
                        <p className="font-extrabold text-[#141414]">
                          {order.id} • {order.customerName} ({order.phone})
                        </p>
                        <p className="mt-0.5 text-neutral-600">
                          {order.address}, {order.city}, {order.state}
                        </p>
                        <p className="mt-1 font-bold text-[#E11D48]">
                          Subtotal: {formatNaira(order.subtotal)} (
                          {order.items.length} items)
                        </p>
                      </div>
                      <select
                        value={order.status}
                        onChange={(e) =>
                          handleOrderStatusChange(
                            order.id,
                            e.target.value as OrderStatus
                          )
                        }
                        className="rounded-full border border-neutral-300 bg-white px-3.5 py-2 text-xs font-bold"
                      >
                        {ORDER_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* CUSTOMERS & SAVED SUBSCRIBERS */}
          {activeTab === "customers" && (
            <div className="space-y-6">
              {/* Saved Alert Subscribers (All Emails & Phone Numbers) */}
              <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h1 className="text-xl font-black text-[#141414]">
                      Saved Alert Emails &amp; Phone Numbers ({subscribers.length})
                    </h1>
                    <p className="mt-0.5 text-xs text-neutral-500">
                      Every email and WhatsApp/phone number submitted on the
                      website is stored here.
                    </p>
                  </div>
                  {subscribers.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          const list = subscribers
                            .map((s) => s.email)
                            .filter(Boolean)
                            .join(", ");
                          navigator.clipboard.writeText(list);
                          showToast("Copied all subscriber emails!");
                        }}
                        className="inline-flex items-center gap-1 rounded-full border border-neutral-300 px-3.5 py-1.5 text-xs font-bold text-[#141414]"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy All Emails</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const list = subscribers
                            .map((s) => s.phone)
                            .filter(Boolean)
                            .join(", ");
                          navigator.clipboard.writeText(list);
                          showToast("Copied all phone numbers!");
                        }}
                        className="inline-flex items-center gap-1 rounded-full border border-neutral-300 px-3.5 py-1.5 text-xs font-bold text-[#141414]"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy All Numbers</span>
                      </button>
                    </div>
                  )}
                </div>

                {subscribers.length === 0 ? (
                  <p className="mt-4 text-xs text-neutral-500">
                    No subscribers saved yet. Enter an email or phone number in
                    the homepage &ldquo;Get Flash Deals &amp; Restock
                    Alerts&rdquo; form to see it appear here immediately.
                  </p>
                ) : (
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b text-neutral-500">
                          <th className="py-2 pr-4">Email Address</th>
                          <th className="py-2 pr-4">Phone / WhatsApp</th>
                          <th className="py-2 pr-4">Channel</th>
                          <th className="py-2">Date Added</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {subscribers.map((s) => (
                          <tr key={s.id}>
                            <td className="py-2.5 pr-4 font-bold text-[#141414]">
                              {s.email || "—"}
                            </td>
                            <td className="py-2.5 pr-4 font-semibold text-neutral-700">
                              {s.phone || "—"}
                            </td>
                            <td className="py-2.5 pr-4 uppercase text-[10px] font-bold text-[#E11D48]">
                              {s.channel}
                            </td>
                            <td className="py-2.5 text-neutral-500">
                              {new Date(s.createdAt).toLocaleDateString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Checkout Customers CRM */}
              <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-black text-[#141414]">
                  Checkout Customers ({customers.length})
                </h2>
                {customers.length === 0 ? (
                  <p className="mt-3 text-xs text-neutral-500">
                    Customers are automatically saved here when they place
                    orders.
                  </p>
                ) : (
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b text-neutral-500">
                          <th className="py-2 pr-4">Name</th>
                          <th className="py-2 pr-4">Phone</th>
                          <th className="py-2 pr-4">Email</th>
                          <th className="py-2 pr-4">Location</th>
                          <th className="py-2 pr-4">Orders</th>
                          <th className="py-2">Total Spent</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {customers.map((c) => (
                          <tr key={c.id}>
                            <td className="py-2.5 pr-4 font-bold">
                              {c.fullName}
                            </td>
                            <td className="py-2.5 pr-4">{c.phone}</td>
                            <td className="py-2.5 pr-4">{c.email || "—"}</td>
                            <td className="py-2.5 pr-4">
                              {c.city}, {c.state}
                            </td>
                            <td className="py-2.5 pr-4">{c.ordersCount}</td>
                            <td className="py-2.5 font-bold">
                              {formatNaira(c.totalSpent)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* PROMOS & FLASH SALES */}
          {activeTab === "promos" && (
            <form
              onSubmit={handleBulkDiscount}
              className="max-w-xl rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
            >
              <h1 className="text-xl font-black text-[#141414]">
                One-Click Category Flash Sale
              </h1>
              <p className="mt-1 text-xs text-neutral-600">
                Instantly slash prices across an entire category and flag items
                as Flash Deals.
              </p>
              <div className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-bold">Category</label>
                  <select
                    value={promoCategory}
                    onChange={(e) => setPromoCategory(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2.5 text-sm"
                  >
                    <option value="All">All Categories</option>
                    {CATEGORY_NAMES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold">
                    Discount Percentage (%)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={75}
                    value={discountPct}
                    onChange={(e) => setDiscountPct(Number(e.target.value))}
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2.5 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-full bg-[#E11D48] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#BE123C]"
                >
                  Apply Flash Sale Now
                </button>
              </div>
            </form>
          )}

          {/* DAILY ALERTS */}
          {activeTab === "alerts" && (
            <div className="grid gap-6 lg:grid-cols-2">
              <form
                onSubmit={handleSendAlertCampaign}
                className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
              >
                <h1 className="text-xl font-black text-[#141414]">
                  Daily Customer Alert Broadcaster
                </h1>
                <p className="mt-1 text-xs text-neutral-600">
                  Send daily deals &amp; new-drop alerts to your{" "}
                  <strong>{customers.length + subscribers.length}</strong>{" "}
                  customers &amp; subscribers.
                </p>

                <div className="mt-4 space-y-3">
                  <div>
                    <label className="block text-xs font-bold">Channel</label>
                    <select
                      value={alertChannel}
                      onChange={(e) =>
                        setAlertChannel(
                          e.target.value as "both" | "email" | "whatsapp"
                        )
                      }
                      className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-xs font-semibold"
                    >
                      <option value="both">Email + WhatsApp Alerts</option>
                      <option value="whatsapp">WhatsApp Only</option>
                      <option value="email">Email Only</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold">Headline</label>
                    <input
                      type="text"
                      value={alertTitle}
                      onChange={(e) => setAlertTitle(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold">Message</label>
                    <textarea
                      rows={4}
                      value={alertMessage}
                      onChange={(e) => setAlertMessage(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-xs"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <button
                      type="submit"
                      className="rounded-full bg-[#141414] px-5 py-2.5 text-xs font-extrabold text-white"
                    >
                      Send Daily Alert
                    </button>
                    <button
                      type="button"
                      onClick={copyForWhatsAppCommunity}
                      className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 px-4 py-2.5 text-xs font-bold text-[#141414]"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      Copy for WhatsApp Community
                    </button>
                  </div>
                </div>
              </form>

              <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
                <h2 className="text-base font-extrabold text-[#141414]">
                  Recent Broadcasts ({campaigns.length})
                </h2>
                <div className="mt-4 space-y-3">
                  {campaigns.length === 0 ? (
                    <p className="text-xs text-neutral-500">
                      No alert campaigns sent yet.
                    </p>
                  ) : (
                    campaigns.map((c) => (
                      <div
                        key={c.id}
                        className="rounded-xl border border-neutral-200 bg-neutral-50 p-3.5 text-xs"
                      >
                        <p className="font-bold text-[#141414]">{c.title}</p>
                        <p className="mt-1 text-neutral-600">{c.message}</p>
                        <p className="mt-1.5 text-[10px] font-bold text-emerald-700">
                          {c.status} • Channel: {c.channel} • Audience:{" "}
                          {c.audienceCount}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* LOCATIONS & BRANCHES MANAGEMENT */}
          {activeTab === "locations" && (
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-7">
                <h1 className="text-xl font-black text-[#141414]">
                  Store Headquarters &amp; Branches ({locations.length})
                </h1>
                {locations.map((loc) => (
                  <div
                    key={loc.id}
                    className="flex items-start justify-between gap-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm"
                  >
                    <div>
                      <span className="inline-block rounded-full bg-rose-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#E11D48]">
                        {loc.label}
                      </span>
                      <p className="mt-1.5 text-sm font-extrabold text-[#141414]">
                        {loc.title}
                      </p>
                      <p className="mt-1 text-xs text-neutral-600">
                        {loc.address}
                      </p>
                      <p className="mt-1 text-[11px] font-semibold text-neutral-500">
                        {loc.state}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteLocation(loc.id)}
                      className="rounded-full p-2 text-red-600 hover:bg-red-50"
                      aria-label={`Remove ${loc.title}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleAddLocation}
                className="h-fit rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm lg:col-span-5"
              >
                <h2 className="flex items-center gap-2 text-base font-extrabold text-[#141414]">
                  <Plus className="h-4 w-4 text-[#E11D48]" />
                  <span>Add New Branch</span>
                </h2>
                <div className="mt-4 space-y-3">
                  <div>
                    <label className="block text-xs font-bold">Type</label>
                    <select
                      value={newLocLabel}
                      onChange={(e) => setNewLocLabel(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-xs font-semibold"
                    >
                      <option value="Branch">Branch</option>
                      <option value="Headquarters">Headquarters</option>
                      <option value="Pickup Point">Pickup Point</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold">
                      Branch Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={newLocTitle}
                      onChange={(e) => setNewLocTitle(e.target.value)}
                      placeholder="e.g. Ikeja Branch"
                      className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold">
                      Full Address *
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={newLocAddress}
                      onChange={(e) => setNewLocAddress(e.target.value)}
                      placeholder="Street, estate, bus stop or landmark..."
                      className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold">State *</label>
                    <input
                      type="text"
                      required
                      value={newLocState}
                      onChange={(e) => setNewLocState(e.target.value)}
                      placeholder="e.g. Lagos State"
                      className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 text-xs"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#141414] py-2.5 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-neutral-800"
                  >
                    Save New Location
                  </button>
                </div>
              </form>
            </div>
          )}
        </main>
      </div>

      {/* Mobile App-Style Sticky Bottom Nav for Phone Management */}
      <nav
        aria-label="Mobile admin navigation"
        className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-5 border-t border-neutral-200 bg-white/95 py-1.5 backdrop-blur-md lg:hidden"
      >
        {[
          { id: "overview", label: "Home", icon: LayoutDashboard },
          { id: "upload", label: "Upload", icon: ImagePlus },
          { id: "orders", label: "Orders", icon: ShoppingBag },
          { id: "promos", label: "Promos", icon: Percent },
          { id: "alerts", label: "Alerts", icon: Megaphone },
        ].map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id as AdminTab)}
              className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold ${active ? "text-[#E11D48]" : "text-neutral-500"
                }`}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
