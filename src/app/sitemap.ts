import type { MetadataRoute } from "next";
import { getPublishedProjects, getPublishedServices } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const [services, projects] = await Promise.all([getPublishedServices(), getPublishedProjects()]);
  const staticRoutes = ["", "/about", "/services", "/projects", "/contact"].map((p) => ({
    url: `${base}${p}`,
    lastModified: new Date(),
  }));
  const serviceRoutes = services.map((s) => ({ url: `${base}/services/${s.slug}`, lastModified: s.updatedAt }));
  const projectRoutes = projects.map(({ project }) => ({ url: `${base}/projects/${project.slug}`, lastModified: project.updatedAt }));
  return [...staticRoutes, ...serviceRoutes, ...projectRoutes];
}
