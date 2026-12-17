import { NextRequest, NextResponse } from "next/server";
import { PromoCampaign, readStore, writeStore } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { dispatchCustomerAlerts } from "@/lib/alerts";

export async function GET() {
  const db = readStore();
  return NextResponse.json({
    campaigns: db.campaigns,
    subscriberCount: db.subscribers.length,
    customerCount: db.customers.length,
  });
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { title, message, channel } = await req.json();
    if (!title || !message) {
      return NextResponse.json(
        { error: "Campaign title and message are required" },
        { status: 400 }
      );
    }

    const delivery = await dispatchCustomerAlerts({
      title: String(title).trim(),
      message: String(message).trim(),
      channel: channel || "both",
    });

    const db = readStore();
    const audienceCount = delivery.emailTargets + delivery.smsTargets;

    const campaign: PromoCampaign = {
      id: `CMP-${Date.now().toString().slice(-5)}`,
      title: String(title).trim(),
      message: String(message).trim(),
      channel: channel || "both",
      audienceCount,
      status: delivery.mode === "live" ? "Queued" : "Sent (Local Log)",
      createdAt: new Date().toISOString(),
    };

    db.campaigns.unshift(campaign);
    writeStore(db);

    return NextResponse.json({ campaign, delivery }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create campaign" },
      { status: 500 }
    );
  }
}
