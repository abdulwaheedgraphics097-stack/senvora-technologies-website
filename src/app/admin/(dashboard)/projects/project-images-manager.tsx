"use client";

import { useState } from "react";
import { addProjectImageAction, deleteProjectImageAction, moveProjectImageAction, setCoverImageAction } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Upload, Trash2, ArrowUp, ArrowDown, Star } from "lucide-react";

type Img = { id: string; imageUrl: string; altText: string; displayOrder: number };

export function ProjectImagesManager({ projectId, images, coverImageUrl }: { projectId: string; images: Img[]; coverImageUrl: string | null }) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState<string | null>(null);

  async function onUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setUploading(true);
    try {
      for (let i = 0; i < files.length; i++) {
        setProgress(`Uploading ${i + 1}/${files.length}...`);
        const fd = new FormData();
        fd.append("file", files[i]);
        fd.append("folder", "projects");
        const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Upload failed");
        const fd2 = new FormData();
        fd2.append("projectId", projectId);
        fd2.append("imageUrl", data.url);
        await addProjectImageAction(null, fd2);
      }
      setProgress(null);
      window.location.reload();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-brand-navy">Project Gallery</h2>
          <p className="text-sm text-slate-600">Upload, reorder, delete, and set a cover image.</p>
        </div>
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand-navy px-4 py-2 text-sm font-medium text-white hover:bg-slate-800">
          <Upload className="h-4 w-4" /> {uploading ? progress || "Uploading..." : "Upload Images"}
          <input type="file" multiple accept="image/jpeg,image/png,image/webp" className="hidden" onChange={onUpload} disabled={uploading} />
        </label>
      </div>

      {images.length === 0 ? (
        <p className="mt-6 text-sm text-slate-500">No gallery images yet. Upload images to showcase this project.</p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((img, idx) => (
            <div key={img.id} className="overflow-hidden rounded-xl border border-slate-200">
              <div className="relative aspect-[4/3] bg-slate-100">
                <img src={img.imageUrl} alt={img.altText || "Project image"} className="h-full w-full object-cover" />
                {coverImageUrl === img.imageUrl && (
                  <span className="absolute left-2 top-2 rounded-full bg-brand-cyan px-2 py-0.5 text-xs font-medium text-brand-navy">Cover</span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-1 p-2">
                <form action={setCoverImageAction}>
                  <input type="hidden" name="projectId" value={projectId} />
                  <input type="hidden" name="imageUrl" value={img.imageUrl} />
                  <button type="submit" className="rounded-lg p-2 text-slate-500 hover:bg-cyan-50 hover:text-brand-cyan" title="Set as cover"><Star className="h-4 w-4" /></button>
                </form>
                <form action={moveProjectImageAction}>
                  <input type="hidden" name="id" value={img.id} />
                  <input type="hidden" name="projectId" value={projectId} />
                  <input type="hidden" name="dir" value="up" />
                  <button type="submit" disabled={idx === 0} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-30" title="Move up"><ArrowUp className="h-4 w-4" /></button>
                </form>
                <form action={moveProjectImageAction}>
                  <input type="hidden" name="id" value={img.id} />
                  <input type="hidden" name="projectId" value={projectId} />
                  <input type="hidden" name="dir" value="down" />
                  <button type="submit" disabled={idx === images.length - 1} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-30" title="Move down"><ArrowDown className="h-4 w-4" /></button>
                </form>
                <form action={deleteProjectImageAction} className="ml-auto">
                  <input type="hidden" name="id" value={img.id} />
                  <input type="hidden" name="projectId" value={projectId} />
                  <button type="submit" className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600" title="Delete"><Trash2 className="h-4 w-4" /></button>
                </form>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
