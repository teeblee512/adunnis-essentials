import { readStore } from "./db";
import { getSupabaseAdmin } from "./supabase";

export interface AlertDeliveryResult {
  emailTargets: number;
  smsTargets: number;
  emailsSent: number;
  smsSent: number;
  mode: "live" | "local-log";
  lastError?: string;
}

function normalizeNigerianPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0") && digits.length === 11) {
    return `234${digits.slice(1)}`;
  }
  if (digits.startsWith("234")) return digits;
  return digits;
}

export async function dispatchCustomerAlerts(params: {
  title: string;
  message: string;
  channel: "email" | "whatsapp" | "both";
}): Promise<AlertDeliveryResult> {
  const emailSet = new Set<string>();
  const phoneSet = new Set<string>();

  const supabase = getSupabaseAdmin();
  if (supabase) {
    const [{ data: subs }, { data: custs }] = await Promise.all([
      supabase.from("subscribers").select("email, phone"),
      supabase.from("customers").select("email, phone"),
    ]);
    for (const s of subs || []) {
      if (s.email) emailSet.add(String(s.email).trim().toLowerCase());
      if (s.phone) phoneSet.add(normalizeNigerianPhone(String(s.phone)));
    }
    for (const c of custs || []) {
      if (c.email) emailSet.add(String(c.email).trim().toLowerCase());
      if (c.phone) phoneSet.add(normalizeNigerianPhone(String(c.phone)));
    }
  } else {
    const db = readStore();
    for (const c of db.customers) {
      if (c.email) emailSet.add(c.email.trim().toLowerCase());
      if (c.phone) phoneSet.add(normalizeNigerianPhone(c.phone));
    }
    for (const s of db.subscribers) {
      if (s.email) emailSet.add(s.email.trim().toLowerCase());
      if (s.phone) phoneSet.add(normalizeNigerianPhone(s.phone));
    }
  }

  const emails = Array.from(emailSet).filter(Boolean);
  const phones = Array.from(phoneSet).filter((p) => p.length >= 10);

  let emailsSent = 0;
  let smsSent = 0;
  let anyLiveProvider = false;
  let lastError: string | undefined;

  // 1. Real Email Delivery — prefers Brevo (works with ANY recipient email without a custom domain), falls back to Resend
  if (
    (params.channel === "email" || params.channel === "both") &&
    emails.length > 0 &&
    (process.env.BREVO_API_KEY || process.env.RESEND_API_KEY)
  ) {
    anyLiveProvider = true;
    const htmlContent = `
      <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;border:1px solid #eee;border-radius:16px;">
        <h2 style="color:#E11D48;margin-top:0;">${params.title}</h2>
        <p style="color:#222;line-height:1.6;">${params.message.replace(/\n/g, "<br/>")}</p>
        <p style="margin-top:20px;">
          <a href="${process.env.NEXT_PUBLIC_SITE_URL || "https://adunnis-essentials.vercel.app"}/shop" style="background:#141414;color:#fff;padding:12px 24px;border-radius:999px;text-decoration:none;font-weight:bold;">Shop New Arrivals</a>
        </p>
        <p style="margin-top:24px;font-size:11px;color:#888;">Adunni's Essentials &amp; Fashion • Reply STOP to opt out of deal alerts.</p>
      </div>
    `;

    if (process.env.BREVO_API_KEY) {
      const senderEmail =
        process.env.BREVO_SENDER_EMAIL ||
        process.env.ADMIN_EMAIL ||
        "Mobolajiadigun10@gmail.com";

      for (const to of emails) {
        try {
          const res = await fetch("https://api.brevo.com/v3/smtp/email", {
            method: "POST",
            headers: {
              "api-key": process.env.BREVO_API_KEY,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              sender: {
                name: "Adunni's Essentials & Fashion",
                email: senderEmail,
              },
              to: [{ email: to }],
              subject: params.title,
              htmlContent,
            }),
          });
          if (res.ok) {
            emailsSent += 1;
          } else {
            const errJson = await res.json().catch(() => ({}));
            lastError = errJson.message || `Brevo HTTP ${res.status}`;
          }
        } catch (e) {
          lastError = e instanceof Error ? e.message : "Brevo request failed";
        }
      }
    } else if (process.env.RESEND_API_KEY) {
      const fromEmail =
        process.env.ALERT_FROM_EMAIL ||
        "Adunni's Essentials <onboarding@resend.dev>";

      for (const to of emails) {
        try {
          const res = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              from: fromEmail,
              to: [to],
              subject: params.title,
              html: htmlContent,
            }),
          });
          if (res.ok) {
            emailsSent += 1;
          } else {
            const errJson = await res.json().catch(() => ({}));
            lastError = errJson.message || `Resend HTTP ${res.status}`;
          }
        } catch (e) {
          lastError = e instanceof Error ? e.message : "Email request failed";
        }
      }
    }
  }

  // 2. Real SMS Delivery via Termii (Nigerian SMS Gateway)
  if (
    (params.channel === "whatsapp" || params.channel === "both") &&
    process.env.TERMII_API_KEY &&
    phones.length > 0
  ) {
    anyLiveProvider = true;
    const senderId = process.env.TERMII_SENDER_ID || "Adunnis";
    const smsText = `${params.title}\n${params.message}`.slice(0, 300);

    try {
      const res = await fetch("https://api.ng.termii.com/api/sms/send/bulk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: phones,
          from: senderId,
          sms: smsText,
          type: "plain",
          channel: "generic",
          api_key: process.env.TERMII_API_KEY,
        }),
      });
      if (res.ok) smsSent = phones.length;
    } catch {
      // Ignore network errors
    }
  }

  return {
    emailTargets: emails.length,
    smsTargets: phones.length,
    emailsSent,
    smsSent,
    mode: anyLiveProvider ? "live" : "local-log",
    lastError,
  };
}
