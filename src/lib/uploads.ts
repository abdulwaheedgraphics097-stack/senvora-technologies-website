import { mkdir, unlink, writeFile } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/svg+xml"];
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export async function saveUploadedImage(file: File, folder: "projects" | "services" | "site") {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    throw new Error("Invalid file type. Only JPG, PNG, WEBP, and SVG are allowed.");
  }
  if (file.size > MAX_FILE_SIZE) {
    throw new Error("File too large. Maximum size is 10MB.");
  }
  const ext =
    file.type === "image/png"
      ? "png"
      : file.type === "image/webp"
      ? "webp"
      : file.type === "image/svg+xml"
      ? "svg"
      : "jpg";
  const filename = `${Date.now()}-${randomUUID()}.${ext}`;
  const relDir = `/uploads/${folder}`;
  const absDir = path.join(process.cwd(), "public", "uploads", folder);
  await mkdir(absDir, { recursive: true });
  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(path.join(absDir, filename), buffer);
  return `${relDir}/${filename}`;
}

export async function deleteUploadedFile(urlPath: string | null | undefined) {
  if (!urlPath || !urlPath.startsWith("/uploads/")) return;
  const abs = path.join(process.cwd(), "public", urlPath);
  try {
    await unlink(abs);
  } catch {
    // ignore missing files
  }
}
