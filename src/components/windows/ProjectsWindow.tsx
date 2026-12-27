"use client";

import { useState } from "react";
import { AlertTriangle, ArrowRight, ExternalLink, Github, Lock } from "lucide-react";
import { PROJECTS, type ProjectTier } from "@/data/projects";
import { StatusBadge } from "../shared/StatusBadge";
import { useWindowManager } from "../desktop/WindowManagerContext";

type Filter = "all" | ProjectTier;

export function ProjectsWindow() {
  const { openProjectCaseStudy } = useWindowManager();
  const [filter, setFilter] = useState<Filter>("all");

  const visible = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.tier === filter);

  const tabs: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: "All Projects", count: PROJECTS.length },
    { id: "flagship", label: "Flagship", count: PROJECTS.filter((p) => p.tier === "flagship").length },
    { id: "secondary", label: "Secondary", count: PROJECTS.filter((p) => p.tier === "secondary").length },
    { id: "creative", label: "Creative", count: PROJECTS.filter((p) => p.tier === "creative").length },
  ];

  return (
    <div className="p-5 sm:p-6 bg-paper space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-ink pb-3">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight">My Projects</h2>
          <p className="text-xs text-muted font-mono">
            11 documented builds · Honest statuses · Click any project for full case study
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-2.5 py-1 text-xs font-mono font-semibold border border-ink cursor-pointer transition-colors ${
                filter === tab.id
                  ? "bg-cobalt text-paper"
                  : "bg-cream text-ink hover:bg-cream-deep"
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visible.map((project) => (
          <article
            key={project.slug}
            className="flex flex-col bg-cream border-2 border-ink overflow-hidden hover:shadow-[4px_4px_0_#171717] transition-shadow"
          >
            <div className="aspect-[16/9] bg-paper border-b border-ink/25 overflow-hidden relative">
              <img
                src={project.coverImage}
                alt={project.title}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-2 left-2 px-2 py-0.5 bg-paper/95 border border-ink text-[10px] font-mono font-bold uppercase">
                {project.tier}
              </span>
            </div>

            <div className="p-4 flex flex-col flex-1 gap-2.5">
              <div className="flex flex-wrap gap-1">
                {project.statuses.map((s) => (
                  <StatusBadge key={s} status={s} />
                ))}
              </div>

              <div>
                <h3 className="font-display font-bold text-lg leading-tight">
                  {project.title}
                </h3>
                <p className="font-serif italic text-base text-cobalt leading-snug mt-0.5">
                  {project.tagline}
                </p>
              </div>

              <p className="text-xs text-ink/85 leading-relaxed line-clamp-3">
                {project.summary}
              </p>

              {project.notice?.tone === "warning" && (
                <div className="flex items-start gap-1.5 text-[11px] text-coral-dark bg-coral/10 border border-coral-dark/50 px-2 py-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>QA issues open — not claimed production-ready.</span>
                </div>
              )}

              <div className="flex flex-wrap gap-1 mt-auto pt-1">
                {project.technologies.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="px-1.5 py-0.5 bg-paper border border-ink/25 font-mono text-[10px]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-ink/15">
                <button
                  type="button"
                  onClick={() => openProjectCaseStudy(project.slug)}
                  className="xp-btn-primary inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-display font-bold cursor-pointer"
                >
                  Read Case Study
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <div className="flex items-center gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-cobalt hover:underline"
                    >
                      Live <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-ink hover:underline"
                    >
                      <Github className="w-3 h-3" /> Code
                    </a>
                  ) : project.repoPrivate ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-muted">
                      <Lock className="w-3 h-3" /> Private
                    </span>
                  ) : null}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
