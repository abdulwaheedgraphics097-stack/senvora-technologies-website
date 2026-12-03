"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonClasses } from "@/components/ui/button";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/#process", label: "Our Process" },
  { href: "/contact", label: "Contact" },
];

export function Navbar({ logoUrl, companyName }: { logoUrl?: string | null; companyName: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image src={logoUrl || "https://res.cloudinary.com/aznpcrnw/image/upload/v1796318544/WhatsApp_Image_2026-12-03_at_10.15.32_PM.jpg"} alt={companyName} width={36} height={44} className="h-9 w-auto" />
          <div className="leading-tight">
            <span className="block text-sm font-semibold tracking-wide text-brand-navy">SENVORA</span>
            <span className="block text-[10px] uppercase tracking-[0.2em] text-slate-500">Technologies</span>
          </div>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href.replace("/#", "/"));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  active ? "text-brand-cyan" : "text-slate-600 hover:text-brand-navy hover:bg-slate-50"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden lg:block">
          <Link href="/contact" className={buttonClasses("primary", "sm")}>Get a Quote</Link>
        </div>
        <button
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-slate-100 bg-white lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-brand-navy"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)} className={cn(buttonClasses("primary", "md"), "mt-2 w-full")}>
              Get a Quote
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
