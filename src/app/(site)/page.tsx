import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Shield,
  Cpu,
  Layers,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import { Container } from "@/components/site/container";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ServiceIcon } from "@/lib/icons";
import { getFeaturedProjects, getPageContent, getPublishedServices } from "@/lib/site";
import { defaultPageContent } from "@/lib/defaults";
import { FadeIn } from "@/components/site/fade-in";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [hero, trust, whyChoose, process, finalCta, services, featured] = await Promise.all([
    getPageContent("hero", defaultPageContent.hero),
    getPageContent("trust", defaultPageContent.trust),
    getPageContent("whyChoose", defaultPageContent.whyChoose),
    getPageContent("process", defaultPageContent.process),
    getPageContent("finalCta", defaultPageContent.finalCta),
    getPublishedServices(),
    getFeaturedProjects(6),
  ]);

  const trustIcons = [Shield, Cpu, Layers];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_rgba(0,201,232,0.12),_transparent_50%),radial-gradient(ellipse_at_bottom_left,_rgba(16,24,39,0.04),_transparent_50%)]" />
        <Container className="grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
          <FadeIn>
            <div>
              <p className="mb-4 inline-flex items-center rounded-full border border-cyan-100 bg-brand-light px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-cyan">
                Secure. Build. Innovate.
              </p>
              <h1 className="text-4xl font-semibold leading-tight tracking-tight text-brand-navy sm:text-5xl lg:text-6xl">
                {String(hero.headline)}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
                {String(hero.subheadline)}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href={String(hero.primaryCtaHref || "/services")} className={buttonClasses("primary", "lg")}>
                  {String(hero.primaryCtaText || "Explore Our Services")} <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href={String(hero.secondaryCtaHref || "/contact")} className={buttonClasses("outline", "lg")}>
                  {String(hero.secondaryCtaText || "Start a Project")}
                </Link>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.1} className="relative">
            <div className="relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-3xl border border-slate-100 bg-gradient-to-br from-brand-navy via-slate-900 to-slate-800 p-8 shadow-2xl">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,201,232,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,201,232,0.08)_1px,transparent_1px)] bg-[size:32px_32px]" />
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-cyan/20 blur-3xl" />
              <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-brand-cyan/10 blur-3xl" />
              <div className="relative flex h-full flex-col justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-400/80" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
                  <span className="h-3 w-3 rounded-full bg-green-400/80" />
                  <span className="ml-3 text-xs text-slate-400">senvora-secure-platform</span>
                </div>
                <div className="space-y-3 rounded-2xl border border-slate-700/60 bg-slate-900/60 p-5 backdrop-blur">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Security Status</span><span className="text-emerald-400">Protected</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-700">
                    <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-brand-cyan to-emerald-400" />
                  </div>
                  <div className="grid grid-cols-3 gap-3 pt-2">
                    {["Threats Blocked", "Apps Secured", "Uptime"].map((label, i) => (
                      <div key={label} className="rounded-xl bg-slate-800/70 p-3 text-center">
                        <div className="text-lg font-semibold text-white">{["24/7", "100%", "99.9%"][i]}</div>
                        <div className="mt-1 text-[10px] uppercase tracking-wide text-slate-400">{label}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-300">
                  <Shield className="h-5 w-5 text-brand-cyan" />
                  <span>Cybersecurity • Software • Digital Innovation</span>
                </div>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* Trust & Expertise */}
      <section className="bg-brand-light py-20">
        <Container>
          <FadeIn>
            <h2 className="text-center text-3xl font-semibold text-brand-navy sm:text-4xl">{String(trust.headline)}</h2>
          </FadeIn>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {(trust.items as { title: string; description: string }[]).map((item, i) => {
              const Icon = trustIcons[i] || Shield;
              return (
                <FadeIn key={item.title} delay={i * 0.05}>
                  <div className="h-full rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-brand-cyan">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-semibold text-brand-navy">{item.title}</h3>
                    <p className="mt-2 text-slate-600">{item.description}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Services Overview */}
      <section className="py-20">
        <Container>
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-cyan">Our Services</p>
              <h2 className="mt-2 text-3xl font-semibold text-brand-navy sm:text-4xl">Solutions Built for Security and Growth</h2>
              <p className="mt-4 text-slate-600">Comprehensive services spanning cybersecurity, development, and digital transformation.</p>
            </div>
          </FadeIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => {
              return (
                <FadeIn key={s.id} delay={i * 0.04}>
                  <div className="group flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-cyan-100 hover:shadow-lg">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-light text-brand-cyan transition group-hover:bg-cyan-50">
                      <ServiceIcon name={s.icon} className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-brand-navy">{s.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{s.shortDescription}</p>
                    <Link href={`/services/${s.slug}`} className="mt-5 inline-flex items-center text-sm font-medium text-brand-cyan hover:text-brand-cyan-dark">
                      Learn More <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Featured Projects */}
      <section className="bg-brand-light py-20">
        <Container>
          <FadeIn>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-brand-cyan">Portfolio</p>
                <h2 className="mt-2 text-3xl font-semibold text-brand-navy sm:text-4xl">Featured Projects</h2>
              </div>
              <Link href="/projects" className={buttonClasses("outline", "sm")}>View All Projects</Link>
            </div>
          </FadeIn>
          {featured.length === 0 ? (
            <FadeIn>
              <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
                <p className="text-slate-600">Projects will appear here once published from the admin dashboard.</p>
                <p className="mt-2 text-sm text-slate-500">Showcasing real work helps clients understand our capabilities.</p>
              </div>
            </FadeIn>
          ) : (
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map(({ project, category }, i) => (
                <FadeIn key={project.id} delay={i * 0.04}>
                  <Link href={`/projects/${project.slug}`} className="group block h-full overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                    <div className="relative aspect-[16/10] bg-slate-100">
                      {project.coverImageUrl ? (
                        <Image src={project.coverImageUrl} alt={project.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
                      ) : (
                        <div className="flex h-full items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-400">
                          <Layers className="h-10 w-10" />
                        </div>
                      )}
                    </div>
                    <div className="p-6">
                      {category && <p className="text-xs font-semibold uppercase tracking-wider text-brand-cyan">{category.name}</p>}
                      <h3 className="mt-1 text-lg font-semibold text-brand-navy group-hover:text-brand-cyan">{project.title}</h3>
                      <p className="mt-2 line-clamp-2 text-sm text-slate-600">{project.shortDescription}</p>
                      <span className="mt-4 inline-flex items-center text-sm font-medium text-brand-cyan">View Project <ArrowRight className="ml-1 h-4 w-4" /></span>
                    </div>
                  </Link>
                </FadeIn>
              ))}
            </div>
          )}
        </Container>
      </section>

      {/* Why Choose */}
      <section className="py-20">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <FadeIn>
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-cyan">Why SENVORA</p>
              <h2 className="mt-2 text-3xl font-semibold text-brand-navy sm:text-4xl">{String(whyChoose.headline)}</h2>
              <p className="mt-4 text-slate-600">A trusted partner focused on security, quality, and practical outcomes for your business.</p>
              <div className="mt-8 rounded-2xl bg-brand-navy p-8 text-white">
                <p className="text-lg font-medium">Secure. Build. Innovate.</p>
                <p className="mt-2 text-sm text-slate-300">Delivering modern cybersecurity and software solutions with professionalism and care.</p>
              </div>
            </FadeIn>
            <div className="grid gap-4">
              {(whyChoose.items as { title: string; description: string }[]).map((item, i) => (
                <FadeIn key={item.title} delay={i * 0.04}>
                  <div className="flex gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 flex-none text-brand-cyan" />
                    <div>
                      <h3 className="font-semibold text-brand-navy">{item.title}</h3>
                      <p className="mt-1 text-sm text-slate-600">{item.description}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Process */}
      <section id="process" className="bg-brand-light py-20">
        <Container>
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-cyan">How We Work</p>
              <h2 className="mt-2 text-3xl font-semibold text-brand-navy sm:text-4xl">{String(process.headline)}</h2>
            </div>
          </FadeIn>
          <div className="mt-12 grid gap-6 md:grid-cols-5">
            {(process.steps as { title: string; description: string }[]).map((step, i) => (
              <FadeIn key={step.title} delay={i * 0.05}>
                <div className="relative h-full rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                  <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-cyan-50 text-sm font-semibold text-brand-cyan">
                    {i + 1}
                  </span>
                  <h3 className="font-semibold text-brand-navy">{step.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{step.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* Final CTA */}
      <section className="py-20">
        <Container>
          <FadeIn>
            <div className="relative overflow-hidden rounded-3xl bg-brand-navy px-8 py-16 text-center text-white sm:px-16">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(0,201,232,0.25),_transparent_40%)]" />
              <div className="relative">
                <h2 className="text-3xl font-semibold sm:text-4xl">{String(finalCta.headline)}</h2>
                <p className="mx-auto mt-4 max-w-2xl text-slate-300">
                  Tell us about your goals and we&apos;ll help you design and build a secure, effective solution.
                </p>
                <Link href={String(finalCta.buttonHref || "/contact")} className={cn(buttonClasses("primary", "lg"), "mt-8")}>
                  {String(finalCta.buttonText || "Let's Talk About Your Project")}
                </Link>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
