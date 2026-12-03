"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import {
  saveAboutAction,
  saveCtaAction,
  saveFooterAction,
  saveHeroAction,
  saveProcessAction,
  saveTrustAction,
  saveWhyChooseAction,
} from "./actions";

function FormCard({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"><h2 className="text-lg font-semibold text-brand-navy">{title}</h2><div className="mt-4">{children}</div></div>;
}
function Msg({ state }: { state: any }) {
  if (!state) return null;
  if (state.error) return <p className="mt-2 rounded-lg bg-red-50 p-3 text-sm text-red-700">{state.error}</p>;
  if (state.success) return <p className="mt-2 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">{state.success}</p>;
  return null;
}

export function ContentForms({ hero, about, whyChoose, process, finalCta, trust, footerDescription }: any) {
  const [heroS, heroA, heroP] = useActionState(saveHeroAction, null);
  const [aboutS, aboutA, aboutP] = useActionState(saveAboutAction, null);
  const [whyS, whyA, whyP] = useActionState(saveWhyChooseAction, null);
  const [procS, procA, procP] = useActionState(saveProcessAction, null);
  const [ctaS, ctaA, ctaP] = useActionState(saveCtaAction, null);
  const [trustS, trustA, trustP] = useActionState(saveTrustAction, null);
  const [footS, footA, footP] = useActionState(saveFooterAction, null);

  const whyItems = (whyChoose.items || []) as { title: string; description: string }[];
  const procSteps = (process.steps || []) as { title: string; description: string }[];
  const trustItems = (trust.items || []) as { title: string; description: string }[];

  return (
    <div className="space-y-6">
      <FormCard title="Homepage Hero">
        <form action={heroA} className="space-y-4">
          <div><Label>Headline</Label><Input name="headline" defaultValue={hero.headline} /></div>
          <div><Label>Supporting Text</Label><Textarea name="subheadline" rows={3} defaultValue={hero.subheadline} /></div>
          <div className="grid gap-4 md:grid-cols-2">
            <div><Label>Primary CTA Text</Label><Input name="primaryCtaText" defaultValue={hero.primaryCtaText} /></div>
            <div><Label>Primary CTA Link</Label><Input name="primaryCtaHref" defaultValue={hero.primaryCtaHref} /></div>
            <div><Label>Secondary CTA Text</Label><Input name="secondaryCtaText" defaultValue={hero.secondaryCtaText} /></div>
            <div><Label>Secondary CTA Link</Label><Input name="secondaryCtaHref" defaultValue={hero.secondaryCtaHref} /></div>
          </div>
          <Msg state={heroS} /><Button type="submit" disabled={heroP}>{heroP ? "Saving..." : "Save Hero"}</Button>
        </form>
      </FormCard>

      <FormCard title="Trust & Expertise Section">
        <form action={trustA} className="space-y-4">
          <div><Label>Headline</Label><Input name="headline" defaultValue={trust.headline} /></div>
          <div><Label>Item Titles (one per line, 3 items)</Label><Textarea name="titles" rows={3} defaultValue={trustItems.map(i=>i.title).join("\n")} /></div>
          <div><Label>Item Descriptions (separate items with a line containing only ---)</Label><Textarea name="descriptions" rows={6} defaultValue={trustItems.map(i=>i.description).join("\n---\n")} /></div>
          <Msg state={trustS} /><Button type="submit" disabled={trustP}>{trustP ? "Saving..." : "Save Trust Section"}</Button>
        </form>
      </FormCard>

      <FormCard title="About Us Content">
        <form action={aboutA} className="space-y-4">
          <div><Label>Company Introduction</Label><Textarea name="intro" rows={3} defaultValue={about.intro} /></div>
          <div><Label>Mission</Label><Textarea name="mission" rows={2} defaultValue={about.mission} /></div>
          <div><Label>Vision</Label><Textarea name="vision" rows={2} defaultValue={about.vision} /></div>
          <div><Label>Values (one per line)</Label><Textarea name="values" rows={5} defaultValue={(about.values||[]).join("\n")} /></div>
          <div><Label>Expertise (one per line)</Label><Textarea name="expertise" rows={4} defaultValue={(about.expertise||[]).join("\n")} /></div>
          <div><Label>Why Businesses Trust Us</Label><Textarea name="whyTrust" rows={3} defaultValue={about.whyTrust} /></div>
          <Msg state={aboutS} /><Button type="submit" disabled={aboutP}>{aboutP ? "Saving..." : "Save About"}</Button>
        </form>
      </FormCard>

      <FormCard title="Why Choose SENVORA">
        <form action={whyA} className="space-y-4">
          <div><Label>Headline</Label><Input name="headline" defaultValue={whyChoose.headline} /></div>
          <div><Label>Item Titles (one per line)</Label><Textarea name="titles" rows={5} defaultValue={whyItems.map(i=>i.title).join("\n")} /></div>
          <div><Label>Item Descriptions (separate with --- on its own line, same order)</Label><Textarea name="descriptions" rows={8} defaultValue={whyItems.map(i=>i.description).join("\n---\n")} /></div>
          <Msg state={whyS} /><Button type="submit" disabled={whyP}>{whyP ? "Saving..." : "Save Section"}</Button>
        </form>
      </FormCard>

      <FormCard title="Our Working Process">
        <form action={procA} className="space-y-4">
          <div><Label>Headline</Label><Input name="headline" defaultValue={process.headline} /></div>
          <div><Label>Step Titles (one per line, in order)</Label><Textarea name="titles" rows={5} defaultValue={procSteps.map(i=>i.title).join("\n")} /></div>
          <div><Label>Step Descriptions (separate with --- on its own line)</Label><Textarea name="descriptions" rows={8} defaultValue={procSteps.map(i=>i.description).join("\n---\n")} /></div>
          <Msg state={procS} /><Button type="submit" disabled={procP}>{procP ? "Saving..." : "Save Process"}</Button>
        </form>
      </FormCard>

      <FormCard title="Final CTA Section">
        <form action={ctaA} className="space-y-4">
          <div><Label>Headline</Label><Input name="headline" defaultValue={finalCta.headline} /></div>
          <div className="grid gap-4 md:grid-cols-2">
            <div><Label>Button Text</Label><Input name="buttonText" defaultValue={finalCta.buttonText} /></div>
            <div><Label>Button Link</Label><Input name="buttonHref" defaultValue={finalCta.buttonHref} /></div>
          </div>
          <Msg state={ctaS} /><Button type="submit" disabled={ctaP}>{ctaP ? "Saving..." : "Save CTA"}</Button>
        </form>
      </FormCard>

      <FormCard title="Footer Content">
        <form action={footA} className="space-y-4">
          <div><Label>Footer Description</Label><Textarea name="footerDescription" rows={3} defaultValue={footerDescription} /></div>
          <Msg state={footS} /><Button type="submit" disabled={footP}>{footP ? "Saving..." : "Save Footer"}</Button>
        </form>
      </FormCard>
    </div>
  );
}
