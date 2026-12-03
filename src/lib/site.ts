import { db } from "@/db";
import {
  adminUsers,
  inquiries,
  pageContent,
  projectCategories,
  projects,
  services,
  siteSettings,
} from "@/db/schema";
import { defaultCategories, defaultPageContent, defaultServices } from "./defaults";
import { and, asc, count, desc, eq } from "drizzle-orm";

let seedPromise: Promise<void> | null = null;

async function seed() {
  // Ensure settings row
  const existingSettings = await db.select().from(siteSettings).where(eq(siteSettings.id, 1)).limit(1);
  if (existingSettings.length === 0) {
    await db.insert(siteSettings).values({ id: 1 }).onConflictDoNothing();
  }

  // Ensure categories
  const catCount = await db.select({ value: count() }).from(projectCategories);
  if ((catCount[0]?.value ?? 0) === 0) {
    await db.insert(projectCategories).values(defaultCategories).onConflictDoNothing();
  }

  // Ensure services
  const svcCount = await db.select({ value: count() }).from(services);
  if ((svcCount[0]?.value ?? 0) === 0) {
    await db.insert(services).values(defaultServices).onConflictDoNothing();
  }

  // Ensure page content
  for (const [key, value] of Object.entries(defaultPageContent)) {
    const existing = await db.select().from(pageContent).where(eq(pageContent.key, key)).limit(1);
    if (existing.length === 0) {
      await db.insert(pageContent).values({ key, value }).onConflictDoNothing();
    }
  }

  // Bootstrap admin from env if provided and no admin exists
  const adminCount = await db.select({ value: count() }).from(adminUsers);
  if ((adminCount[0]?.value ?? 0) === 0) {
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;
    if (email && password) {
      const { hashPassword } = await import("./auth");
      const passwordHash = await hashPassword(password);
      await db.insert(adminUsers).values({ email: email.toLowerCase(), passwordHash }).onConflictDoNothing();
    }
  }
}

export async function ensureSeeded() {
  try {
    if (!seedPromise) {
      seedPromise = seed().catch((e) => {
        seedPromise = null;
        throw e;
      });
    }
    await seedPromise;
  } catch (e) {
    // Tables may not exist yet during initial setup; ignore so build can proceed
    console.error("ensureSeeded error", e);
  }
}

export async function getSiteSettings() {
  await ensureSeeded();
  const rows = await db.select().from(siteSettings).where(eq(siteSettings.id, 1)).limit(1);
  return rows[0] ?? {
    id: 1,
    companyName: "SENVORA Technologies",
    tagline: "Secure. Build. Innovate.",
    email: "sajidtiger76@gmail.com",
    phone: "03459180218",
    whatsapp: "",
    address: "",
    socialLinks: {} as Record<string, string>,
    seoDefaults: {} as { title?: string; description?: string; ogImage?: string },
    logoUrl: "https://res.cloudinary.com/aznpcrnw/image/upload/v1796318544/WhatsApp_Image_2026-12-03_at_10.15.32_PM.jpg",
    faviconUrl: "/logo.svg",
    footerDescription: "SENVORA Technologies delivers modern cybersecurity and software development solutions designed to help businesses operate securely, efficiently, and confidently in the digital world.",
    updatedAt: new Date(),
  };
}

export async function getPageContent<T extends Record<string, unknown>>(key: string, fallback: T): Promise<T> {
  await ensureSeeded();
  const rows = await db.select().from(pageContent).where(eq(pageContent.key, key)).limit(1);
  if (rows.length === 0) return fallback;
  return { ...fallback, ...(rows[0].value as T) };
}

export async function getPublishedServices() {
  await ensureSeeded();
  return db.select().from(services).where(eq(services.published, true)).orderBy(asc(services.displayOrder), asc(services.title));
}

export async function getAllServices() {
  await ensureSeeded();
  return db.select().from(services).orderBy(asc(services.displayOrder), asc(services.title));
}

export async function getServiceBySlug(slug: string) {
  await ensureSeeded();
  const rows = await db.select().from(services).where(eq(services.slug, slug)).limit(1);
  return rows[0] ?? null;
}

export async function getCategories() {
  await ensureSeeded();
  return db.select().from(projectCategories).orderBy(asc(projectCategories.displayOrder));
}

export async function getPublishedProjects(limit?: number) {
  await ensureSeeded();
  const q = db
    .select({
      project: projects,
      category: projectCategories,
    })
    .from(projects)
    .leftJoin(projectCategories, eq(projects.categoryId, projectCategories.id))
    .where(eq(projects.status, "published"))
    .orderBy(desc(projects.featured), desc(projects.projectDate), desc(projects.createdAt));
  const rows = limit ? await q.limit(limit) : await q;
  return rows;
}

export async function getFeaturedProjects(limit = 6) {
  await ensureSeeded();
  return db
    .select({ project: projects, category: projectCategories })
    .from(projects)
    .leftJoin(projectCategories, eq(projects.categoryId, projectCategories.id))
    .where(eq(projects.status, "published"))
    .orderBy(desc(projects.featured), desc(projects.projectDate), desc(projects.createdAt))
    .limit(limit);
}

export async function getProjectBySlug(slug: string) {
  await ensureSeeded();
  const rows = await db
    .select({ project: projects, category: projectCategories })
    .from(projects)
    .leftJoin(projectCategories, eq(projects.categoryId, projectCategories.id))
    .where(eq(projects.slug, slug))
    .limit(1);
  return rows[0] ?? null;
}

export async function getPublishedProjectWithImages(slug: string) {
  await ensureSeeded();
  const row = await getProjectBySlug(slug);
  if (!row || row.project.status !== "published") return null;
  const { projectImages } = await import("@/db/schema");
  const imgs = await db
    .select()
    .from(projectImages)
    .where(eq(projectImages.projectId, row.project.id))
    .orderBy(asc(projectImages.displayOrder));
  return { ...row, images: imgs };
}

export async function getRelatedProjects(categoryId: string | null, excludeId: string, limit = 3) {
  if (!categoryId) return [];
  const rows = await db
    .select({ project: projects, category: projectCategories })
    .from(projects)
    .leftJoin(projectCategories, eq(projects.categoryId, projectCategories.id))
    .where(and(eq(projects.status, "published"), eq(projects.categoryId, categoryId)))
    .orderBy(desc(projects.projectDate))
    .limit(limit + 1);
  return rows.filter((r) => r.project.id !== excludeId).slice(0, limit);
}

export async function getDashboardStats() {
  await ensureSeeded();
  const [totalProjects, publishedProjects, draftProjects, totalServices, recent, inq] = await Promise.all([
    db.select({ value: count() }).from(projects),
    db.select({ value: count() }).from(projects).where(eq(projects.status, "published")),
    db.select({ value: count() }).from(projects).where(eq(projects.status, "draft")),
    db.select({ value: count() }).from(services),
    db.select().from(projects).orderBy(desc(projects.updatedAt)).limit(5),
    db.select({ value: count() }).from(inquiries).where(eq(inquiries.status, "new")),
  ]);
  return {
    totalProjects: totalProjects[0]?.value ?? 0,
    publishedProjects: publishedProjects[0]?.value ?? 0,
    draftProjects: draftProjects[0]?.value ?? 0,
    totalServices: totalServices[0]?.value ?? 0,
    newInquiries: inq[0]?.value ?? 0,
    recentProjects: recent,
  };
}

export async function hasAdminUser() {
  try {
    const c = await db.select({ value: count() }).from(adminUsers);
    return (c[0]?.value ?? 0) > 0;
  } catch {
    return false;
  }
}
