"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { adminUsers, siteSettings } from "@/db/schema";
import { requireAdmin, hashPassword, verifyPassword } from "@/lib/auth";
import { eq } from "drizzle-orm";

function s(formData: FormData, key: string) {
  const v = formData.get(key);
  return typeof v === "string" ? v.trim() : "";
}

function revalidateAll() {
  revalidatePath("/", "layout");
}

export async function saveSiteSettingsAction(_: any, formData: FormData) {
  await requireAdmin();
  const socialLinks: Record<string, string> = {};
  for (const key of ["facebook", "twitter", "linkedin", "instagram", "youtube", "github"]) {
    const val = s(formData, `social_${key}`);
    if (val) socialLinks[key] = val;
  }
  const seoDefaults = {
    title: s(formData, "seoTitle") || undefined,
    description: s(formData, "seoDescription") || undefined,
    ogImage: s(formData, "ogImage") || undefined,
  };
  await db.update(siteSettings).set({
    companyName: s(formData, "companyName") || "SENVORA Technologies",
    tagline: s(formData, "tagline") || "Secure. Build. Innovate.",
    email: s(formData, "email"),
    phone: s(formData, "phone"),
    whatsapp: s(formData, "whatsapp"),
    address: s(formData, "address"),
    socialLinks,
    seoDefaults,
    logoUrl: s(formData, "logoUrl") || "/logo.svg",
    faviconUrl: s(formData, "faviconUrl") || "/logo.svg",
    updatedAt: new Date(),
  }).where(eq(siteSettings.id, 1));
  revalidateAll();
  return { success: "Site settings saved." };
}

export async function changePasswordAction(_: any, formData: FormData) {
  const admin = await requireAdmin();
  const current = s(formData, "currentPassword");
  const next = s(formData, "newPassword");
  const confirm = s(formData, "confirmPassword");
  if (next.length < 8) return { error: "New password must be at least 8 characters." };
  if (next !== confirm) return { error: "Passwords do not match." };
  const rows = await db.select().from(adminUsers).where(eq(adminUsers.id, admin.id)).limit(1);
  if (!rows[0] || !(await verifyPassword(current, rows[0].passwordHash))) {
    return { error: "Current password is incorrect." };
  }
  await db.update(adminUsers).set({ passwordHash: await hashPassword(next), updatedAt: new Date() }).where(eq(adminUsers.id, admin.id));
  return { success: "Password updated successfully." };
}

export async function changeEmailAction(_: any, formData: FormData) {
  const admin = await requireAdmin();
  const email = s(formData, "email").toLowerCase();
  if (!email || !email.includes("@")) return { error: "Please provide a valid email." };
  await db.update(adminUsers).set({ email, updatedAt: new Date() }).where(eq(adminUsers.id, admin.id));
  revalidatePath("/admin/settings");
  return { success: "Email updated successfully." };
}
