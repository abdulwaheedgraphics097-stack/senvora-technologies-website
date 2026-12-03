"use client";

import { useActionState, useState } from "react";
import { saveServiceAction, deleteServiceAction } from "./actions";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";

type Service = {
  id: string; slug: string; title: string; shortDescription: string; description: string;
  features: string[]; icon: string; imageUrl: string | null; displayOrder: number;
  published: boolean; seoTitle: string | null; seoDescription: string | null;
};

export function ServiceEditor({ service }: { service?: Service }) {
  const [state, action, pending] = useActionState(saveServiceAction, null as any);
  const [imageUrl, setImageUrl] = useState(service?.imageUrl || "");
  const [uploading, setUploading] = useState(false);
  const [open, setOpen] = useState(!service);

  async function upload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "services");
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      setImageUrl(data.url);
    } catch (err: any) { alert(err.message); } finally { setUploading(false); }
  }

  return (
    <div className="rounded-2xl border border-slate-100 bg-white shadow-sm">
      <button type="button" onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between p-5 text-left">
        <div>
          <p className="font-semibold text-brand-navy">{service ? service.title : "+ Add New Service"}</p>
          {service && <p className="text-xs text-slate-500">/{service.slug} · order {service.displayOrder} · {service.published ? "Published" : "Hidden"}</p>}
        </div>
        <span className="text-sm text-brand-cyan">{open ? "Collapse" : "Edit"}</span>
      </button>
      {open && (
        <div className="border-t border-slate-100 p-5">
          <form action={action} className="space-y-4">
            {service && <input type="hidden" name="id" value={service.id} />}
            <input type="hidden" name="imageUrl" value={imageUrl} />
            <div className="grid gap-4 md:grid-cols-2">
              <div><Label>Title *</Label><Input name="title" required defaultValue={service?.title || ""} /></div>
              <div><Label>Slug</Label><Input name="slug" defaultValue={service?.slug || ""} /></div>
              <div><Label>Icon (Lucide name)</Label><Input name="icon" defaultValue={service?.icon || "Shield"} placeholder="e.g. ShieldCheck, Globe" /></div>
              <div><Label>Display Order</Label><Input name="displayOrder" type="number" defaultValue={service?.displayOrder ?? 0} /></div>
            </div>
            <div><Label>Short Description</Label><Textarea name="shortDescription" rows={2} defaultValue={service?.shortDescription || ""} /></div>
            <div><Label>Full Description</Label><Textarea name="description" rows={4} defaultValue={service?.description || ""} /></div>
            <div><Label>Features (one per line)</Label><Textarea name="features" rows={5} defaultValue={(service?.features || []).join("\n")} /></div>
            <div className="grid gap-4 md:grid-cols-2">
              <div><Label>SEO Title</Label><Input name="seoTitle" defaultValue={service?.seoTitle || ""} /></div>
              <div><Label>SEO Description</Label><Input name="seoDescription" defaultValue={service?.seoDescription || ""} /></div>
            </div>
            <div>
              <Label>Service Image</Label>
              <div className="mt-2 flex items-center gap-3">
                {imageUrl ? <img src={imageUrl} alt="" className="h-20 w-32 rounded-lg border object-cover" /> : <div className="flex h-20 w-32 items-center justify-center rounded-lg border border-dashed text-xs text-slate-400">No image</div>}
                <div className="space-y-2">
                  <Input type="file" accept="image/jpeg,image/png,image/webp" onChange={upload} disabled={uploading} />
                  {imageUrl && <button type="button" onClick={() => setImageUrl("")} className="text-sm text-red-600 hover:underline">Remove</button>}
                </div>
              </div>
            </div>
            <label className="flex items-center gap-2 text-sm font-medium text-brand-navy">
              <input type="checkbox" name="published" defaultChecked={service ? service.published : true} className="h-4 w-4 rounded border-slate-300 text-brand-cyan" />
              Published (visible on website)
            </label>
            {state?.error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{state.error}</p>}
            {state?.success && <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">{state.success}</p>}
            <div className="flex flex-wrap gap-2">
              <Button type="submit" disabled={pending}>{pending ? "Saving..." : "Save Service"}</Button>
            </div>
          </form>
          {service && (
            <form action={deleteServiceAction} className="mt-4 border-t border-slate-100 pt-4">
              <input type="hidden" name="id" value={service.id} />
              <button type="submit" className="text-sm text-red-600 hover:underline">Delete this service</button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
