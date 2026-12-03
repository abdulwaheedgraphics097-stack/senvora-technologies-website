"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  FolderKanban,
  Briefcase,
  FileText,
  MessageSquare,
  Settings,
  LogOut,
  Menu,
  X,
  Globe,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { logoutAction } from "@/app/admin/actions";

const items = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
  { href: "/admin/services", label: "Services", icon: Briefcase },
  { href: "/admin/content", label: "Content", icon: FileText },
  { href: "/admin/inquiries", label: "Inquiries", icon: MessageSquare },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminSidebar({ adminEmail }: { adminEmail: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const nav = (
    <div className="flex h-full flex-col bg-brand-navy text-slate-200">
      <div className="flex items-center gap-3 border-b border-slate-800 px-5 py-5">
        <img src="/logo-mark.svg" alt="SENVORA" className="h-8 w-auto" />
        <div>
          <p className="text-sm font-semibold text-white">SENVORA</p>
          <p className="text-[10px] uppercase tracking-wider text-slate-400">Admin Panel</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 px-3 py-4">
        {items.map((item) => {
          const Icon = item.icon;
          const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
                active ? "bg-white/10 text-brand-cyan" : "text-slate-300 hover:bg-white/5 hover:text-white"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white"
        >
          <Globe className="h-4 w-4" /> View Website
        </Link>
      </nav>
      <div className="border-t border-slate-800 p-4">
        <p className="truncate text-xs text-slate-400">{adminEmail}</p>
        <form action={logoutAction} className="mt-3">
          <button type="submit" className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white">
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <>
      <div className="fixed inset-y-0 left-0 z-40 hidden w-64 lg:block">{nav}</div>
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
        <button onClick={() => setOpen(true)} className="rounded-lg p-2 hover:bg-slate-100"><Menu className="h-5 w-5" /></button>
        <span className="text-sm font-semibold text-brand-navy">SENVORA Admin</span>
        <Link href="/" className="rounded-lg p-2 hover:bg-slate-100"><Globe className="h-5 w-5" /></Link>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-72 max-w-[85%]">
            <button onClick={() => setOpen(false)} className="absolute right-3 top-3 rounded-lg p-1 text-slate-300 hover:bg-white/10"><X className="h-5 w-5" /></button>
            {nav}
          </div>
        </div>
      )}
    </>
  );
}
