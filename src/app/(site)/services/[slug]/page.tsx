import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/site/container";
import { FadeIn } from "@/components/site/fade-in";
import { buttonClasses } from "@/components/ui/button";
import { ServiceIcon } from "@/lib/icons";
import { getServiceBySlug } from "@/lib/site";
import { CheckCircle2, ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.seoTitle || service.title,
    description: service.seoDescription || service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service || !service.published) notFound();
  const features = (service.features as string[]) || [];
  const isSecurity = service.slug.includes("penetration") || service.slug.includes("security");

  return (
    <div className="py-16 sm:py-20">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <FadeIn>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-cyan">Service</p>
            <h1 className="mt-2 text-4xl font-semibold text-brand-navy sm:text-5xl">{service.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">{service.description}</p>
            {isSecurity && (
              <p className="mt-4 rounded-xl border border-cyan-100 bg-brand-light p-4 text-sm text-slate-700">
                Security testing is performed as authorized testing with appropriate client permission.
              </p>
            )}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className={buttonClasses("primary", "lg")}>Contact Us <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/services" className={buttonClasses("outline", "lg")}>All Services</Link>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-gradient-to-br from-brand-light to-white p-10 shadow-sm">
              {service.imageUrl ? (
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image src={service.imageUrl} alt={service.title} fill className="object-cover" />
                </div>
              ) : (
                <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-2xl bg-brand-navy text-center">
                  <ServiceIcon name={service.icon} className="h-16 w-16 text-brand-cyan" />
                  <p className="mt-4 text-lg font-medium text-white">{service.title}</p>
                  <p className="mt-1 text-sm text-slate-400">SENVORA Technologies</p>
                </div>
              )}
            </div>
          </FadeIn>
        </div>

        <FadeIn>
          <div className="mt-16">
            <h2 className="text-2xl font-semibold text-brand-navy">What&apos;s Included</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => (
                <div key={f} className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-brand-cyan" />
                  <span className="text-slate-700">{f}</span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="mt-16 rounded-3xl bg-brand-navy p-10 text-center text-white">
            <h2 className="text-2xl font-semibold">Ready to get started?</h2>
            <p className="mt-2 text-slate-300">Let&apos;s discuss how our {service.title.toLowerCase()} service can support your goals.</p>
            <Link href="/contact" className={buttonClasses("primary", "lg") + " mt-6"}>Start a Conversation</Link>
          </div>
        </FadeIn>
      </Container>
    </div>
  );
}
