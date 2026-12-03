import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { getPublishedServices, getSiteSettings } from "@/lib/site";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, services] = await Promise.all([getSiteSettings(), getPublishedServices()]);
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar logoUrl={settings.logoUrl} companyName={settings.companyName} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} services={services.map((s) => ({ title: s.title, slug: s.slug }))} />
    </div>
  );
}
