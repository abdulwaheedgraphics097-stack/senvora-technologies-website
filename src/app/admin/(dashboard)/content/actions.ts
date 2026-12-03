"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { pageContent, siteSettings } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { eq } from "drizzle-orm";

function s(formData: FormData, key: string) {
  const v = formData.get(key);
  return typeof v === "string" ? v.trim() : "";
}
function lines(formData: FormData, key: string) {
  return s(formData, key).split("\n").map((x) => x.trim()).filter(Boolean);
}

async function upsertContent(key: string, value: Record<string, unknown>) {
  await db.insert(pageContent).values({ key, value, updatedAt: new Date() })
    .onConflictDoUpdate({ target: pageContent.key, set: { value, updatedAt: new Date() } });
}

function revalidateSite() {
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/contact");
}

export async function saveHeroAction(_: any, formData: FormData) {
  await requireAdmin();
  await upsertContent("hero", {
    headline: s(formData, "headline"),
    subheadline: s(formData, "subheadline"),
    primaryCtaText: s(formData, "primaryCtaText"),
    primaryCtaHref: s(formData, "primaryCtaHref"),
    secondaryCtaText: s(formData, "secondaryCtaText"),
    secondaryCtaHref: s(formData, "secondaryCtaHref"),
  });
  revalidateSite();
  return { success: "Hero content saved." };
}

export async function saveAboutAction(_: any, formData: FormData) {
  await requireAdmin();
  await upsertContent("about", {
    intro: s(formData, "intro"),
    mission: s(formData, "mission"),
    vision: s(formData, "vision"),
    values: lines(formData, "values"),
    expertise: lines(formData, "expertise"),
    whyTrust: s(formData, "whyTrust"),
  });
  revalidateSite();
  return { success: "About content saved." };
}

export async function saveWhyChooseAction(_: any, formData: FormData) {
  await requireAdmin();
  const titles = lines(formData, "titles");
  const descs = s(formData, "descriptions").split("\n---\n").map((x) => x.trim()).filter(Boolean);
  const items = titles.map((t, i) => ({ title: t, description: descs[i] || "" }));
  await upsertContent("whyChoose", { headline: s(formData, "headline"), items });
  revalidateSite();
  return { success: "Why Choose Us content saved." };
}

export async function saveProcessAction(_: any, formData: FormData) {
  await requireAdmin();
  const titles = lines(formData, "titles");
  const descs = s(formData, "descriptions").split("\n---\n").map((x) => x.trim()).filter(Boolean);
  const steps = titles.map((t, i) => ({ title: t, description: descs[i] || "" }));
  await upsertContent("process", { headline: s(formData, "headline"), steps });
  revalidateSite();
  return { success: "Process content saved." };
}

export async function saveCtaAction(_: any, formData: FormData) {
  await requireAdmin();
  await upsertContent("finalCta", {
    headline: s(formData, "headline"),
    buttonText: s(formData, "buttonText"),
    buttonHref: s(formData, "buttonHref"),
  });
  revalidateSite();
  return { success: "CTA content saved." };
}

export async function saveTrustAction(_: any, formData: FormData) {
  await requireAdmin();
  const titles = lines(formData, "titles");
  const descs = s(formData, "descriptions").split("\n---\n").map((x) => x.trim()).filter(Boolean);
  const items = titles.map((t, i) => ({ title: t, description: descs[i] || "" }));
  await upsertContent("trust", { headline: s(formData, "headline"), items });
  revalidateSite();
  return { success: "Trust section saved." };
}

export async function saveFooterAction(_: any, formData: FormData) {
  await requireAdmin();
  await db.update(siteSettings).set({ footerDescription: s(formData, "footerDescription"), updatedAt: new Date() }).where(eq(siteSettings.id, 1));
  revalidateSite();
  return { success: "Footer content saved." };
}
