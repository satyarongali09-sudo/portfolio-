import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Briefcase } from "lucide-react";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { ProjectCaseStudyView } from "@/components/shared/ProjectCaseStudyView";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <div className="min-h-screen bg-paper text-ink">
      <nav className="sticky top-0 z-30 bg-cobalt text-paper border-b-2 border-ink">
        <div className="max-w-4xl mx-auto px-5 py-3 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> SATYA.OS Desktop
          </Link>
          <Link
            href="/recruiter"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-coral text-paper border border-ink font-display font-bold text-xs"
          >
            <Briefcase className="w-3.5 h-3.5" /> Recruiter Mode
          </Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto border-x-0 md:border-x-2 border-ink bg-paper min-h-[calc(100vh-52px)]">
        <ProjectCaseStudyView project={project} />
      </div>
    </div>
  );
}
