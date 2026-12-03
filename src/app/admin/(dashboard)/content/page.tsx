import { getPageContent, getSiteSettings } from "@/lib/site";
import { defaultPageContent } from "@/lib/defaults";
import { ContentForms } from "./content-forms";

export const dynamic = "force-dynamic";

export default async function AdminContentPage() {
  const [hero, about, whyChoose, process, finalCta, trust, settings] = await Promise.all([
    getPageContent("hero", defaultPageContent.hero),
    getPageContent("about", defaultPageContent.about),
    getPageContent("whyChoose", defaultPageContent.whyChoose),
    getPageContent("process", defaultPageContent.process),
    getPageContent("finalCta", defaultPageContent.finalCta),
    getPageContent("trust", defaultPageContent.trust),
    getSiteSettings(),
  ]);
  return (
    <div>
      <h1 className="text-2xl font-semibold text-brand-navy">Website Content</h1>
      <p className="mt-1 text-sm text-slate-600">Edit homepage, about, trust, process, CTA, and footer content.</p>
      <div className="mt-6">
        <ContentForms
          hero={hero}
          about={about}
          whyChoose={whyChoose}
          process={process}
          finalCta={finalCta}
          trust={trust}
          footerDescription={settings.footerDescription}
        />
      </div>
    </div>
  );
}
