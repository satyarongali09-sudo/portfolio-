import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  ExternalLink,
  Github,
  Info,
  Lock,
  Play,
} from "lucide-react";
import type { Project } from "@/data/projects";
import { StatusBadge } from "./StatusBadge";
import { ArchitectureDiagram } from "./ArchitectureDiagram";

export function ProjectCaseStudyView({
  project,
  compact = false,
  onBack,
}: {
  project: Project;
  compact?: boolean;
  onBack?: () => void;
}) {
  return (
    <article className="bg-paper text-ink">
      {/* Header */}
      <header className="p-5 sm:p-8 bg-cream border-b-2 border-ink">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="xp-btn px-2.5 py-1 text-xs font-mono mr-2 cursor-pointer"
              >
                ← Projects
              </button>
            )}
            <span className="text-[10px] font-mono uppercase tracking-widest text-muted mr-1">
              {project.tier}
            </span>
            {project.statuses.map((s) => (
              <StatusBadge key={s} status={s} />
            ))}
          </div>

          {compact && (
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-cobalt hover:underline"
            >
              Open Standalone Page
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-tight">
          {project.title}
        </h1>
        <p className="mt-2 font-serif italic text-xl sm:text-2xl text-cobalt">
          &ldquo;{project.tagline}&rdquo;
        </p>
        <p className="mt-3 text-sm sm:text-base text-ink/85 max-w-3xl leading-relaxed">
          {project.summary}
        </p>

        {/* Action links */}
        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="xp-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-display font-bold"
            >
              Live Demo
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono bg-paper border border-dashed border-ink/45 text-muted">
              No public live URL
            </span>
          )}

          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="xp-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs font-display font-bold"
            >
              <Github className="w-3.5 h-3.5" />
              Source Repository
            </a>
          ) : project.repoPrivate ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono bg-ink text-paper border border-ink">
              <Lock className="w-3.5 h-3.5" />
              Private Repository
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono bg-paper border border-dashed border-ink/45 text-muted">
              Local repository / prototype
            </span>
          )}
        </div>
      </header>

      {/* Notice / QA / Attribution banner */}
      {project.notice && (
        <div
          className={`mx-5 sm:mx-8 mt-6 p-4 border-2 border-ink flex items-start gap-3 ${
            project.notice.tone === "warning"
              ? "bg-coral/15 border-coral-dark"
              : "bg-cobalt/10 border-cobalt"
          }`}
        >
          {project.notice.tone === "warning" ? (
            <AlertTriangle className="w-5 h-5 text-coral-dark shrink-0 mt-0.5" />
          ) : (
            <Info className="w-5 h-5 text-cobalt shrink-0 mt-0.5" />
          )}
          <div>
            <div className="font-display font-bold text-sm">{project.notice.title}</div>
            <p className="text-xs sm:text-sm text-ink/85 mt-0.5 leading-relaxed">
              {project.notice.body}
            </p>
          </div>
        </div>
      )}

      {/* Structured body */}
      <div className="p-5 sm:p-8 space-y-8 max-w-4xl">
        {/* Overview / Problem / Motivation */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="border-t-2 border-ink pt-3">
            <h2 className="font-mono text-[11px] font-bold tracking-widest uppercase text-cobalt">
              01 · Overview
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/90">
              {project.caseStudy.overview}
            </p>
          </div>
          <div className="border-t-2 border-ink pt-3">
            <h2 className="font-mono text-[11px] font-bold tracking-widest uppercase text-coral">
              02 · Problem
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/90">
              {project.caseStudy.problem}
            </p>
          </div>
          <div className="border-t-2 border-ink pt-3">
            <h2 className="font-mono text-[11px] font-bold tracking-widest uppercase text-botanical">
              03 · Motivation
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/90">
              {project.caseStudy.motivation}
            </p>
          </div>
        </section>

        {/* Features */}
        <section>
          <h2 className="font-display text-xl font-bold tracking-tight border-b border-ink/20 pb-2">
            Features
          </h2>
          <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {project.features.map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-2.5 p-3 bg-cream border border-ink/25 text-sm"
              >
                <span className="inline-block w-2 h-2 mt-1.5 bg-cobalt shrink-0" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Product Screenshots */}
        <section>
          <h2 className="font-display text-xl font-bold tracking-tight border-b border-ink/20 pb-2">
            Product Screenshots
          </h2>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.screenshots.map((shot) => (
              <figure key={shot.src} className="border-2 border-ink bg-cream overflow-hidden">
                <div className="aspect-[5/3] bg-paper overflow-hidden">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-3 py-2 text-xs font-mono text-muted border-t border-ink/20 flex items-center justify-between gap-2">
                  <span>{shot.caption}</span>
                  {shot.isPlaceholder && (
                    <span className="text-[9px] uppercase px-1.5 py-0.5 bg-paper border border-ink/30 text-ink shrink-0">
                      Placeholder
                    </span>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Demo Video Placeholder */}
        <section>
          <h2 className="font-display text-xl font-bold tracking-tight border-b border-ink/20 pb-2">
            Demo Video
          </h2>
          {project.demoVideoUrl ? (
            <video
              controls
              className="mt-3 w-full border-2 border-ink bg-ink aspect-video"
              src={project.demoVideoUrl}
            />
          ) : (
            <div className="mt-3 p-5 border-2 border-dashed border-ink/40 bg-cream flex items-center gap-4">
              <div className="w-11 h-11 shrink-0 bg-ink text-paper flex items-center justify-center border border-ink">
                <Play className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display font-bold text-sm">
                  Demo Recording Slot (`public/videos/{project.slug}-demo.mp4`)
                </div>
                <p className="text-xs text-muted mt-0.5">{project.demoVideoLabel}</p>
              </div>
            </div>
          )}
        </section>

        {/* Technology Stack */}
        <section>
          <h2 className="font-display text-xl font-bold tracking-tight border-b border-ink/20 pb-2">
            Technology Stack
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 bg-paper border-1.5 border-ink font-mono text-xs font-semibold"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* System Architecture */}
        <section>
          <h2 className="font-display text-xl font-bold tracking-tight border-b border-ink/20 pb-2">
            System Architecture
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink/85">
            {project.caseStudy.architectureSummary}
          </p>
          <div className="mt-4">
            <ArchitectureDiagram
              nodes={project.caseStudy.architectureNodes}
              edges={project.caseStudy.architectureEdges}
            />
          </div>
        </section>

        {/* Engineering Challenges & Lessons */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h2 className="font-display text-lg font-bold tracking-tight border-b border-ink/20 pb-2">
              Engineering Challenges
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-ink/90">
              {project.caseStudy.engineeringChallenges.map((c) => (
                <li key={c} className="flex items-start gap-2">
                  <span className="font-mono text-coral font-bold">→</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-lg font-bold tracking-tight border-b border-ink/20 pb-2">
              Lessons Learned
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-ink/90">
              {project.caseStudy.lessonsLearned.map((l) => (
                <li key={l} className="flex items-start gap-2">
                  <span className="font-mono text-botanical font-bold">✓</span>
                  <span>{l}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Testing and Verification */}
        <section className="p-4 bg-cream border-2 border-ink">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-ink">
            Testing &amp; Verification Status
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink/90">
            {project.caseStudy.testingAndVerification}
          </p>
        </section>
      </div>
    </article>
  );
}
