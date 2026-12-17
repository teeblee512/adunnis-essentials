import { NextRequest, NextResponse } from "next/server";
import { generatePasswordResetCode, getAdminEmail } from "@/lib/adminAuth";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();
    const expectedEmail = getAdminEmail();

    if (String(email || "").trim().toLowerCase() !== expectedEmail) {
      return NextResponse.json(
        { error: "No admin account found with that email address." },
        { status: 404 }
      );
    }

    const code = generatePasswordResetCode();

    // If RESEND_API_KEY is configured in production, send real reset email
    if (process.env.RESEND_API_KEY) {
      try {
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
            to: [expectedEmail],
            subject: "Your Admin Password Reset Code — Adunni's Essentials",
            html: `<p>Your 6-digit password reset code is: <strong>${code}</strong></p><p>This code expires in 15 minutes.</p>`,
          }),
        });
        return NextResponse.json({
          sent: true,
          message: `A 6-digit reset code has been sent to ${expectedEmail}.`,
        });
      } catch {
        // Fall through to dev preview if email provider fails
      }
    }

    return NextResponse.json({
      sent: true,
      devCode: code,
      message: `Reset code generated (valid 15 mins). Connect RESEND_API_KEY to deliver via email automatically.`,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to generate reset code" },
      { status: 400 }
    );
  }
}
