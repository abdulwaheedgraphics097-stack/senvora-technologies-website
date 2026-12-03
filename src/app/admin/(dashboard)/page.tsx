import Link from "next/link";
import { getDashboardStats } from "@/lib/site";
import { FolderKanban, CheckCircle, FileEdit, Briefcase, MessageSquare, Plus } from "lucide-react";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const stats = await getDashboardStats();
  const cards = [
    { label: "Total Projects", value: stats.totalProjects, icon: FolderKanban, href: "/admin/projects" },
    { label: "Published", value: stats.publishedProjects, icon: CheckCircle, href: "/admin/projects" },
    { label: "Drafts", value: stats.draftProjects, icon: FileEdit, href: "/admin/projects" },
    { label: "Services", value: stats.totalServices, icon: Briefcase, href: "/admin/services" },
    { label: "New Inquiries", value: stats.newInquiries, icon: MessageSquare, href: "/admin/inquiries" },
  ];
  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-brand-navy">Dashboard Overview</h1>
          <p className="mt-1 text-sm text-slate-600">Manage your website content, projects, and inquiries.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/projects/new" className="inline-flex items-center gap-2 rounded-full bg-brand-cyan px-4 py-2 text-sm font-medium text-brand-navy hover:bg-brand-cyan-dark"><Plus className="h-4 w-4" /> Add Project</Link>
          <Link href="/admin/services" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-brand-navy hover:border-brand-cyan">Manage Services</Link>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Link key={c.label} href={c.href} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{c.label}</p>
                <Icon className="h-5 w-5 text-brand-cyan" />
              </div>
              <p className="mt-2 text-3xl font-semibold text-brand-navy">{c.value}</p>
            </Link>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-brand-navy">Recent Project Updates</h2>
          {stats.recentProjects.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">No projects yet. Create your first project to showcase your work.</p>
          ) : (
            <ul className="mt-4 divide-y divide-slate-100">
              {stats.recentProjects.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-4 py-3">
                  <div>
                    <p className="font-medium text-brand-navy">{p.title}</p>
                    <p className="text-xs text-slate-500">{p.status === "published" ? "Published" : "Draft"} · Updated {formatDate(p.updatedAt)}</p>
                  </div>
                  <Link href={`/admin/projects/${p.id}/edit`} className="text-sm font-medium text-brand-cyan hover:underline">Edit</Link>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-brand-navy">Quick Actions</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <QuickLink href="/admin/projects/new" title="Add New Project" desc="Create and publish a portfolio project" />
            <QuickLink href="/admin/services" title="Edit Services" desc="Update service details and visibility" />
            <QuickLink href="/admin/content" title="Edit Website Content" desc="Update homepage, about, and CTAs" />
            <QuickLink href="/admin/inquiries" title="View Inquiries" desc="Read and manage contact messages" />
            <QuickLink href="/admin/settings" title="Site Settings" desc="Contact info, SEO, logo, and profile" />
          </div>
        </div>
      </div>
    </div>
  );
}

function QuickLink({ href, title, desc }: { href: string; title: string; desc: string }) {
  return (
    <Link href={href} className="rounded-xl border border-slate-100 p-4 transition hover:border-cyan-100 hover:bg-brand-light">
      <p className="font-medium text-brand-navy">{title}</p>
      <p className="mt-1 text-xs text-slate-500">{desc}</p>
    </Link>
  );
}
