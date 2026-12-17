import { NextRequest, NextResponse } from "next/server";
import { OrderStatus, readStore, StoredOrder, writeStore } from "@/lib/db";
import { getAdminEmail, isAdminAuthenticated } from "@/lib/adminAuth";
import { getSupabaseAdmin } from "@/lib/supabase";
import { formatNaira } from "@/lib/format";

async function notifyAdminOfNewOrder(order: StoredOrder) {
  const adminEmail = getAdminEmail();
  const subject = `🛍️ New Order ${order.id} — ${formatNaira(order.subtotal)} (${order.customerName})`;
  const itemsHtml = order.items
    .map(
      (i) =>
        `<li><strong>${i.name}</strong> × ${i.quantity} — ${formatNaira(i.price * i.quantity)}</li>`
    )
    .join("");

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:580px;margin:0 auto;padding:24px;border:1px solid #eee;border-radius:16px;">
      <h2 style="color:#E11D48;margin-top:0;">New Order Received!</h2>
      <p style="font-size:16px;"><strong>Order Code:</strong> <span style="background:#141414;color:#fff;padding:4px 10px;border-radius:6px;font-family:monospace;">${order.id}</span></p>
      <p><strong>Customer:</strong> ${order.customerName} (${order.phone})</p>
      <p><strong>Delivery Address:</strong> ${order.address}, ${order.city}, ${order.state} (Landmark: ${order.landmark})</p>
      <h3>Items Ordered:</h3>
      <ul>${itemsHtml}</ul>
      <p style="font-size:16px;"><strong>Subtotal:</strong> ${formatNaira(order.subtotal)}</p>
      <p style="font-size:12px;color:#666;">Verify OPay payment (9138695033) and update order status in your Admin Seller Hub.</p>
    </div>
  `;

  try {
    if (process.env.BREVO_API_KEY) {
      await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          "api-key": process.env.BREVO_API_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sender: {
            name: "Adunni's Essentials Orders",
            email: process.env.BREVO_SENDER_EMAIL || adminEmail,
          },
          to: [{ email: adminEmail }],
          subject,
          htmlContent: html,
        }),
      });
    } else if (process.env.RESEND_API_KEY) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.ALERT_FROM_EMAIL ||
            "Adunni's Essentials <onboarding@resend.dev>",
          to: [adminEmail],
          subject,
          html,
        }),
      });
    }
  } catch {
    // Do not block checkout if email provider is temporarily unreachable
  }
}

export async function GET() {
  const supabase = getSupabaseAdmin();
  if (supabase) {
    const [{ data: ordRows }, { data: custRows }] = await Promise.all([
      supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false }),
      supabase
        .from("customers")
        .select("*")
        .order("updated_at", { ascending: false }),
    ]);

    if (ordRows && custRows) {
      return NextResponse.json({
        orders: ordRows.map((o) => ({
          id: o.id,
          customerName: o.customer_name,
          phone: o.phone,
          email: o.email || undefined,
          state: o.state,
          city: o.city,
          address: o.address,
          landmark: o.landmark || "",
          instructions: o.instructions || undefined,
          items: o.items || [],
          subtotal: o.subtotal,
          status: o.status as OrderStatus,
          createdAt: o.created_at,
        })),
        customers: custRows.map((c) => ({
          id: c.id,
          fullName: c.full_name,
          phone: c.phone,
          email: c.email || undefined,
          state: c.state,
          city: c.city,
          address: c.address,
          ordersCount: c.orders_count,
          totalSpent: c.total_spent,
          lastOrderAt: c.updated_at || c.created_at,
        })),
      });
    }
  }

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

    if (
      !customer?.fullName ||
      !customer?.phone ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return NextResponse.json(
        { error: "Missing required order details" },
        { status: 400 }
      );
    }

    const now = new Date().toISOString();
    const orderCode = `ADN-${Math.floor(100000 + Math.random() * 900000)}`;

    const newOrder: StoredOrder = {
      id: orderCode,
      customerName: String(customer.fullName).trim(),
      phone: String(customer.phone).trim(),
      email: customer.email ? String(customer.email).trim() : undefined,
      state: String(customer.state || ""),
      city: String(customer.city || "").trim(),
      address: String(customer.address || "").trim(),
      landmark: String(customer.landmark || "").trim(),
      instructions: customer.instructions
        ? String(customer.instructions).trim()
        : undefined,
      items,
      subtotal: Number(subtotal || 0),
      status: "New",
      createdAt: now,
    };

    const supabase = getSupabaseAdmin();
    if (supabase) {
      const custId = `CUST-${newOrder.phone.replace(/\D/g, "").slice(-8) || Date.now()}`;
      await supabase.from("customers").upsert({
        id: custId,
        full_name: newOrder.customerName,
        phone: newOrder.phone,
        email: newOrder.email ?? null,
        state: newOrder.state,
        city: newOrder.city,
        address: newOrder.address,
        landmark: newOrder.landmark,
        orders_count: 1,
        total_spent: newOrder.subtotal,
        updated_at: now,
      });

      await supabase.from("orders").insert({
        id: newOrder.id,
        customer_id: custId,
        customer_name: newOrder.customerName,
        phone: newOrder.phone,
        email: newOrder.email ?? null,
        state: newOrder.state,
        city: newOrder.city,
        address: newOrder.address,
        landmark: newOrder.landmark,
        instructions: newOrder.instructions ?? null,
        items: newOrder.items,
        subtotal: newOrder.subtotal,
        status: newOrder.status,
      });
    } else {
      const db = readStore();
      db.orders.unshift(newOrder);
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
    }

    // Send instant new-order notification email to Admin
    await notifyAdminOfNewOrder(newOrder);

    return NextResponse.json(
      { order: newOrder, orderCode: newOrder.id },
      { status: 201 }
    );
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

    const supabase = getSupabaseAdmin();
    if (supabase) {
      const { error } = await supabase
        .from("orders")
        .update({ status })
        .eq("id", orderId);
      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      return NextResponse.json({ order: { id: orderId, status } });
    }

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
