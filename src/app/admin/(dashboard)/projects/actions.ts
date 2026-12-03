"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { projectImages, projects } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { deleteUploadedFile } from "@/lib/uploads";
import { slugify } from "@/lib/utils";
import { eq } from "drizzle-orm";

function s(formData: FormData, key: string) {
  const v = formData.get(key);
  return typeof v === "string" ? v.trim() : "";
}

function arr(formData: FormData, key: string) {
  return s(formData, key)
    .split("\n")
    .map((x) => x.trim())
    .filter(Boolean);
}

async function uniqueSlug(base: string, excludeId?: string) {
  let slug = slugify(base) || "project";
  let candidate = slug;
  let i = 1;
  while (true) {
    const rows = await db.select({ id: projects.id }).from(projects).where(eq(projects.slug, candidate)).limit(1);
    if (rows.length === 0 || rows[0].id === excludeId) return candidate;
    i += 1;
    candidate = `${slug}-${i}`;
  }
}

export async function createProjectAction(_: any, formData: FormData) {
  await requireAdmin();
  const title = s(formData, "title");
  if (!title) return { error: "Title is required." };
  const slug = await uniqueSlug(s(formData, "slug") || title);
  const [created] = await db
    .insert(projects)
    .values({
      title,
      slug,
      categoryId: s(formData, "categoryId") || null,
      shortDescription: s(formData, "shortDescription"),
      overview: s(formData, "overview"),
      clientIndustry: s(formData, "clientIndustry") || null,
      problemStatement: s(formData, "problemStatement"),
      solution: s(formData, "solution"),
      technologies: arr(formData, "technologies"),
      keyFeatures: arr(formData, "keyFeatures"),
      outcome: s(formData, "outcome"),
      coverImageUrl: s(formData, "coverImageUrl") || null,
      videoUrl: s(formData, "videoUrl") || null,
      projectDate: s(formData, "projectDate") || null,
      status: s(formData, "status") === "published" ? "published" : "draft",
      featured: formData.get("featured") === "on",
      seoTitle: s(formData, "seoTitle") || null,
      seoDescription: s(formData, "seoDescription") || null,
      updatedAt: new Date(),
    })
    .returning();
  revalidatePath("/");
  revalidatePath("/projects");
  redirect(`/admin/projects/${created.id}/edit?saved=1`);
}

export async function updateProjectAction(_: any, formData: FormData) {
  await requireAdmin();
  const id = s(formData, "id");
  const title = s(formData, "title");
  if (!id || !title) return { error: "Invalid project data." };
  const slug = await uniqueSlug(s(formData, "slug") || title, id);
  await db
    .update(projects)
    .set({
      title,
      slug,
      categoryId: s(formData, "categoryId") || null,
      shortDescription: s(formData, "shortDescription"),
      overview: s(formData, "overview"),
      clientIndustry: s(formData, "clientIndustry") || null,
      problemStatement: s(formData, "problemStatement"),
      solution: s(formData, "solution"),
      technologies: arr(formData, "technologies"),
      keyFeatures: arr(formData, "keyFeatures"),
      outcome: s(formData, "outcome"),
      coverImageUrl: s(formData, "coverImageUrl") || null,
      videoUrl: s(formData, "videoUrl") || null,
      projectDate: s(formData, "projectDate") || null,
      status: s(formData, "status") === "published" ? "published" : "draft",
      featured: formData.get("featured") === "on",
      seoTitle: s(formData, "seoTitle") || null,
      seoDescription: s(formData, "seoDescription") || null,
      updatedAt: new Date(),
    })
    .where(eq(projects.id, id));
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath(`/projects/${slug}`);
  revalidatePath("/admin/projects");
  return { success: "Project saved successfully." };
}

export async function deleteProjectAction(formData: FormData) {
  await requireAdmin();
  const id = s(formData, "id");
  if (!id) return;
  const imgs = await db.select().from(projectImages).where(eq(projectImages.projectId, id));
  const proj = await db.select().from(projects).where(eq(projects.id, id)).limit(1);
  for (const img of imgs) await deleteUploadedFile(img.imageUrl);
  if (proj[0]?.coverImageUrl) await deleteUploadedFile(proj[0].coverImageUrl);
  await db.delete(projects).where(eq(projects.id, id));
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/admin/projects");
  redirect("/admin/projects");
}

export async function addProjectImageAction(_: any, formData: FormData) {
  await requireAdmin();
  const projectId = s(formData, "projectId");
  const imageUrl = s(formData, "imageUrl");
  if (!projectId || !imageUrl) return { error: "Missing image data." };
  const existing = await db.select().from(projectImages).where(eq(projectImages.projectId, projectId));
  const displayOrder = existing.length;
  await db.insert(projectImages).values({ projectId, imageUrl, displayOrder, altText: s(formData, "altText") });
  revalidatePath("/admin/projects");
  return { success: "Image added." };
}

export async function deleteProjectImageAction(formData: FormData) {
  await requireAdmin();
  const id = s(formData, "id");
  const projectId = s(formData, "projectId");
  if (!id) return;
  const rows = await db.select().from(projectImages).where(eq(projectImages.id, id)).limit(1);
  if (rows[0]) {
    await deleteUploadedFile(rows[0].imageUrl);
    await db.delete(projectImages).where(eq(projectImages.id, id));
  }
  revalidatePath(`/admin/projects/${projectId}/edit`);
  revalidatePath("/projects");
}

export async function moveProjectImageAction(formData: FormData) {
  await requireAdmin();
  const id = s(formData, "id");
  const projectId = s(formData, "projectId");
  const dir = s(formData, "dir"); // up or down
  const imgs = await db.select().from(projectImages).where(eq(projectImages.projectId, projectId)).orderBy(projectImages.displayOrder);
  const idx = imgs.findIndex((i) => i.id === id);
  if (idx === -1) return;
  const swapIdx = dir === "up" ? idx - 1 : idx + 1;
  if (swapIdx < 0 || swapIdx >= imgs.length) return;
  const a = imgs[idx], b = imgs[swapIdx];
  await db.update(projectImages).set({ displayOrder: b.displayOrder }).where(eq(projectImages.id, a.id));
  await db.update(projectImages).set({ displayOrder: a.displayOrder }).where(eq(projectImages.id, b.id));
  revalidatePath(`/admin/projects/${projectId}/edit`);
}

export async function setCoverImageAction(formData: FormData) {
  await requireAdmin();
  const projectId = s(formData, "projectId");
  const imageUrl = s(formData, "imageUrl");
  if (!projectId) return;
  await db.update(projects).set({ coverImageUrl: imageUrl || null, updatedAt: new Date() }).where(eq(projects.id, projectId));
  revalidatePath(`/admin/projects/${projectId}/edit`);
  revalidatePath("/projects");
  revalidatePath("/");
}
