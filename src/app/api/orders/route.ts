import { NextRequest, NextResponse } from "next/server";
import { OrderStatus, readStore, StoredOrder, writeStore } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/adminAuth";

export async function GET() {
  const db = readStore();
  return NextResponse.json({
    orders: db.orders,
    customers: db.customers,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { customer, items, subtotal } = body;

    if (!customer?.fullName || !customer?.phone || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: "Missing required order details" },
        { status: 400 }
      );
    }

    const db = readStore();
    const now = new Date().toISOString();
    const orderId = `AE-${Date.now().toString().slice(-6)}`;

    const newOrder: StoredOrder = {
      id: orderId,
      customerName: String(customer.fullName).trim(),
      phone: String(customer.phone).trim(),
      email: customer.email ? String(customer.email).trim() : undefined,
      state: String(customer.state || ""),
      city: String(customer.city || "").trim(),
      address: String(customer.address || "").trim(),
      landmark: String(customer.landmark || "").trim(),
      instructions: customer.instructions ? String(customer.instructions).trim() : undefined,
      items,
      subtotal: Number(subtotal || 0),
      status: "New",
      createdAt: now,
    };

    db.orders.unshift(newOrder);

    // Upsert customer in CRM
    const normalizedPhone = newOrder.phone.replace(/\s+/g, "");
    const existingCustomer = db.customers.find(
      (c) => c.phone.replace(/\s+/g, "") === normalizedPhone
    );

    if (existingCustomer) {
      existingCustomer.ordersCount += 1;
      existingCustomer.totalSpent += newOrder.subtotal;
      existingCustomer.lastOrderAt = now;
      if (newOrder.email) existingCustomer.email = newOrder.email;
    } else {
      db.customers.unshift({
        id: `CUST-${Date.now().toString().slice(-5)}`,
        fullName: newOrder.customerName,
        phone: newOrder.phone,
        email: newOrder.email,
        state: newOrder.state,
        city: newOrder.city,
        address: newOrder.address,
        ordersCount: 1,
        totalSpent: newOrder.subtotal,
        lastOrderAt: now,
      });
    }

    writeStore(db);
    return NextResponse.json({ order: newOrder }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to save order" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { orderId, status } = (await req.json()) as {
      orderId: string;
      status: OrderStatus;
    };
    const db = readStore();
    const order = db.orders.find((o) => o.id === orderId);
    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }
    order.status = status;
    writeStore(db);
    return NextResponse.json({ order });
  } catch {
    return NextResponse.json(
      { error: "Failed to update order status" },
      { status: 400 }
    );
  }
}
