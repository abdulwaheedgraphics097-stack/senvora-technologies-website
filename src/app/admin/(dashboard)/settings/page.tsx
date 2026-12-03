import { getSiteSettings } from "@/lib/site";
import { requireAdmin } from "@/lib/auth";
import { SettingsForms } from "./settings-forms";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const [settings, admin] = await Promise.all([getSiteSettings(), requireAdmin()]);
  return (
    <div>
      <h1 className="text-2xl font-semibold text-brand-navy">Settings</h1>
      <p className="mt-1 text-sm text-slate-600">Manage site information, branding, SEO, and your admin account.</p>
      <div className="mt-6">
        <SettingsForms settings={settings} adminEmail={admin.email} />
      </div>
    </div>
  );
}
