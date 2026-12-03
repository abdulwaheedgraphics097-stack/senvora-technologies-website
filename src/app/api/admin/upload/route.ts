import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { saveUploadedImage } from "@/lib/uploads";

export async function POST(req: Request) {
  try {
    await requireAdminApi();
    const formData = await req.formData();
    const file = formData.get("file");
    const folder = (formData.get("folder") as string) || "site";
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }
    const allowedFolders = ["projects", "services", "site"] as const;
    const safeFolder = allowedFolders.includes(folder as any) ? (folder as "projects" | "services" | "site") : "site";
    const url = await saveUploadedImage(file, safeFolder);
    return NextResponse.json({ url });
  } catch (e: any) {
    if (e?.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    console.error(e);
    return NextResponse.json({ error: e?.message || "Upload failed" }, { status: 400 });
  }
}
