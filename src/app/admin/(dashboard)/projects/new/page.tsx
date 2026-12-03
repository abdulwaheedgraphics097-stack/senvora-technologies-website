import { getCategories } from "@/lib/site";
import { ProjectForm } from "../project-form";

export const dynamic = "force-dynamic";

export default async function NewProjectPage() {
  const categories = await getCategories();
  return (
    <div>
      <h1 className="text-2xl font-semibold text-brand-navy">Add New Project</h1>
      <p className="mt-1 text-sm text-slate-600">Create a new portfolio project. You can add gallery images after saving.</p>
      <div className="mt-6">
        <ProjectForm categories={categories} />
      </div>
    </div>
  );
}
