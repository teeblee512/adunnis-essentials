import { NextRequest, NextResponse } from "next/server";
import { resetAdminPasswordWithCode } from "@/lib/adminAuth";

export async function POST(req: NextRequest) {
  try {
    const { code, newPassword } = await req.json();
    const result = resetAdminPasswordWithCode(
      String(code || ""),
      String(newPassword || "")
    );

    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json({
      reset: true,
      message: "Password updated successfully! You can now sign in.",
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to reset password" },
      { status: 400 }
    );
  }
}
