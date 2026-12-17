import { NextRequest, NextResponse } from "next/server";
import { readStore, writeStore } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { dispatchCustomerAlerts } from "@/lib/alerts";
import { Product, ProductCategory } from "@/types";

function toSlug(name: string): string {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") +
    "-" +
    Math.floor(100 + Math.random() * 900)
  );
}

export async function GET() {
  const db = readStore();
  return NextResponse.json({ products: db.products });
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const db = readStore();

    // Supports both single product and bulk array (from CSV upload)
    const incomingList = Array.isArray(body.products) ? body.products : [body];
    const created: Product[] = [];

    for (const item of incomingList) {
      if (!item?.name || !item?.price) continue;
      const stockCount = Number(item.stockCount ?? 10);
      const price = Number(item.price);
      const compareAtPrice = item.compareAtPrice
        ? Number(item.compareAtPrice)
        : undefined;

      const product: Product = {
        id: `prod-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        slug: item.slug || toSlug(String(item.name)),
        name: String(item.name).trim(),
        category: (item.category as ProductCategory) || "Women's Fashion",
        price,
        compareAtPrice,
        shortDescription:
          String(item.shortDescription || item.description || "").slice(0, 140) ||
          "Curated item from Adunni's Essentials & Fashion.",
        description:
          String(item.description || item.shortDescription || "") ||
          "Curated item from Adunni's Essentials & Fashion.",
        images:
          Array.isArray(item.images) && item.images.length > 0
            ? item.images
            : [item.imageUrl || "/images/cat-fashion.png"],
        sizes:
          Array.isArray(item.sizes) && item.sizes.length > 0
            ? item.sizes
            : undefined,
        stockStatus:
          stockCount <= 0
            ? "Out of Stock"
            : stockCount <= 4
            ? "Low Stock"
            : "In Stock",
        stockCount,
        isFeatured: Boolean(item.isFeatured),
        isNewArrival: Boolean(item.isNewArrival ?? true),
        isBestSeller: Boolean(item.isBestSeller),
        isFlashDeal: Boolean(item.isFlashDeal),
        rating: 4.9,
        soldCount: 0,
        details: ["Quality inspected by Adunni's Essentials & Fashion"],
        sku:
          item.sku ||
          `AE-${Math.floor(1000 + Math.random() * 9000)}`,
      };

      db.products.unshift(product);
      created.push(product);
    }

    writeStore(db);

    let alertResult = null;
    if (body.notifySubscribers && created.length > 0) {
      const sampleNames = created
        .slice(0, 3)
        .map((p) => p.name)
        .join(", ");
      alertResult = await dispatchCustomerAlerts({
        title: `✨ ${created.length} New Arrival${created.length > 1 ? "s" : ""} at Adunni's Essentials & Fashion!`,
        message: `Fresh stock just landed: ${sampleNames}${created.length > 3 ? " and more" : ""}! Shop now before they sell out.`,
        channel: "both",
      });
    }

    return NextResponse.json(
      { importedCount: created.length, products: created, alertResult },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid product payload" },
      { status: 400 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { category, discountPercent } = await req.json();
    const pct = Number(discountPercent);
    if (!pct || pct <= 0 || pct >= 80) {
      return NextResponse.json(
        { error: "Discount percent must be between 1 and 79" },
        { status: 400 }
      );
    }

    const db = readStore();
    let updatedCount = 0;

    db.products = db.products.map((p) => {
      if (category === "All" || p.category === category) {
        const basePrice = p.compareAtPrice || p.price;
        const discountedPrice = Math.round((basePrice * (100 - pct)) / 100);
        updatedCount += 1;
        return {
          ...p,
          compareAtPrice: basePrice,
          price: discountedPrice,
          isFlashDeal: true,
        };
      }
      return p;
    });

    writeStore(db);
    return NextResponse.json({ updatedCount, products: db.products });
  } catch {
    return NextResponse.json(
      { error: "Failed to apply bulk discount" },
      { status: 400 }
    );
  }
}

export async function PUT(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { id, price, stockCount } = await req.json();
    const db = readStore();
    const idx = db.products.findIndex((p) => p.id === id);
    if (idx === -1) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    const nextPrice = Number(price);
    const nextStock = Number(stockCount);
    if (!Number.isFinite(nextPrice) || nextPrice <= 0) {
      return NextResponse.json({ error: "Invalid price" }, { status: 400 });
    }
    db.products[idx] = {
      ...db.products[idx],
      price: nextPrice,
      stockCount: Number.isFinite(nextStock) ? nextStock : db.products[idx].stockCount,
      stockStatus:
        nextStock <= 0
          ? "Out of Stock"
          : nextStock <= 4
          ? "Low Stock"
          : "In Stock",
    };
    writeStore(db);
    return NextResponse.json({ product: db.products[idx] });
  } catch {
    return NextResponse.json(
      { error: "Failed to update product" },
      { status: 400 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { id } = await req.json();
    const db = readStore();
    db.products = db.products.filter((p) => p.id !== id);
    writeStore(db);
    return NextResponse.json({ deletedId: id });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete product" },
      { status: 400 }
    );
  }
}
