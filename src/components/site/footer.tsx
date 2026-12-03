import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import { Container } from "./container";

type Settings = {
  companyName: string;
  tagline: string;
  email: string;
  phone: string;
  address?: string | null;
  footerDescription: string;
  socialLinks: Record<string, string>;
  logoUrl?: string | null;
};

export function Footer({ settings, services }: { settings: Settings; services: { title: string; slug: string }[] }) {
  const year = new Date().getFullYear();
  const socials = Object.entries(settings.socialLinks || {}).filter(([, v]) => v);
  return (
    <footer className="border-t border-slate-100 bg-brand-navy text-slate-300">
      <Container className="py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="mb-4 inline-flex items-center gap-3">
              <Image src={settings.logoUrl || "https://res.cloudinary.com/aznpcrnw/image/upload/v1796318544/WhatsApp_Image_2026-12-03_at_10.15.32_PM.jpg"} alt={settings.companyName} width={36} height={44} className="h-9 w-auto" />
              <div className="leading-tight">
                <span className="block text-sm font-semibold tracking-wide text-white">SENVORA</span>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-slate-400">Technologies</span>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">{settings.footerDescription}</p>
            <p className="mt-4 text-sm font-medium text-brand-cyan">{settings.tagline}</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {[
                ["Home", "/"],
                ["About Us", "/about"],
                ["Services", "/services"],
                ["Projects", "/projects"],
                ["Contact", "/contact"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="transition hover:text-brand-cyan">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Services</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="transition hover:text-brand-cyan">{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-brand-cyan" />
                <a href={`mailto:${settings.email}`} className="hover:text-brand-cyan">{settings.email}</a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 text-brand-cyan" />
                <a href={`tel:${settings.phone}`} className="hover:text-brand-cyan">{settings.phone}</a>
              </li>
              {settings.address ? (
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-brand-cyan" />
                  <span>{settings.address}</span>
                </li>
              ) : null}
            </ul>
            {socials.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {socials.map(([name, url]) => (
                  <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="rounded-full border border-slate-700 px-3 py-1 text-xs uppercase tracking-wide hover:border-brand-cyan hover:text-brand-cyan">
                    {name}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="mt-12 border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
          &copy; {year} {settings.companyName}. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
