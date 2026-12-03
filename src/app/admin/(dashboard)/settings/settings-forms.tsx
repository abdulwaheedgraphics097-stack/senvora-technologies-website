"use client";

import { useActionState, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { changeEmailAction, changePasswordAction, saveSiteSettingsAction } from "./actions";

function Card({ title, desc, children }: { title: string; desc?: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-brand-navy">{title}</h2>
      {desc && <p className="mt-1 text-sm text-slate-500">{desc}</p>}
      <div className="mt-4">{children}</div>
    </div>
  );
}
function Msg({ state }: { state: any }) {
  if (!state) return null;
  if (state.error) return <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{state.error}</p>;
  if (state.success) return <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">{state.success}</p>;
  return null;
}

export function SettingsForms({ settings, adminEmail }: { settings: any; adminEmail: string }) {
  const [siteS, siteA, siteP] = useActionState(saveSiteSettingsAction, null);
  const [pwS, pwA, pwP] = useActionState(changePasswordAction, null);
  const [emS, emA, emP] = useActionState(changeEmailAction, null);
  const [logoUrl, setLogoUrl] = useState(settings.logoUrl || "/logo.svg");
  const [faviconUrl, setFaviconUrl] = useState(settings.faviconUrl || "/logo.svg");
  const [ogImage, setOgImage] = useState(settings.seoDefaults?.ogImage || "");
  const socials = settings.socialLinks || {};

  function upload(setter: (v: string) => void, folder: "site" | "services" | "projects" = "site") {
    return async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", folder);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) return alert(data.error || "Upload failed");
      setter(data.url);
    };
  }

  return (
    <div className="space-y-6">
      <Card title="Site & Contact Information" desc="Company details, contact info, branding, and social links.">
        <form action={siteA} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div><Label>Company Name</Label><Input name="companyName" defaultValue={settings.companyName} /></div>
            <div><Label>Tagline</Label><Input name="tagline" defaultValue={settings.tagline} /></div>
            <div><Label>Email</Label><Input name="email" type="email" defaultValue={settings.email} /></div>
            <div><Label>Phone</Label><Input name="phone" defaultValue={settings.phone} /></div>
            <div><Label>WhatsApp Number</Label><Input name="whatsapp" defaultValue={settings.whatsapp || ""} /></div>
            <div><Label>Company Address</Label><Input name="address" defaultValue={settings.address || ""} /></div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div><Label>Facebook URL</Label><Input name="social_facebook" defaultValue={socials.facebook || ""} /></div>
            <div><Label>Twitter/X URL</Label><Input name="social_twitter" defaultValue={socials.twitter || ""} /></div>
            <div><Label>LinkedIn URL</Label><Input name="social_linkedin" defaultValue={socials.linkedin || ""} /></div>
            <div><Label>Instagram URL</Label><Input name="social_instagram" defaultValue={socials.instagram || ""} /></div>
            <div><Label>YouTube URL</Label><Input name="social_youtube" defaultValue={socials.youtube || ""} /></div>
            <div><Label>GitHub URL</Label><Input name="social_github" defaultValue={socials.github || ""} /></div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <Label>Logo</Label>
              <input type="hidden" name="logoUrl" value={logoUrl} />
              <div className="mt-2 flex items-center gap-3">
                <img src={logoUrl} alt="Logo" className="h-12 w-auto rounded bg-slate-900 p-1" />
                <Input type="file" accept="image/jpeg,image/png,image/webp,image/svg+xml" onChange={upload(setLogoUrl)} />
              </div>
            </div>
            <div>
              <Label>Favicon</Label>
              <input type="hidden" name="faviconUrl" value={faviconUrl} />
              <div className="mt-2 flex items-center gap-3">
                <img src={faviconUrl} alt="Favicon" className="h-10 w-10 rounded bg-slate-900 p-1" />
                <Input type="file" accept="image/jpeg,image/png,image/webp,image/svg+xml" onChange={upload(setFaviconUrl)} />
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-4">
            <h3 className="font-medium text-brand-navy">SEO Settings</h3>
            <div className="mt-3 grid gap-4 md:grid-cols-2">
              <div><Label>Default SEO Title</Label><Input name="seoTitle" defaultValue={settings.seoDefaults?.title || ""} /></div>
              <div><Label>Default SEO Description</Label><Input name="seoDescription" defaultValue={settings.seoDefaults?.description || ""} /></div>
            </div>
            <div className="mt-3">
              <Label>Default OG Image</Label>
              <input type="hidden" name="ogImage" value={ogImage} />
              <div className="mt-2 flex items-center gap-3">
                {ogImage ? <img src={ogImage} alt="OG" className="h-16 w-28 rounded border object-cover" /> : <div className="h-16 w-28 rounded border border-dashed" />}
                <Input type="file" accept="image/jpeg,image/png,image/webp" onChange={upload(setOgImage)} />
              </div>
            </div>
          </div>

          <Msg state={siteS} />
          <Button type="submit" disabled={siteP}>{siteP ? "Saving..." : "Save Settings"}</Button>
        </form>
      </Card>

      <Card title="Admin Profile" desc="Update your admin email address.">
        <form action={emA} className="space-y-4 max-w-md">
          <div><Label>Admin Email</Label><Input name="email" type="email" defaultValue={adminEmail} required /></div>
          <Msg state={emS} />
          <Button type="submit" disabled={emP}>{emP ? "Updating..." : "Update Email"}</Button>
        </form>
      </Card>

      <Card title="Change Password" desc="Update your admin password.">
        <form action={pwA} className="space-y-4 max-w-md">
          <div><Label>Current Password</Label><Input name="currentPassword" type="password" required /></div>
          <div><Label>New Password</Label><Input name="newPassword" type="password" required minLength={8} /></div>
          <div><Label>Confirm New Password</Label><Input name="confirmPassword" type="password" required minLength={8} /></div>
          <Msg state={pwS} />
          <Button type="submit" disabled={pwP}>{pwP ? "Updating..." : "Change Password"}</Button>
        </form>
      </Card>
    </div>
  );
}
