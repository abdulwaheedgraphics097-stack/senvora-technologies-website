import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/site/container";
import { FadeIn } from "@/components/site/fade-in";
import { buttonClasses } from "@/components/ui/button";
import { getPublishedProjectWithImages, getRelatedProjects } from "@/lib/site";
import { formatDate } from "@/lib/utils";
import { ArrowLeft, ArrowRight, Layers } from "lucide-react";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = await getPublishedProjectWithImages(slug);
  if (!data) return { title: "Project Not Found" };
  return {
    title: data.project.seoTitle || data.project.title,
    description: data.project.seoDescription || data.project.shortDescription,
    openGraph: data.project.coverImageUrl ? { images: [data.project.coverImageUrl] } : undefined,
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = await getPublishedProjectWithImages(slug);
  if (!data) notFound();
  const { project, category, images } = data;
  const related = await getRelatedProjects(project.categoryId, project.id, 3);
  const technologies = (project.technologies as string[]) || [];
  const keyFeatures = (project.keyFeatures as string[]) || [];

  return (
    <div className="py-16 sm:py-20">
      <Container>
        <FadeIn>
          <Link href="/projects" className="inline-flex items-center text-sm font-medium text-slate-600 hover:text-brand-cyan">
            <ArrowLeft className="mr-1 h-4 w-4" /> Back to Projects
          </Link>
        </FadeIn>

        <div className="mt-6 grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <FadeIn>
              {category && <p className="text-sm font-semibold uppercase tracking-wider text-brand-cyan">{category.name}</p>}
              <h1 className="mt-2 text-4xl font-semibold text-brand-navy sm:text-5xl">{project.title}</h1>
              <p className="mt-4 text-lg text-slate-600">{project.shortDescription}</p>
            </FadeIn>
            <FadeIn delay={0.05}>
              <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-slate-100 bg-slate-100">
                {project.coverImageUrl ? (
                  <Image src={project.coverImageUrl} alt={project.title} fill className="object-cover" priority />
                ) : (
                  <div className="flex h-full items-center justify-center text-slate-400"><Layers className="h-12 w-12" /></div>
                )}
              </div>
            </FadeIn>

            {project.overview && (
              <FadeIn><Section title="Project Overview"><p className="text-slate-600 leading-relaxed whitespace-pre-line">{project.overview}</p></Section></FadeIn>
            )}
            {project.problemStatement && (
              <FadeIn><Section title="Problem Statement"><p className="text-slate-600 leading-relaxed whitespace-pre-line">{project.problemStatement}</p></Section></FadeIn>
            )}
            {project.solution && (
              <FadeIn><Section title="Our Solution"><p className="text-slate-600 leading-relaxed whitespace-pre-line">{project.solution}</p></Section></FadeIn>
            )}
            {keyFeatures.length > 0 && (
              <FadeIn>
                <Section title="Key Features">
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {keyFeatures.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-slate-600"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-cyan" />{f}</li>
                    ))}
                  </ul>
                </Section>
              </FadeIn>
            )}
            {images.length > 0 && (
              <FadeIn>
                <Section title="Project Gallery">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {images.map((img) => (
                      <div key={img.id} className="relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-100 bg-slate-100">
                        <Image src={img.imageUrl} alt={img.altText || project.title} fill className="object-cover" />
                      </div>
                    ))}
                  </div>
                </Section>
              </FadeIn>
            )}
            {project.videoUrl && (
              <FadeIn>
                <Section title="Project Video">
                  <a href={project.videoUrl} target="_blank" rel="noopener noreferrer" className="text-brand-cyan hover:underline">
                    Watch project video
                  </a>
                </Section>
              </FadeIn>
            )}
            {project.outcome && (
              <FadeIn><Section title="Project Outcome"><p className="text-slate-600 leading-relaxed whitespace-pre-line">{project.outcome}</p></Section></FadeIn>
            )}
          </div>

          <aside className="lg:col-span-1">
            <FadeIn delay={0.1}>
              <div className="sticky top-28 space-y-6 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-brand-navy">Project Details</h2>
                <dl className="space-y-4 text-sm">
                  {category && <div><dt className="text-slate-500">Category</dt><dd className="font-medium text-brand-navy">{category.name}</dd></div>}
                  {project.clientIndustry && <div><dt className="text-slate-500">Client / Industry</dt><dd className="font-medium text-brand-navy">{project.clientIndustry}</dd></div>}
                  {project.projectDate && <div><dt className="text-slate-500">Project Date</dt><dd className="font-medium text-brand-navy">{formatDate(project.projectDate)}</dd></div>}
                </dl>
                {technologies.length > 0 && (
                  <div>
                    <p className="text-sm text-slate-500">Technologies Used</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {technologies.map((t) => (
                        <span key={t} className="rounded-full bg-brand-light px-3 py-1 text-xs font-medium text-brand-navy">{t}</span>
                      ))}
                    </div>
                  </div>
                )}
                <Link href="/contact" className={buttonClasses("primary", "md") + " w-full"}>Discuss a Similar Project</Link>
              </div>
            </FadeIn>
          </aside>
        </div>

        {related.length > 0 && (
          <FadeIn>
            <div className="mt-16">
              <h2 className="text-2xl font-semibold text-brand-navy">Related Projects</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map(({ project: p, category: c }) => (
                  <Link key={p.id} href={`/projects/${p.slug}`} className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                    <div className="relative aspect-[16/10] bg-slate-100">
                      {p.coverImageUrl ? <Image src={p.coverImageUrl} alt={p.title} fill className="object-cover" /> : <div className="flex h-full items-center justify-center text-slate-400"><Layers className="h-8 w-8" /></div>}
                    </div>
                    <div className="p-5">
                      {c && <p className="text-xs font-semibold uppercase tracking-wider text-brand-cyan">{c.name}</p>}
                      <h3 className="mt-1 font-semibold text-brand-navy group-hover:text-brand-cyan">{p.title}</h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </FadeIn>
        )}

        <FadeIn>
          <div className="mt-16 rounded-3xl bg-brand-light p-10 text-center">
            <h2 className="text-2xl font-semibold text-brand-navy">Have a project in mind?</h2>
            <p className="mt-2 text-slate-600">Let&apos;s talk about how SENVORA Technologies can help bring it to life.</p>
            <Link href="/contact" className={buttonClasses("primary", "lg") + " mt-6"}>Contact Us <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </div>
        </FadeIn>
      </Container>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold text-brand-navy">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}
