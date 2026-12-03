import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/site/container";
import { FadeIn } from "@/components/site/fade-in";
import { getPublishedServices } from "@/lib/site";
import { ServiceIcon } from "@/lib/icons";
import { ChevronRight } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore SENVORA Technologies services including cybersecurity, web development, POS systems, custom software, and mobile app security.",
};

export default async function ServicesPage() {
  const services = await getPublishedServices();
  return (
    <div className="py-16 sm:py-20">
      <Container>
        <FadeIn>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-cyan">What We Do</p>
            <h1 className="mt-2 text-4xl font-semibold text-brand-navy sm:text-5xl">Our Services</h1>
            <p className="mt-5 text-lg text-slate-600">
              End-to-end cybersecurity and software solutions designed to help your business operate securely and grow confidently.
            </p>
          </div>
        </FadeIn>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            return (
              <FadeIn key={s.id} delay={i * 0.04}>
                <div className="group flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-cyan-100 hover:shadow-lg">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-light text-brand-cyan transition group-hover:bg-cyan-50">
                    <ServiceIcon name={s.icon} className="h-6 w-6" />
                  </div>
                  <h2 className="text-xl font-semibold text-brand-navy">{s.title}</h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{s.shortDescription}</p>
                  <Link href={`/services/${s.slug}`} className="mt-5 inline-flex items-center text-sm font-medium text-brand-cyan hover:text-brand-cyan-dark">
                    View Details <ChevronRight className="ml-1 h-4 w-4" />
                  </Link>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
