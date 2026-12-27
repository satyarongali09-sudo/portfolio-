import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  Download,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Lock,
  Mail,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import {
  CREATIVE_PROJECTS,
  FLAGSHIP_PROJECTS,
  SECONDARY_PROJECTS,
} from "@/data/projects";
import { SKILL_CATEGORIES } from "@/data/skills";
import { StatusBadge } from "../shared/StatusBadge";

export function RecruiterView({ onBackToDesktop }: { onBackToDesktop?: () => void }) {
  return (
    <div className="min-h-screen bg-paper text-ink paper-grain">
      {/* Top sticky bar */}
      <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur-sm border-b-2 border-ink">
        <div className="max-w-5xl mx-auto px-5 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="font-display font-bold text-lg tracking-tight">
              SATYA<span className="text-coral">.</span>OS
            </span>
            <span className="px-2 py-0.5 bg-coral text-paper font-mono text-[10px] font-bold uppercase border border-ink">
              Recruiter Mode
            </span>
          </div>

          <nav className="flex items-center gap-3 sm:gap-4 text-xs font-mono">
            <a href="#projects" className="hover:text-cobalt">Projects</a>
            <a href="#skills" className="hover:text-cobalt">Skills</a>
            <a href="#contact" className="hover:text-cobalt">Contact</a>
            {onBackToDesktop ? (
              <button
                type="button"
                onClick={onBackToDesktop}
                className="xp-btn inline-flex items-center gap-1 px-2.5 py-1 text-xs font-display font-bold cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Desktop OS
              </button>
            ) : (
              <Link
                href="/"
                className="xp-btn inline-flex items-center gap-1 px-2.5 py-1 text-xs font-display font-bold"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Desktop OS
              </Link>
            )}
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-5 py-10 sm:py-14 space-y-14">
        {/* Hero / Intro */}
        <section className="grid grid-cols-1 md:grid-cols-[1.4fr_0.6fr] gap-8 items-center border-b-2 border-ink pb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-botanical text-paper font-mono text-[11px] font-semibold uppercase tracking-wider border border-ink">
              <span className="w-2 h-2 rounded-full bg-coral" />
              {PROFILE.availability.status}
            </div>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl font-bold tracking-[-0.04em] leading-[1.03]">
              {PROFILE.name}
            </h1>
            <p className="mt-2 font-mono text-xs sm:text-sm text-cobalt font-bold">
              {PROFILE.positioning}
            </p>
            <p className="mt-4 text-base text-ink/90 leading-relaxed max-w-2xl">
              {PROFILE.intro[0]} {PROFILE.intro[1]}
            </p>

            <div className="mt-5 p-3.5 bg-cream border-2 border-ink inline-flex items-center gap-3">
              <GraduationCap className="w-5 h-5 text-cobalt shrink-0" />
              <div className="text-xs">
                <div className="font-display font-bold">{PROFILE.education.degree}</div>
                <div className="font-mono text-muted">
                  {PROFILE.education.year} · Expected graduation {PROFILE.education.expectedGraduation}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="xp-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-display font-bold"
              >
                <Mail className="w-3.5 h-3.5" /> {PROFILE.contact.email}
              </a>
              <a
                href={PROFILE.contact.githubPrimary}
                target="_blank"
                rel="noopener noreferrer"
                className="xp-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs font-display font-bold"
              >
                <Github className="w-3.5 h-3.5" /> GitHub
              </a>
              {PROFILE.resume.hasResumePdf ? (
                <a
                  href={PROFILE.resume.pdfPath}
                  download
                  className="xp-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs font-display font-bold"
                >
                  <Download className="w-3.5 h-3.5" /> Resume PDF
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono bg-cream border border-dashed border-ink/50 text-muted">
                  <FileText className="w-3.5 h-3.5" /> Resume PDF placeholder
                </span>
              )}
            </div>
          </div>

          <div className="hidden md:block">
            <div className="polaroid-card p-2.5">
              <img
                src={PROFILE.photos.mainPortrait}
                alt={PROFILE.photos.mainPortraitAlt}
                className="w-full aspect-[3/4] object-cover object-top"
              />
            </div>
          </div>
        </section>

        {/* Flagship Projects */}
        <section id="projects" className="space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-ink pb-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              Flagship Projects (4)
            </h2>
            <span className="font-mono text-xs text-muted">
              Click any title for full case study &amp; architecture
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {FLAGSHIP_PROJECTS.map((project) => (
              <article
                key={project.slug}
                className="flex flex-col bg-cream border-2 border-ink p-5 gap-3"
              >
                <div className="flex flex-wrap gap-1.5">
                  {project.statuses.map((s) => (
                    <StatusBadge key={s} status={s} />
                  ))}
                </div>
                <div>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="font-display text-2xl font-bold hover:text-cobalt inline-flex items-center gap-1"
                  >
                    {project.title}
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <p className="font-serif italic text-lg text-cobalt">
                    {project.tagline}
                  </p>
                </div>
                <p className="text-sm text-ink/85 leading-relaxed">
                  {project.summary}
                </p>

                {project.notice?.tone === "warning" && (
                  <div className="flex items-start gap-2 text-xs text-coral-dark bg-coral/12 border border-coral-dark/50 p-2.5">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{project.notice.body}</span>
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 bg-paper border border-ink/25 font-mono text-[11px]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-3 border-t border-ink/20 flex flex-wrap items-center gap-3 text-xs font-mono">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="xp-btn-primary px-3 py-1.5 font-display font-bold"
                  >
                    Case Study
                  </Link>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-cobalt hover:underline"
                    >
                      Live <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:underline"
                    >
                      <Github className="w-3 h-3" /> Repo
                    </a>
                  ) : project.repoPrivate ? (
                    <span className="inline-flex items-center gap-1 text-muted">
                      <Lock className="w-3 h-3" /> Private
                    </span>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Secondary & Creative */}
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold tracking-tight border-b-2 border-ink pb-2">
            Secondary &amp; Creative Projects ({SECONDARY_PROJECTS.length + CREATIVE_PROJECTS.length})
          </h2>
          <div className="divide-y divide-ink/20 border-2 border-ink bg-cream">
            {[...SECONDARY_PROJECTS, ...CREATIVE_PROJECTS].map((project) => (
              <div
                key={project.slug}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="font-display font-bold text-base hover:text-cobalt inline-flex items-center gap-1"
                    >
                      {project.title}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                    {project.statuses.map((s) => (
                      <StatusBadge key={s} status={s} />
                    ))}
                  </div>
                  <p className="text-xs text-ink/80 max-w-2xl">{project.summary}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0 font-mono text-xs">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cobalt hover:underline"
                    >
                      Live
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="space-y-4">
          <h2 className="font-display text-2xl font-bold tracking-tight border-b-2 border-ink pb-2">
            Technical Skills
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat.id} className="p-4 bg-cream border-2 border-ink">
                <h3 className="font-mono text-xs font-bold tracking-widest text-cobalt uppercase mb-2.5">
                  {cat.title}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((s) => (
                    <span
                      key={s.name}
                      className="px-2 py-1 bg-paper border border-ink/30 text-xs font-medium"
                    >
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="p-6 bg-cream border-2 border-ink space-y-4">
          <h2 className="font-display text-2xl font-bold tracking-tight">Contact</h2>
          <p className="text-sm text-ink/85">{PROFILE.availability.detail}</p>
          <div className="flex flex-wrap gap-3 text-xs font-mono">
            <a
              href={`mailto:${PROFILE.contact.email}`}
              className="xp-btn-primary inline-flex items-center gap-1.5 px-4 py-2 font-display font-bold"
            >
              <Mail className="w-3.5 h-3.5" /> {PROFILE.contact.email}
            </a>
            <a
              href={PROFILE.contact.githubPrimary}
              target="_blank"
              rel="noopener noreferrer"
              className="xp-btn inline-flex items-center gap-1.5 px-3.5 py-2"
            >
              <Github className="w-3.5 h-3.5" /> github.com/satyarongali09-sudo
            </a>
            <a
              href={PROFILE.contact.githubSecondary}
              target="_blank"
              rel="noopener noreferrer"
              className="xp-btn inline-flex items-center gap-1.5 px-3.5 py-2"
            >
              <Github className="w-3.5 h-3.5" /> github.com/satyarongali07
            </a>
            <span className="inline-flex items-center gap-1.5 px-3 py-2 bg-paper border border-dashed border-ink/50 text-muted">
              <Linkedin className="w-3.5 h-3.5" />
              {PROFILE.contact.linkedinConfigured && PROFILE.contact.linkedinUrl
                ? PROFILE.contact.linkedinUrl
                : "LinkedIn placeholder (src/data/profile.ts)"}
            </span>
          </div>
        </section>
      </main>
    </div>
  );
}
