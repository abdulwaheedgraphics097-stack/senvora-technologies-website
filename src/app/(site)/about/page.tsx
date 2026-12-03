import type { Metadata } from "next";
import { Container } from "@/components/site/container";
import { FadeIn } from "@/components/site/fade-in";
import { getPageContent } from "@/lib/site";
import { defaultPageContent } from "@/lib/defaults";
import { Target, Eye, Heart, Sparkles, ShieldCheck } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about SENVORA Technologies, our mission, vision, values, and expertise in cybersecurity and software development.",
};

export default async function AboutPage() {
  const about = await getPageContent("about", defaultPageContent.about);
  const values = (about.values as string[]) || [];
  const expertise = (about.expertise as string[]) || [];

  return (
    <div className="py-16 sm:py-20">
      <Container>
        <FadeIn>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-cyan">About SENVORA</p>
            <h1 className="mt-2 text-4xl font-semibold text-brand-navy sm:text-5xl">Secure. Build. Innovate.</h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">{String(about.intro)}</p>
          </div>
        </FadeIn>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <FadeIn>
            <div className="h-full rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-brand-cyan"><Target className="h-6 w-6" /></div>
              <h2 className="text-2xl font-semibold text-brand-navy">Our Mission</h2>
              <p className="mt-3 leading-relaxed text-slate-600">{String(about.mission)}</p>
            </div>
          </FadeIn>
          <FadeIn delay={0.05}>
            <div className="h-full rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-brand-cyan"><Eye className="h-6 w-6" /></div>
              <h2 className="text-2xl font-semibold text-brand-navy">Our Vision</h2>
              <p className="mt-3 leading-relaxed text-slate-600">{String(about.vision)}</p>
            </div>
          </FadeIn>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          <FadeIn className="lg:col-span-1">
            <div className="h-full rounded-2xl bg-brand-navy p-8 text-white">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-brand-cyan"><ShieldCheck className="h-6 w-6" /></div>
              <h2 className="text-2xl font-semibold">Why Businesses Trust Us</h2>
              <p className="mt-3 leading-relaxed text-slate-300">{String(about.whyTrust)}</p>
              <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-slate-300">We focus on delivering secure, practical, and well-engineered solutions tailored to each client&apos;s goals.</p>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.05} className="lg:col-span-1">
            <div className="h-full rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-brand-cyan"><Heart className="h-6 w-6" /></div>
              <h2 className="text-2xl font-semibold text-brand-navy">Our Values</h2>
              <ul className="mt-4 space-y-3">
                {values.map((v) => (
                  <li key={v} className="flex items-start gap-3 text-slate-600">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-brand-cyan" />
                    <span>{v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
          <FadeIn delay={0.1} className="lg:col-span-1">
            <div className="h-full rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-brand-cyan"><Sparkles className="h-6 w-6" /></div>
              <h2 className="text-2xl font-semibold text-brand-navy">Our Expertise</h2>
              <ul className="mt-4 space-y-3">
                {expertise.map((e) => (
                  <li key={e} className="flex items-start gap-3 text-slate-600">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-brand-cyan" />
                    <span>{e}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>

        <FadeIn>
          <div className="mt-16 overflow-hidden rounded-3xl border border-slate-100 bg-gradient-to-br from-brand-light to-white p-10 text-center">
            <h2 className="text-2xl font-semibold text-brand-navy">Committed to Secure, Modern Technology</h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-600">
              From cybersecurity assessments to custom software and web solutions, we help businesses operate securely, efficiently, and confidently in the digital world.
            </p>
          </div>
        </FadeIn>
      </Container>
    </div>
  );
}
