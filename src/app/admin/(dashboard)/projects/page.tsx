import Link from "next/link";
import { db } from "@/db";
import { projects, projectCategories } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { formatDate } from "@/lib/utils";
import { deleteProjectAction } from "./actions";
import { Plus, Pencil, Trash2, ExternalLink } from "lucide-react";
import { ConfirmSubmitButton } from "@/components/admin/confirm-submit-button";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  const rows = await db
    .select({ project: projects, category: projectCategories })
    .from(projects)
    .leftJoin(projectCategories, eq(projects.categoryId, projectCategories.id))
    .orderBy(desc(projects.updatedAt));

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-brand-navy">Projects</h1>
          <p className="mt-1 text-sm text-slate-600">Add, edit, publish, and manage portfolio projects.</p>
        </div>
        <Link href="/admin/projects/new" className="inline-flex items-center gap-2 rounded-full bg-brand-cyan px-4 py-2 text-sm font-medium text-brand-navy hover:bg-brand-cyan-dark">
          <Plus className="h-4 w-4" /> Add New Project
        </Link>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        {rows.length === 0 ? (
          <div className="p-10 text-center text-slate-500">No projects yet. Create your first project.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-4 py-3 font-medium">Project</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map(({ project, category }) => (
                  <tr key={project.id} className="hover:bg-slate-50/50">
                    <td className="px-4 py-3">
                      <p className="font-medium text-brand-navy">{project.title}</p>
                      <p className="text-xs text-slate-500">/{project.slug}{project.featured ? " · Featured" : ""}</p>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{category?.name || "—"}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${project.status === "published" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                        {project.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{formatDate(project.projectDate || project.updatedAt)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        {project.status === "published" && (
                          <Link href={`/projects/${project.slug}`} target="_blank" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-brand-cyan" title="View"><ExternalLink className="h-4 w-4" /></Link>
                        )}
                        <Link href={`/admin/projects/${project.id}/edit`} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-brand-cyan" title="Edit"><Pencil className="h-4 w-4" /></Link>
                        <form action={deleteProjectAction}>
                          <input type="hidden" name="id" value={project.id} />
                          <ConfirmSubmitButton type="submit" message="Delete this project? This cannot be undone." className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600" title="Delete"><Trash2 className="h-4 w-4" /></ConfirmSubmitButton>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
