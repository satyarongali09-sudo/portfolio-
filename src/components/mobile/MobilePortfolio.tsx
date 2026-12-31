"use client";

import { useState } from "react";
import {
  Briefcase,
  FolderOpen,
  Github,
  Home,
  Mail,
  MoreHorizontal,
  User,
  Wrench,
  ExternalLink,
  ArrowRight,
  GraduationCap,
  FileText,
} from "lucide-react";
import { ABOUT_CONTENT } from "@/data/about";
import { PROFILE } from "@/data/profile";
import { PROJECTS, getProjectBySlug, type ProjectTier } from "@/data/projects";
import { SKILL_CATEGORIES } from "@/data/skills";
import { BUILD_LOG_ENTRIES } from "@/data/buildLog";
import { StatusBadge } from "../shared/StatusBadge";
import { ProjectCaseStudyView } from "../shared/ProjectCaseStudyView";

type MobileTab = "home" | "projects" | "about" | "skills" | "more";

export function MobilePortfolio({
  onEnterRecruiterMode,
  initialTab = "home",
}: {
  onEnterRecruiterMode: () => void;
  initialTab?: MobileTab;
}) {
  const [tab, setTab] = useState<MobileTab>(initialTab);
  const [projectFilter, setProjectFilter] = useState<"all" | ProjectTier>("all");
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const selectedProject = activeSlug ? getProjectBySlug(activeSlug) : undefined;
  const visibleProjects =
    projectFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.tier === projectFilter);

  if (selectedProject) {
    return (
      <div className="min-h-screen bg-paper text-ink pb-8">
        <div className="sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-cobalt text-paper border-b-2 border-ink">
          <button
            type="button"
            onClick={() => setActiveSlug(null)}
            className="font-mono text-xs font-bold underline underline-offset-4 cursor-pointer"
          >
            ← Back
          </button>
          <span className="font-display font-bold text-sm truncate ml-3">
            {selectedProject.shortTitle}
          </span>
        </div>
        <ProjectCaseStudyView project={selectedProject} compact />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper text-ink paper-grain pb-24">
      {/* Top app bar */}
      <header className="sticky top-0 z-30 bg-cobalt text-paper border-b-2 border-ink px-4 py-3 flex items-center justify-between">
        <div className="font-display font-bold text-lg tracking-tight">
          SATYA<span className="text-coral">.</span>OS
        </div>
        <button
          type="button"
          onClick={onEnterRecruiterMode}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-coral text-paper border border-ink font-display font-bold text-[11px] cursor-pointer tactile"
        >
          <Briefcase className="w-3.5 h-3.5" />
          Recruiter
        </button>
      </header>

      <main className="px-4 py-6 max-w-2xl mx-auto">
        {tab === "home" && (
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-botanical text-paper font-mono text-[10px] font-bold uppercase tracking-wider border border-ink">
              <span className="w-2 h-2 rounded-full bg-coral" />
              {PROFILE.availability.status}
            </div>

            <div>
              <h1 className="font-display text-4xl font-bold tracking-[-0.04em] leading-none">
                {PROFILE.headline}
              </h1>
              <p className="mt-1.5 font-serif italic text-3xl text-cobalt">
                {PROFILE.subheading}
              </p>
              <p className="mt-3 text-sm text-ink/85 leading-relaxed">
                {PROFILE.supportingText}
              </p>
            </div>

            <div className="relative mx-auto max-w-[260px]">
              <div className="polaroid-card p-2 -rotate-1">
                <img
                  src={PROFILE.photos.mainPortrait}
                  alt={PROFILE.photos.mainPortraitAlt}
                  className="w-full aspect-[3/4] object-cover object-top"
                />
              </div>
              <span className="font-hand text-xl text-coral bg-paper px-2 py-0.5 border border-ink absolute -bottom-2 -right-2 rotate-3">
                CSE · 2029
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setTab("projects")}
                className="xp-btn-primary py-3 px-3 font-display font-bold text-[13px] whitespace-nowrap flex items-center justify-center gap-1.5 cursor-pointer"
              >
                Projects <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="xp-btn py-3 px-3 font-display font-bold text-[13px] whitespace-nowrap flex items-center justify-center gap-1.5"
              >
                <Mail className="w-4 h-4 shrink-0" /> Email Satya
              </a>
            </div>

            <div className="flex items-center justify-between p-3.5 bg-cream border-2 border-ink text-xs font-mono">
              <a
                href={PROFILE.contact.githubPrimary}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-cobalt font-bold"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
              <span className="text-muted">4 Flagship · 11 Projects</span>
            </div>
          </div>
        )}

        {tab === "projects" && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold">My Projects</h2>
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {(["all", "flagship", "secondary", "creative"] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setProjectFilter(f)}
                  className={`px-3 py-1.5 text-xs font-mono font-semibold border border-ink shrink-0 uppercase cursor-pointer ${
                    projectFilter === f ? "bg-cobalt text-paper" : "bg-cream text-ink"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {visibleProjects.map((project) => (
                <article
                  key={project.slug}
                  className="bg-cream border-2 border-ink overflow-hidden"
                >
                  <div className="aspect-[16/9] bg-paper border-b border-ink/25">
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 space-y-2.5">
                    <div className="flex flex-wrap gap-1">
                      {project.statuses.map((s) => (
                        <StatusBadge key={s} status={s} />
                      ))}
                    </div>
                    <h3 className="font-display font-bold text-xl">{project.title}</h3>
                    <p className="font-serif italic text-lg text-cobalt">{project.tagline}</p>
                    <p className="text-xs text-ink/85 leading-relaxed">{project.summary}</p>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setActiveSlug(project.slug)}
                        className="xp-btn-primary px-3.5 py-2 text-xs font-display font-bold cursor-pointer"
                      >
                        Case Study
                      </button>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono text-cobalt"
                        >
                          Live <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {tab === "about" && (
          <div className="space-y-5">
            {/* Identity + Single Main Photograph */}
            <div className="p-4 bg-white border border-[#aca899] rounded-[6px] space-y-4">
              <div className="flex items-start gap-3.5">
                <img
                  src={PROFILE.photos.mainPortrait}
                  alt={PROFILE.photos.mainPortraitAlt}
                  className="w-20 aspect-[3/4] object-cover object-top rounded-[4px] border border-[#aca899] shrink-0"
                />
                <div className="min-w-0">
                  <h2 className="font-display text-2xl font-bold text-ink">
                    {ABOUT_CONTENT.identity.name}
                  </h2>
                  <p className="font-mono text-[11px] font-semibold text-cobalt leading-snug mt-0.5">
                    {ABOUT_CONTENT.identity.roleLine}
                  </p>
                  <div className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-mono text-muted">
                    <GraduationCap className="w-3.5 h-3.5 text-cobalt" />
                    <span>{ABOUT_CONTENT.identity.university}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 text-sm leading-relaxed text-ink/90">
                {ABOUT_CONTENT.identity.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>

            {/* My Story */}
            <section className="p-4 bg-cream border border-ink/25 rounded-[6px] space-y-2.5">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-cobalt">
                My Story · {ABOUT_CONTENT.story.heading}
              </h3>
              <div className="space-y-2 text-xs sm:text-sm leading-relaxed text-ink/90">
                {ABOUT_CONTENT.story.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>

            {/* How I Build */}
            <section className="p-4 bg-white border border-ink/25 rounded-[6px] space-y-2.5">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-cobalt">
                How I Build · {ABOUT_CONTENT.howIBuild.heading}
              </h3>
              <ol className="space-y-1.5 text-xs text-ink/90">
                {ABOUT_CONTENT.howIBuild.steps.map((step, i) => (
                  <li key={step} className="flex items-start gap-2">
                    <span className="font-mono text-[10px] font-bold text-cobalt mt-0.5">
                      0{i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <p className="pt-1 text-xs font-medium text-cobalt">
                {ABOUT_CONTENT.howIBuild.closing[1]}
              </p>
            </section>

            {/* What Interests Me */}
            <section className="p-4 bg-cream border border-ink/25 rounded-[6px] space-y-2.5">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-cobalt">
                What Interests Me
              </h3>
              <div className="space-y-2">
                {ABOUT_CONTENT.interests.items.map((item) => (
                  <div key={item.id} className="p-2.5 bg-paper border border-ink/15 rounded-[4px]">
                    <div className="font-display font-bold text-xs">{item.title}</div>
                    <p className="text-[11px] text-ink/80 mt-0.5">{item.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Where I'm Heading & Personality */}
            <section className="p-4 bg-white border border-ink/25 rounded-[6px] space-y-2.5">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-cobalt">
                Where I&apos;m Heading · {ABOUT_CONTENT.direction.heading}
              </h3>
              <div className="space-y-2 text-xs leading-relaxed text-ink/90">
                {ABOUT_CONTENT.direction.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="pt-2 border-t border-ink/15 space-y-1">
                <p className="font-display font-bold text-xs text-ink">
                  {ABOUT_CONTENT.personality.tagline}
                </p>
                <p className="text-xs text-ink/80">
                  {ABOUT_CONTENT.personality.paragraphs[2]}
                </p>
              </div>
            </section>
          </div>
        )}

        {tab === "skills" && (
          <div className="space-y-4">
            <div>
              <h2 className="font-display text-2xl font-bold">Skills Explorer</h2>
              <p className="text-xs text-muted mt-0.5">
                Technologies grounded in real shipped &amp; prototype builds.
              </p>
            </div>
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat.id} className="p-4 bg-cream border-2 border-ink space-y-3">
                <div>
                  <h3 className="font-mono text-xs font-bold tracking-widest text-cobalt uppercase">
                    {cat.title}
                  </h3>
                  <p className="text-[11px] text-muted mt-0.5">{cat.subtitle}</p>
                </div>
                <div className="space-y-2">
                  {cat.skills.map((s) => (
                    <div
                      key={s.name}
                      className="p-2.5 bg-paper border border-ink/25 rounded-[4px] space-y-1.5"
                    >
                      <div className="font-display font-bold text-sm">{s.name}</div>
                      <p className="text-xs text-ink/80">{s.oneLiner}</p>
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {s.projects.map((p) => (
                          <button
                            key={p.slug}
                            type="button"
                            onClick={() => setActiveSlug(p.slug)}
                            className="px-2 py-0.5 bg-cream border border-ink/25 font-mono text-[10px] font-semibold text-cobalt cursor-pointer"
                          >
                            {p.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "more" && (
          <div className="space-y-5">
            <h2 className="font-display text-2xl font-bold">Resume, Log &amp; Contact</h2>

            <div className="p-4 bg-cream border-2 border-ink space-y-3">
              <div className="flex items-center gap-2 font-display font-bold">
                <Mail className="w-4 h-4 text-coral" /> Contact &amp; Socials
              </div>
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="block font-mono text-xs text-cobalt underline"
              >
                {PROFILE.contact.email}
              </a>
              <div className="flex flex-wrap gap-2 pt-1 text-xs font-mono">
                <a
                  href="https://wa.me/917093915878?text=Hey%20Satya!%20I%20found%20your%20portfolio%20and%20wanted%20to%20connect."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 bg-[#ecfdf3] border border-[#86efac] text-[#15803d] font-semibold rounded-[3px]"
                >
                  WhatsApp
                </a>
                <a
                  href="tel:+917093915878"
                  className="px-2.5 py-1 bg-[#eef4ff] border border-[#b7ccf5] text-[#0054e3] font-semibold rounded-[3px]"
                >
                  Call (+91 7093915878)
                </a>
                <a
                  href={PROFILE.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 bg-[#eff6ff] border border-[#93c5fd] text-[#0a66c2] font-semibold rounded-[3px]"
                >
                  LinkedIn
                </a>
                <a
                  href={PROFILE.contact.githubPrimary}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 bg-paper border border-ink/30 rounded-[3px]"
                >
                  GitHub
                </a>
                <a
                  href="https://www.instagram.com/urstrulysatya07"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 bg-[#fdf2f8] border border-[#f9a8d4] text-[#be185d] font-semibold rounded-[3px]"
                >
                  Instagram
                </a>
                <a
                  href="https://letterboxd.com/satyyyyyy/qr/?optionalTracking=off"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 bg-[#f0fdf4] border border-[#4ade80] text-[#166534] font-semibold rounded-[3px]"
                >
                  Letterboxd
                </a>
              </div>
            </div>

            <div className="p-4 bg-cream border-2 border-ink space-y-2">
              <div className="flex items-center gap-2 font-display font-bold">
                <FileText className="w-4 h-4 text-cobalt" /> Resume
              </div>
              <p className="text-xs text-muted">
                {PROFILE.resume.hasResumePdf
                  ? "PDF ready for download."
                  : `Drop your PDF at public${PROFILE.resume.pdfPath} to activate downloads.`}
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-lg">Build Log (Templates)</h3>
              {BUILD_LOG_ENTRIES.slice(0, 2).map((entry) => (
                <div key={entry.id} className="p-3 bg-cream border border-ink text-xs space-y-1">
                  <div className="font-mono font-bold text-cobalt">{entry.project}</div>
                  <div className="text-muted">{entry.date}</div>
                  <p>{entry.whatChanged}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Bottom mobile tab bar */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 left-0 right-0 z-40 bg-paper border-t-2 border-ink grid grid-cols-5 h-16"
      >
        {[
          { id: "home" as const, label: "Home", icon: Home },
          { id: "projects" as const, label: "Projects", icon: FolderOpen },
          { id: "about" as const, label: "About", icon: User },
          { id: "skills" as const, label: "Skills", icon: Wrench },
          { id: "more" as const, label: "More", icon: MoreHorizontal },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`flex flex-col items-center justify-center gap-1 text-[10px] font-display font-bold cursor-pointer ${
                active ? "bg-cobalt text-paper" : "text-ink"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
