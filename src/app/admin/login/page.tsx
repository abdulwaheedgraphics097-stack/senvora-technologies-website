import { redirect } from "next/navigation";
import { getCurrentAdmin } from "@/lib/auth";
import { hasAdminUser } from "@/lib/site";
import { LoginForm } from "./login-form";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; reset?: string }>;
}) {
  const admin = await getCurrentAdmin();
  if (admin) redirect("/admin");
  const exists = await hasAdminUser();
  if (!exists) redirect("/admin/setup");
  const { next, reset } = await searchParams;
  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-light px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
        <div className="mb-6 text-center">
          <img src="/logo-mark.svg" alt="SENVORA" className="mx-auto h-12 w-auto" />
          <h1 className="mt-4 text-2xl font-semibold text-brand-navy">Admin Login</h1>
          <p className="mt-1 text-sm text-slate-600">Sign in to manage your website</p>
        </div>
        {reset && (
          <div className="mb-4 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">
            Password updated successfully. Please sign in.
          </div>
        )}
        <LoginForm nextPath={next || "/admin"} />
      </div>
    </div>
  );
}
