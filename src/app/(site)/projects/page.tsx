import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/site/container";
import { FadeIn } from "@/components/site/fade-in";
import { getCategories, getPublishedProjects } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Layers, ArrowRight } from "lucide-react";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore projects and portfolio work by SENVORA Technologies across cybersecurity, web development, software, and more.",
};

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const [categories, rows] = await Promise.all([getCategories(), getPublishedProjects()]);
  const filtered = category ? rows.filter((r) => r.category?.slug === category) : rows;

  return (
    <div className="py-16 sm:py-20">
      <Container>
        <FadeIn>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-cyan">Portfolio</p>
            <h1 className="mt-2 text-4xl font-semibold text-brand-navy sm:text-5xl">Our Projects</h1>
            <p className="mt-5 text-lg text-slate-600">
              A showcase of solutions delivered across cybersecurity, development, and digital innovation.
            </p>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            <Link
              href="/projects"
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition",
                !category ? "bg-brand-navy text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              )}
            >
              All
            </Link>
            {categories.map((c) => (
              <Link
                key={c.id}
                href={`/projects?category=${c.slug}`}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition",
                  category === c.slug ? "bg-brand-navy text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                )}
              >
                {c.name}
              </Link>
            ))}
          </div>
        </FadeIn>

        {filtered.length === 0 ? (
          <FadeIn>
            <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
              <Layers className="mx-auto h-10 w-10 text-slate-300" />
              <p className="mt-4 text-slate-600">No published projects in this category yet.</p>
              <p className="mt-2 text-sm text-slate-500">New projects will appear here as they are added and published.</p>
            </div>
          </FadeIn>
        ) : (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map(({ project, category: cat }, i) => (
              <FadeIn key={project.id} delay={i * 0.03}>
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
                    <div className="flex items-center justify-between gap-2">
                      {cat && <p className="text-xs font-semibold uppercase tracking-wider text-brand-cyan">{cat.name}</p>}
                      {project.projectDate && <p className="text-xs text-slate-400">{formatDate(project.projectDate)}</p>}
                    </div>
                    <h2 className="mt-1 text-lg font-semibold text-brand-navy group-hover:text-brand-cyan">{project.title}</h2>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-600">{project.shortDescription}</p>
                    <span className="mt-4 inline-flex items-center text-sm font-medium text-brand-cyan">View Details <ArrowRight className="ml-1 h-4 w-4" /></span>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}
