import { notFound } from "next/navigation";
import { db } from "@/db";
import { projects, projectImages } from "@/db/schema";
import { eq, asc } from "drizzle-orm";
import { getCategories } from "@/lib/site";
import { ProjectForm } from "../../project-form";
import { ProjectImagesManager } from "../../project-images-manager";

export const dynamic = "force-dynamic";

export default async function EditProjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const { id } = await params;
  const { saved } = await searchParams;
  const [projRows, categories, images] = await Promise.all([
    db.select().from(projects).where(eq(projects.id, id)).limit(1),
    getCategories(),
    db.select().from(projectImages).where(eq(projectImages.projectId, id)).orderBy(asc(projectImages.displayOrder)),
  ]);
  const project = projRows[0];
  if (!project) notFound();
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-brand-navy">Edit Project</h1>
        <p className="mt-1 text-sm text-slate-600">Update project details, images, and publishing settings.</p>
        {saved && <p className="mt-3 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">Project saved successfully.</p>}
      </div>
      <ProjectForm categories={categories} project={project} />
      <ProjectImagesManager projectId={project.id} images={images} coverImageUrl={project.coverImageUrl} />
    </div>
  );
}
