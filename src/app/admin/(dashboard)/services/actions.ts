"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { services } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { deleteUploadedFile } from "@/lib/uploads";
import { slugify } from "@/lib/utils";
import { eq } from "drizzle-orm";

function s(formData: FormData, key: string) {
  const v = formData.get(key);
  return typeof v === "string" ? v.trim() : "";
}
function arr(formData: FormData, key: string) {
  return s(formData, key).split("\n").map((x) => x.trim()).filter(Boolean);
}

export async function saveServiceAction(_: any, formData: FormData) {
  await requireAdmin();
  const id = s(formData, "id");
  const title = s(formData, "title");
  if (!title) return { error: "Title is required." };
  const data = {
    slug: slugify(s(formData, "slug") || title),
    title,
    shortDescription: s(formData, "shortDescription"),
    description: s(formData, "description"),
    features: arr(formData, "features"),
    icon: s(formData, "icon") || "Shield",
    imageUrl: s(formData, "imageUrl") || null,
    displayOrder: parseInt(s(formData, "displayOrder") || "0", 10) || 0,
    published: formData.get("published") === "on",
    seoTitle: s(formData, "seoTitle") || null,
    seoDescription: s(formData, "seoDescription") || null,
    updatedAt: new Date(),
  };
  if (id) {
    await db.update(services).set(data).where(eq(services.id, id));
  } else {
    await db.insert(services).values(data);
  }
  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath("/admin/services");
  return { success: "Service saved." };
}

export async function deleteServiceAction(formData: FormData) {
  await requireAdmin();
  const id = s(formData, "id");
  if (!id) return;
  const rows = await db.select().from(services).where(eq(services.id, id)).limit(1);
  if (rows[0]?.imageUrl) await deleteUploadedFile(rows[0].imageUrl);
  await db.delete(services).where(eq(services.id, id));
  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath("/admin/services");
}
