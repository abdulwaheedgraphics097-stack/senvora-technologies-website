import { redirect } from "next/navigation";
import { hasAdminUser } from "@/lib/site";
import { getCurrentAdmin } from "@/lib/auth";
import { SetupForm } from "./setup-form";

export const dynamic = "force-dynamic";

export default async function AdminSetupPage() {
  const admin = await getCurrentAdmin();
  if (admin) redirect("/admin");
  const exists = await hasAdminUser();
  if (exists) redirect("/admin/login");
  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-light px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
        <div className="mb-6 text-center">
          <img src="/logo-mark.svg" alt="SENVORA" className="mx-auto h-12 w-auto" />
          <h1 className="mt-4 text-2xl font-semibold text-brand-navy">Admin Setup</h1>
          <p className="mt-1 text-sm text-slate-600">Create your administrator account to get started.</p>
        </div>
        <SetupForm />
      </div>
    </div>
  );
}
