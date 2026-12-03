"use client";

import { useActionState, useState } from "react";
import { createProjectAction, updateProjectAction } from "./actions";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";

type Category = { id: string; name: string };
type Project = {
  id: string;
  slug: string;
  title: string;
  categoryId: string | null;
  shortDescription: string;
  overview: string;
  clientIndustry: string | null;
  problemStatement: string;
  solution: string;
  technologies: string[];
  keyFeatures: string[];
  outcome: string;
  coverImageUrl: string | null;
  videoUrl: string | null;
  projectDate: string | null;
  status: "draft" | "published";
  featured: boolean;
  seoTitle: string | null;
  seoDescription: string | null;
};

export function ProjectForm({ categories, project }: { categories: Category[]; project?: Project }) {
  const action = project ? updateProjectAction : createProjectAction;
  const [state, formAction, pending] = useActionState(action, null as any);
  const [cover, setCover] = useState(project?.coverImageUrl || "");
  const [uploading, setUploading] = useState(false);

  async function uploadCover(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "projects");
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      setCover(data.url);
    } catch (err: any) {
      alert(err.message);
    } finally {
      setUploading(false);
    }
  }

  return (
    <form action={formAction} className="space-y-6 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
      {project && <input type="hidden" name="id" value={project.id} />}
      <input type="hidden" name="coverImageUrl" value={cover} />

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <Label htmlFor="title">Project Title *</Label>
          <Input id="title" name="title" required defaultValue={project?.title || ""} />
        </div>
        <div>
          <Label htmlFor="slug">Slug</Label>
          <Input id="slug" name="slug" defaultValue={project?.slug || ""} placeholder="auto-generated if empty" />
        </div>
        <div>
          <Label htmlFor="categoryId">Category</Label>
          <select id="categoryId" name="categoryId" defaultValue={project?.categoryId || ""} className="flex h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm focus:border-brand-cyan focus:outline-none focus:ring-2 focus:ring-brand-cyan/20">
            <option value="">Uncategorized</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <Label htmlFor="projectDate">Project Date</Label>
          <Input id="projectDate" name="projectDate" type="date" defaultValue={project?.projectDate || ""} />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <Label htmlFor="status">Status</Label>
          <select id="status" name="status" defaultValue={project?.status || "draft"} className="flex h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm focus:border-brand-cyan focus:outline-none focus:ring-2 focus:ring-brand-cyan/20">
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>
        <div className="flex items-end pb-2">
          <label className="flex items-center gap-2 text-sm font-medium text-brand-navy">
            <input type="checkbox" name="featured" defaultChecked={project?.featured} className="h-4 w-4 rounded border-slate-300 text-brand-cyan focus:ring-brand-cyan" />
            Featured project
          </label>
        </div>
      </div>

      <div>
        <Label htmlFor="shortDescription">Short Description</Label>
        <Textarea id="shortDescription" name="shortDescription" rows={2} defaultValue={project?.shortDescription || ""} />
      </div>
      <div>
        <Label htmlFor="overview">Project Overview</Label>
        <Textarea id="overview" name="overview" rows={4} defaultValue={project?.overview || ""} />
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <Label htmlFor="clientIndustry">Client / Industry (optional)</Label>
          <Input id="clientIndustry" name="clientIndustry" defaultValue={project?.clientIndustry || ""} />
        </div>
        <div>
          <Label htmlFor="videoUrl">Project Video URL (optional)</Label>
          <Input id="videoUrl" name="videoUrl" defaultValue={project?.videoUrl || ""} placeholder="https://..." />
        </div>
      </div>
      <div>
        <Label htmlFor="problemStatement">Problem Statement</Label>
        <Textarea id="problemStatement" name="problemStatement" rows={3} defaultValue={project?.problemStatement || ""} />
      </div>
      <div>
        <Label htmlFor="solution">Our Solution</Label>
        <Textarea id="solution" name="solution" rows={3} defaultValue={project?.solution || ""} />
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <Label htmlFor="technologies">Technologies Used (one per line)</Label>
          <Textarea id="technologies" name="technologies" rows={4} defaultValue={(project?.technologies || []).join("\n")} />
        </div>
        <div>
          <Label htmlFor="keyFeatures">Key Features (one per line)</Label>
          <Textarea id="keyFeatures" name="keyFeatures" rows={4} defaultValue={(project?.keyFeatures || []).join("\n")} />
        </div>
      </div>
      <div>
        <Label htmlFor="outcome">Project Outcome</Label>
        <Textarea id="outcome" name="outcome" rows={3} defaultValue={project?.outcome || ""} />
      </div>

      <div className="rounded-xl border border-slate-200 p-4">
        <Label>Cover Image</Label>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
          {cover ? <img src={cover} alt="Cover" className="h-24 w-40 rounded-lg border object-cover" /> : <div className="flex h-24 w-40 items-center justify-center rounded-lg border border-dashed text-xs text-slate-400">No cover</div>}
          <div className="space-y-2">
            <Input type="file" accept="image/jpeg,image/png,image/webp" onChange={uploadCover} disabled={uploading} />
            {cover && <button type="button" onClick={() => setCover("")} className="text-sm text-red-600 hover:underline">Remove cover</button>}
            {uploading && <p className="text-xs text-slate-500">Uploading...</p>}
          </div>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <Label htmlFor="seoTitle">SEO Title</Label>
          <Input id="seoTitle" name="seoTitle" defaultValue={project?.seoTitle || ""} />
        </div>
        <div>
          <Label htmlFor="seoDescription">SEO Description</Label>
          <Input id="seoDescription" name="seoDescription" defaultValue={project?.seoDescription || ""} />
        </div>
      </div>

      {state?.error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{state.error}</p>}
      {state?.success && <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">{state.success}</p>}
      <div className="flex gap-3">
        <Button type="submit" disabled={pending}>{pending ? "Saving..." : project ? "Save Changes" : "Create Project"}</Button>
      </div>
    </form>
  );
}
