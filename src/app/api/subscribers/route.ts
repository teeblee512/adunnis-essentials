import { NextRequest, NextResponse } from "next/server";
import { readStore, writeStore } from "@/lib/db";

export async function GET() {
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

    const db = readStore();
    const channel = email && phone ? "both" : phone ? "whatsapp" : "email";
    const sub = {
      id: `SUB-${Date.now().toString().slice(-6)}`,
      email: email ? String(email).trim() : undefined,
      phone: phone ? String(phone).trim() : undefined,
      channel: channel as "email" | "whatsapp" | "both",
      createdAt: new Date().toISOString(),
    };

    db.subscribers.unshift(sub);
    writeStore(db);
    return NextResponse.json({ subscriber: sub }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to save subscriber" },
      { status: 500 }
    );
  }
}
