import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { getSupabaseAdmin } from "@/lib/supabase";

const BUCKET_NAME = "product-images";

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const formData = await req.formData();
    const files = formData.getAll("files") as File[];

    if (!files || files.length === 0) {
      return NextResponse.json(
        { error: "No image files provided" },
        { status: 400 }
      );
    }

    const supabase = getSupabaseAdmin();
    const uploaded: { url: string; originalName: string }[] = [];

    for (const file of files) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const ext = path.extname(file.name) || ".jpg";
      const safeBase = path
        .basename(file.name, ext)
        .replace(/[^a-zA-Z0-9_-]/g, "-")
        .slice(0, 40);
      const filename = `${Date.now()}-${Math.floor(Math.random() * 1000)}-${safeBase}${ext}`;

      if (supabase) {
        const { error } = await supabase.storage
          .from(BUCKET_NAME)
          .upload(filename, buffer, {
            contentType: file.type || "image/jpeg",
            upsert: false,
          });

        if (error) {
          throw error;
        }

        const { data: publicData } = supabase.storage
          .from(BUCKET_NAME)
          .getPublicUrl(filename);

        uploaded.push({
          url: publicData.publicUrl,
          originalName: file.name,
        });
      } else {
        const uploadDir = path.join(process.cwd(), "public", "uploads");
        if (!fs.existsSync(uploadDir)) {
          fs.mkdirSync(uploadDir, { recursive: true });
        }
        const fullPath = path.join(uploadDir, filename);
        fs.writeFileSync(fullPath, buffer);
        uploaded.push({
          url: `/uploads/${filename}`,
          originalName: file.name,
        });
      }
    }

    return NextResponse.json(
      { files: uploaded, storage: supabase ? "supabase" : "local" },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to upload product images" },
      { status: 500 }
    );
  }
}
