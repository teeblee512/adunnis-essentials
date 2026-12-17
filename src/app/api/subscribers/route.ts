import { NextRequest, NextResponse } from "next/server";
import { readStore, writeStore } from "@/lib/db";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function GET() {
  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data, error } = await supabase
      .from("subscribers")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) {
      return NextResponse.json({
        subscribers: data.map((row) => ({
          id: row.id,
          email: row.email || undefined,
          phone: row.phone || undefined,
          channel: row.channel || "email",
          createdAt: row.created_at,
        })),
      });
    }
  }

  const db = readStore();
  return NextResponse.json({ subscribers: db.subscribers });
}

export async function POST(req: NextRequest) {
  try {
    const { email, phone } = await req.json();
    if (!email && !phone) {
      return NextResponse.json(
        { error: "Email or WhatsApp number is required" },
        { status: 400 }
      );
    }

    const channel = email && phone ? "both" : phone ? "whatsapp" : "email";
    const sub = {
      id: `SUB-${Date.now().toString().slice(-6)}`,
      email: email ? String(email).trim().toLowerCase() : undefined,
      phone: phone ? String(phone).trim() : undefined,
      channel: channel as "email" | "whatsapp" | "both",
      createdAt: new Date().toISOString(),
    };

    const supabase = getSupabaseAdmin();
    if (supabase) {
      await supabase.from("subscribers").insert({
        id: sub.id,
        email: sub.email ?? null,
        phone: sub.phone ?? null,
        channel: sub.channel,
      });
    } else {
      const db = readStore();
      db.subscribers.unshift(sub);
      writeStore(db);
    }

    return NextResponse.json({ subscriber: sub }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to save subscriber" },
      { status: 500 }
    );
  }
}
