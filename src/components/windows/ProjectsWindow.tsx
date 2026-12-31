"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  Clock,
  Compass,
  Cpu,
  ExternalLink,
  Eye,
  Filter,
  FlaskConical,
  Github,
  Layers,
  Lock,
  Network,
  Search,
  Shuffle,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { PROJECTS, type Project, type ProjectStatus } from "@/data/projects";
import {
  buildVerifiedTechMap,
  getLabProjects,
  getProjectCategories,
  LAB_CATEGORIES,
  type LabCategoryId,
} from "@/data/innovationLab";
import { StatusBadge } from "../shared/StatusBadge";
import { useWindowManager } from "../desktop/WindowManagerContext";

type LabMode = "exhibition" | "tech-map" | "timeline" | "discover";

const CATEGORY_ICON: Record<LabCategoryId, typeof Layers> = {
  fullstack: Layers,
  "agentic-ai": Brain,
  "mobile-desktop": Smartphone,
  creative: Sparkles,
  vision: Eye,
  experiments: FlaskConical,
};

const ACCENT_STYLES: Record<
  string,
  { border: string; badge: string; text: string; bg: string }
> = {
  cobalt: {
    border: "border-t-[#0054e3]",
    badge: "bg-[#eef4ff] text-[#0054e3] border-[#b7ccf5]",
    text: "text-[#0054e3]",
    bg: "bg-[#f4f8ff]",
  },
  indigo: {
    border: "border-t-[#4338ca]",
    badge: "bg-[#eef2ff] text-[#3730a3] border-[#a5b4fc]",
    text: "text-[#3730a3]",
    bg: "bg-[#f5f7ff]",
  },
  botanical: {
    border: "border-t-[#174d3c]",
    badge: "bg-[#ecfdf5] text-[#174d3c] border-[#a7f3d0]",
    text: "text-[#174d3c]",
    bg: "bg-[#f3fbf7]",
  },
  coral: {
    border: "border-t-[#c74137]",
    badge: "bg-[#fff1f2] text-[#be123c] border-[#fecdd3]",
    text: "text-[#c74137]",
    bg: "bg-[#fff7f7]",
  },
  amber: {
    border: "border-t-[#b45309]",
    badge: "bg-[#fffbeb] text-[#b45309] border-[#fde68a]",
    text: "text-[#b45309]",
    bg: "bg-[#fffdf5]",
  },
  ink: {
    border: "border-t-[#374151]",
    badge: "bg-[#f3f4f6] text-[#1f2937] border-[#d1d5db]",
    text: "text-[#1f2937]",
    bg: "bg-[#f9fafb]",
  },
};

const MAJOR_SLUGS = ["tapmenu", "schoolride", "dayslip", "truelabel"];

export function ProjectsWindow() {
  const { openProjectCaseStudy } = useWindowManager();
  const prefersReducedMotion = useReducedMotion();

  const [labMode, setLabMode] = useState<LabMode>("exhibition");
  const [activeCategoryId, setActiveCategoryId] = useState<LabCategoryId | null>(null);
  const [selectedTech, setSelectedTech] = useState<string>("Next.js");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | ProjectStatus>("ALL");
  const [tierFilter, setTierFilter] = useState<"all" | "major" | "experiments">("all");
  const [categoryFilter, setCategoryFilter] = useState<"all" | LabCategoryId>("all");

  const categoriesRef = useRef<HTMLDivElement>(null);

  const techMap = useMemo(() => buildVerifiedTechMap(), []);
  const majorProjects = useMemo(
    () =>
      MAJOR_SLUGS.map((s) => PROJECTS.find((p) => p.slug === s)).filter(
        (p): p is Project => Boolean(p)
      ),
    []
  );

  const activeCategory = useMemo(
    () => LAB_CATEGORIES.find((c) => c.id === activeCategoryId) ?? null,
    [activeCategoryId]
  );

  const activeCategoryProjects = useMemo(
    () => (activeCategory ? getLabProjects(activeCategory.slugs) : []),
    [activeCategory]
  );

  const activeCategoryTechs = useMemo(() => {
    const set = new Set<string>();
    for (const p of activeCategoryProjects) {
      for (const t of p.technologies) set.add(t);
    }
    return Array.from(set);
  }, [activeCategoryProjects]);

  const selectedTechNode = useMemo(
    () => techMap.find((n) => n.tech === selectedTech) ?? techMap[0],
    [selectedTech, techMap]
  );

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (tierFilter === "major" && p.tier !== "flagship") return false;
      if (tierFilter === "experiments" && p.tier === "flagship") return false;
      if (statusFilter !== "ALL" && !p.statuses.includes(statusFilter)) return false;
      if (categoryFilter !== "all") {
        const cat = LAB_CATEGORIES.find((c) => c.id === categoryFilter);
        if (!cat?.slugs.includes(p.slug)) return false;
      }
      if (!q) return true;
      const cats = getProjectCategories(p.slug)
        .map((c) => c.title.toLowerCase())
        .join(" ");
      return (
        p.title.toLowerCase().includes(q) ||
        p.shortTitle.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        cats.includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q)) ||
        p.features.some((f) => f.toLowerCase().includes(q))
      );
    });
  }, [categoryFilter, searchQuery, statusFilter, tierFilter]);

  const handleSurpriseMe = () => {
    const random = PROJECTS[Math.floor(Math.random() * PROJECTS.length)];
    if (random) openProjectCaseStudy(random.slug);
  };

  const renderExhibitActions = (project: Project) => (
    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#e2dfd2]">
      <button
        type="button"
        onClick={() => openProjectCaseStudy(project.slug)}
        className="xp-btn-primary inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[12px] font-bold cursor-pointer"
      >
        <span>Inspect Exhibit</span>
        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
      </button>

      <div className="flex items-center gap-3 text-[12px] font-mono">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#0054e3] hover:underline font-semibold"
          >
            <span>Live</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
        )}
        {project.repoUrl ? (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#171717] hover:underline font-semibold"
          >
            <Github className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Code</span>
          </a>
        ) : project.repoPrivate ? (
          <span className="inline-flex items-center gap-1 text-[#5c594e]">
            <Lock className="w-3 h-3" aria-hidden="true" />
            <span>Private</span>
          </span>
        ) : null}
      </div>
    </div>
  );

  return (
    <div className="min-h-full bg-[#f5f3ea] text-[#171717] flex flex-col">
      {/* Windows XP Innovation Lab Top Bar */}
      <header className="bg-[#ece9d8] border-b border-[#aca899] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5 sticky top-0 z-20">
        <div className="flex flex-wrap items-center gap-2">
          {activeCategory ? (
            <button
              type="button"
              onClick={() => setActiveCategoryId(null)}
              className="xp-btn inline-flex items-center gap-1.5 px-3 py-1 font-mono text-[12px] font-bold cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#0054e3]" aria-hidden="true" />
              <span>BACK TO ALL PROJECTS</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 font-mono text-[12px] font-bold text-[#0a246a]">
              <Cpu className="w-4 h-4 text-[#0054e3]" aria-hidden="true" />
              <span>SATYA.OS // DEVELOPER INNOVATION LAB</span>
            </div>
          )}

          {/* Mode Tabs */}
          <nav
            aria-label="Innovation Lab views"
            className="flex flex-wrap items-center gap-1 ml-1"
          >
            {(
              [
                { id: "exhibition", label: "Exhibition", icon: Compass },
                { id: "tech-map", label: "Tech Map", icon: Network },
                { id: "timeline", label: "Timeline", icon: Clock },
                { id: "discover", label: "Search & Filter", icon: Filter },
              ] as { id: LabMode; label: string; icon: typeof Compass }[]
            ).map((tab) => {
              const Icon = tab.icon;
              const isActive = labMode === tab.id && !activeCategory;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveCategoryId(null);
                    setLabMode(tab.id);
                  }}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[3px] text-[12.5px] font-semibold border cursor-pointer transition-colors ${
                    isActive
                      ? "bg-[#316ac5] text-white border-[#0a246a]"
                      : "bg-white/75 text-[#171717] border-[#aca899] hover:bg-white"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Surprise Me Button */}
        <button
          type="button"
          onClick={handleSurpriseMe}
          className="xp-btn inline-flex items-center gap-1.5 px-3 py-1 font-mono text-[11.5px] font-bold text-[#0a246a] cursor-pointer"
        >
          <Shuffle className="w-3.5 h-3.5 text-[#c74137]" aria-hidden="true" />
          <span>SHOW ME SOMETHING INTERESTING</span>
        </button>
      </header>

      {/* Main Content */}
      <div className="flex-1 p-5 sm:p-7 space-y-7">
        <AnimatePresence mode="wait">
          {/* DEDICATED CATEGORY EXPERIENCE */}
          {activeCategory ? (
            <motion.div
              key={`cat-${activeCategory.id}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
              className="space-y-6"
            >
              {/* Quick Category Switcher Strip */}
              <div className="flex flex-wrap gap-1.5">
                {LAB_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategoryId(cat.id)}
                    className={`px-2.5 py-1 rounded-[3px] font-mono text-[11.5px] font-semibold border cursor-pointer ${
                      cat.id === activeCategory.id
                        ? "bg-[#316ac5] text-white border-[#0a246a]"
                        : "bg-white text-[#171717] border-[#aca899] hover:bg-[#eef4ff]"
                    }`}
                  >
                    {cat.number} · {cat.title}
                  </button>
                ))}
              </div>

              {/* Category Hero Panel */}
              {(() => {
                const style = ACCENT_STYLES[activeCategory.accent];
                const Icon = CATEGORY_ICON[activeCategory.id];
                return (
                  <section
                    className={`bg-white border border-[#aca899] border-t-[5px] ${style.border} p-5 sm:p-6 space-y-4`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-10 h-10 rounded-[5px] border flex items-center justify-center shrink-0 ${style.badge}`}
                        >
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div>
                          <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#5c594e]">
                            CATEGORY {activeCategory.number} · {activeCategoryProjects.length}{" "}
                            EXHIBITS
                          </div>
                          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                            {activeCategory.title}
                          </h2>
                          <p className={`font-serif italic text-lg ${style.text}`}>
                            {activeCategory.subtitle}
                          </p>
                        </div>
                      </div>
                    </div>

                    <p className="text-[14.5px] leading-relaxed text-[#222222] max-w-3xl">
                      {activeCategory.description}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-2">
                      <div className="p-3.5 bg-[#f8f6ef] border border-[#d5d0be] rounded-[4px]">
                        <div className="font-mono text-[11px] font-bold uppercase text-[#0054e3]">
                          Why I Explore This
                        </div>
                        <p className="mt-1 text-[13px] leading-relaxed text-[#2b2a27]">
                          {activeCategory.whyExplore}
                        </p>
                      </div>
                      <div className="p-3.5 bg-[#f8f6ef] border border-[#d5d0be] rounded-[4px]">
                        <div className="font-mono text-[11px] font-bold uppercase text-[#174d3c]">
                          What I Implemented
                        </div>
                        <p className="mt-1 text-[13px] leading-relaxed text-[#2b2a27]">
                          {activeCategory.whatImplemented}
                        </p>
                      </div>
                      <div className="p-3.5 bg-[#f8f6ef] border border-[#d5d0be] rounded-[4px]">
                        <div className="font-mono text-[11px] font-bold uppercase text-[#c74137]">
                          Engineering Challenges
                        </div>
                        <p className="mt-1 text-[13px] leading-relaxed text-[#2b2a27]">
                          {activeCategory.challenges}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <span className="font-mono text-[11px] font-bold text-[#5c594e] mr-1">
                        Verified Stack:
                      </span>
                      {activeCategoryTechs.map((tech) => (
                        <button
                          key={tech}
                          type="button"
                          onClick={() => {
                            setActiveCategoryId(null);
                            setSelectedTech(tech);
                            setLabMode("tech-map");
                          }}
                          className="px-2 py-0.5 bg-[#ece9d8] hover:bg-[#316ac5] hover:text-white border border-[#aca899] font-mono text-[11.5px] cursor-pointer"
                        >
                          {tech}
                        </button>
                      ))}
                    </div>
                  </section>
                );
              })()}

              {/* Category Project Exhibits */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {activeCategoryProjects.map((project) => (
                  <article
                    key={project.slug}
                    className="bg-white border border-[#aca899] rounded-[5px] overflow-hidden flex flex-col justify-between shadow-xs"
                  >
                    <div>
                      <div className="aspect-[16/9] bg-[#eae6d7] border-b border-[#d5d0be] overflow-hidden relative">
                        <img
                          src={project.coverImage}
                          alt={project.title}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                        {project.tier === "flagship" && (
                          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-[#0054e3] text-white font-mono text-[10.5px] font-bold uppercase">
                            Major Project
                          </span>
                        )}
                      </div>
                      <div className="p-4 sm:p-5 space-y-2.5">
                        <div className="flex flex-wrap gap-1">
                          {project.statuses.map((s) => (
                            <StatusBadge key={s} status={s} />
                          ))}
                        </div>
                        <div>
                          <h3 className="font-display font-bold text-xl text-[#171717]">
                            {project.title}
                          </h3>
                          <p className="font-serif italic text-[17px] text-[#0054e3]">
                            {project.tagline}
                          </p>
                        </div>
                        <p className="text-[13.5px] leading-relaxed text-[#2b2a27]">
                          {project.summary}
                        </p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {project.technologies.map((t) => (
                            <span
                              key={t}
                              className="px-2 py-0.5 bg-[#f5f3ea] border border-[#d5d0be] font-mono text-[11px]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="px-4 sm:px-5 pb-4">{renderExhibitActions(project)}</div>
                  </article>
                ))}
              </div>
            </motion.div>
          ) : labMode === "exhibition" ? (
            /* 1. OPENING EXPERIENCE & 6 CATEGORIES */
            <motion.div
              key="exhibition-home"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              className="space-y-8"
            >
              {/* Exhibition Opening Banner */}
              <section className="xp-welcome-inset p-5 sm:p-7 space-y-5">
                <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.9fr] gap-6 items-center">
                  <div className="space-y-3.5">
                    <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-[3px] bg-[#eef4ff] border border-[#b7ccf5] font-mono text-[11px] font-bold text-[#0054e3]">
                      <span>EXHIBITION INTRODUCTION · WELCOME TO MY WORKSPACE</span>
                    </div>
                    <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.06] text-[#171717]">
                      IDEAS INTO INTERACTIVE REALITY.
                    </h1>
                    <p className="text-[14.5px] leading-[1.65] text-[#2b2a27]">
                      I don&apos;t like keeping ideas on paper. I like exploring them,
                      experimenting with technology, and turning them into something
                      people can actually use.
                    </p>
                    <p className="text-[14.5px] leading-[1.65] text-[#2b2a27]">
                      From full-stack applications and cross-platform software to
                      creative experiences and agentic AI experiments, here&apos;s a
                      collection of things I&apos;ve been building.
                    </p>

                    <div className="pt-1 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          categoriesRef.current?.scrollIntoView({ behavior: "smooth" })
                        }
                        className="xp-btn-primary inline-flex items-center gap-2 px-4 py-2 font-mono text-[12.5px] font-bold cursor-pointer"
                      >
                        <span>EXPLORE MY WORK</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setLabMode("tech-map")}
                        className="xp-btn inline-flex items-center gap-2 px-4 py-2 font-mono text-[12.5px] font-bold cursor-pointer"
                      >
                        <Network className="w-4 h-4 text-[#0054e3]" aria-hidden="true" />
                        <span>DISCOVER WHAT I BUILD</span>
                      </button>
                    </div>
                  </div>

                  {/* Compact Verified Lab Statistics + Visual Mosaic */}
                  <div className="xp-welcome-dialog-box p-4 space-y-3">
                    <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0a246a] border-b border-[#d5d0be] pb-1.5">
                      Verified Lab Index
                    </div>
                    <div className="grid grid-cols-2 gap-2.5 text-[12.5px]">
                      <div className="p-2.5 bg-white border border-[#d5d0be] rounded-[3px]">
                        <div className="font-mono text-[10.5px] text-[#5c594e]">
                          Total Projects
                        </div>
                        <div className="font-display text-xl font-bold text-[#0054e3]">
                          {PROJECTS.length}
                        </div>
                      </div>
                      <div className="p-2.5 bg-white border border-[#d5d0be] rounded-[3px]">
                        <div className="font-mono text-[10.5px] text-[#5c594e]">
                          Major Projects
                        </div>
                        <div className="font-display text-xl font-bold text-[#174d3c]">
                          {majorProjects.length}
                        </div>
                      </div>
                      <div className="p-2.5 bg-white border border-[#d5d0be] rounded-[3px]">
                        <div className="font-mono text-[10.5px] text-[#5c594e]">
                          Technology Areas
                        </div>
                        <div className="font-display text-xl font-bold text-[#171717]">
                          {LAB_CATEGORIES.length}
                        </div>
                      </div>
                      <div className="p-2.5 bg-white border border-[#d5d0be] rounded-[3px]">
                        <div className="font-mono text-[10.5px] text-[#5c594e]">
                          Verified Techs
                        </div>
                        <div className="font-display text-xl font-bold text-[#c74137]">
                          {techMap.length}
                        </div>
                      </div>
                    </div>
                    <div className="text-[12px] text-[#4a473d]">
                      <strong>Focus:</strong> Software, Products &amp; AI Systems
                    </div>
                  </div>
                </div>
              </section>

              {/* 2. SIX INTERACTIVE CATEGORIES */}
              <section ref={categoriesRef} className="space-y-3.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-display text-xl font-bold text-[#171717]">
                    Discover My World · 6 Innovation Areas
                  </h2>
                  <span className="font-mono text-[12px] text-[#5c594e]">
                    Select a category to enter its exhibition
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {LAB_CATEGORIES.map((cat) => {
                    const style = ACCENT_STYLES[cat.accent];
                    const Icon = CATEGORY_ICON[cat.id];
                    const catProjects = getLabProjects(cat.slugs);
                    const catTechs = Array.from(
                      new Set(catProjects.flatMap((p) => p.technologies))
                    ).slice(0, 5);

                    return (
                      <article
                        key={cat.id}
                        className={`bg-white border border-[#aca899] border-t-[5px] ${style.border} rounded-[4px] p-4 sm:p-5 flex flex-col justify-between gap-4 ${
                          cat.featured ? "ring-2 ring-[#4338ca]/25" : ""
                        }`}
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <div
                                className={`w-9 h-9 rounded-[4px] border flex items-center justify-center shrink-0 ${style.badge}`}
                              >
                                <Icon className="w-4.5 h-4.5" aria-hidden="true" />
                              </div>
                              <div>
                                <div className="font-mono text-[10.5px] font-bold text-[#5c594e]">
                                  CATEGORY {cat.number}
                                  {cat.featured ? " · KEY EXPLORATION" : ""}
                                </div>
                                <h3 className="font-display font-bold text-[15.5px] leading-tight text-[#171717]">
                                  {cat.title}
                                </h3>
                              </div>
                            </div>
                            <span
                              className={`px-2 py-0.5 rounded-[3px] border font-mono text-[11px] font-bold shrink-0 ${style.badge}`}
                            >
                              {catProjects.length} projects
                            </span>
                          </div>

                          <p className={`font-serif italic text-[16px] ${style.text}`}>
                            {cat.subtitle}
                          </p>
                          <p className="text-[13.5px] leading-relaxed text-[#2b2a27]">
                            {cat.description}
                          </p>

                          <div className="flex flex-wrap gap-1.5">
                            {catTechs.map((t) => (
                              <span
                                key={t}
                                className="px-2 py-0.5 bg-[#f5f3ea] border border-[#d5d0be] font-mono text-[11px]"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="pt-3 border-t border-[#e2dfd2] flex flex-wrap items-center justify-between gap-2">
                          <div className="text-[12px] text-[#5c594e]">
                            <strong>Featured:</strong>{" "}
                            {catProjects
                              .slice(0, 2)
                              .map((p) => p.shortTitle)
                              .join(", ")}
                          </div>
                          <button
                            type="button"
                            onClick={() => setActiveCategoryId(cat.id)}
                            className="xp-btn-primary inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[12px] font-bold cursor-pointer"
                          >
                            <span>Explore Area</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>

              {/* 5. SPECIAL SPOTLIGHT FOR FOUR MAJOR PROJECTS */}
              <section className="space-y-3.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#d5d0be] pb-2">
                  <h2 className="font-display text-xl font-bold text-[#171717]">
                    Major Product Exhibits (Top 4)
                  </h2>
                  <span className="font-mono text-[12px] text-[#5c594e]">
                    TapMenu · SchoolRide · DaySlip · TrueLabel
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {majorProjects.map((project, idx) => (
                    <article
                      key={project.slug}
                      className="bg-white border border-[#aca899] rounded-[5px] overflow-hidden flex flex-col justify-between"
                    >
                      <div>
                        <div className="aspect-[16/9] bg-[#eae6d7] border-b border-[#d5d0be] overflow-hidden relative">
                          <img
                            src={project.coverImage}
                            alt={project.title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-[#0a246a] text-white font-mono text-[10.5px] font-bold">
                            EXHIBIT 0{idx + 1}
                          </span>
                        </div>
                        <div className="p-4 space-y-2">
                          <div className="flex flex-wrap gap-1">
                            {project.statuses.map((s) => (
                              <StatusBadge key={s} status={s} />
                            ))}
                          </div>
                          <h3 className="font-display font-bold text-lg text-[#171717]">
                            {project.title}
                          </h3>
                          <p className="font-serif italic text-[16px] text-[#0054e3]">
                            {project.tagline}
                          </p>
                          <p className="text-[13px] text-[#2b2a27] leading-relaxed">
                            {project.summary}
                          </p>
                        </div>
                      </div>
                      <div className="px-4 pb-4">{renderExhibitActions(project)}</div>
                    </article>
                  ))}
                </div>
              </section>
            </motion.div>
          ) : labMode === "tech-map" ? (
            /* 6A. INTERACTIVE TECHNOLOGY MAP */
            <motion.div
              key="tech-map"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-5"
            >
              <div className="xp-welcome-inset p-5 space-y-1.5">
                <h2 className="font-display text-2xl font-bold">
                  Technology Relationship Map
                </h2>
                <p className="text-[14px] text-[#4a473d]">
                  Click any verified technology to see which projects genuinely use it.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-5 items-start">
                <div className="bg-white border border-[#aca899] p-4 rounded-[5px] flex flex-wrap gap-2">
                  {techMap.map((node) => {
                    const active = selectedTechNode?.tech === node.tech;
                    return (
                      <button
                        key={node.tech}
                        type="button"
                        onClick={() => setSelectedTech(node.tech)}
                        className={`px-3 py-1.5 rounded-[4px] border font-mono text-[12px] font-semibold cursor-pointer transition-colors ${
                          active
                            ? "bg-[#316ac5] text-white border-[#0a246a]"
                            : "bg-[#f5f3ea] text-[#171717] border-[#ccc7b5] hover:bg-[#eef4ff]"
                        }`}
                      >
                        {node.tech}{" "}
                        <span className="opacity-75">({node.projects.length})</span>
                      </button>
                    );
                  })}
                </div>

                {selectedTechNode && (
                  <div className="bg-white border border-[#aca899] p-5 rounded-[5px] space-y-4">
                    <div className="border-b border-[#e2dfd2] pb-2.5">
                      <div className="font-mono text-[11px] font-bold uppercase text-[#0054e3]">
                        Connected Projects
                      </div>
                      <h3 className="font-display text-xl font-bold">
                        {selectedTechNode.tech} → {selectedTechNode.projects.length}{" "}
                        {selectedTechNode.projects.length === 1 ? "Project" : "Projects"}
                      </h3>
                    </div>

                    <div className="space-y-3">
                      {selectedTechNode.projects.map((p) => (
                        <div
                          key={p.slug}
                          className="p-3.5 bg-[#f8f6ef] border border-[#d5d0be] rounded-[4px] flex flex-wrap items-center justify-between gap-3"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-display font-bold text-[15px]">
                                {p.shortTitle}
                              </span>
                              <StatusBadge status={p.statuses[0]} />
                            </div>
                            <p className="text-[12.5px] text-[#4a473d] mt-0.5">
                              {p.tagline}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => openProjectCaseStudy(p.slug)}
                            className="xp-btn-primary px-3 py-1.5 font-mono text-[11.5px] font-bold cursor-pointer shrink-0"
                          >
                            Open Exhibit →
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ) : labMode === "timeline" ? (
            /* 6B. PROJECT EVOLUTION TIMELINE (HONEST, NO INVENTED DATES) */
            <motion.div
              key="timeline"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-5"
            >
              <div className="xp-welcome-inset p-5 space-y-1.5">
                <h2 className="font-display text-2xl font-bold">
                  Project-Building Evolution
                </h2>
                <p className="text-[14px] text-[#4a473d]">
                  Organized by verified project tier and current implementation status
                  (no fabricated dates or milestones).
                </p>
              </div>

              <div className="space-y-3 border-l-2 border-[#0054e3] pl-5 ml-2">
                {PROJECTS.map((project, i) => {
                  const cats = getProjectCategories(project.slug);
                  return (
                    <div
                      key={project.slug}
                      className="relative bg-white border border-[#aca899] rounded-[4px] p-4 flex flex-wrap items-center justify-between gap-3"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -left-[27px] top-5 w-3 h-3 rounded-full bg-[#0054e3] border-2 border-white"
                      />
                      <div className="space-y-1 min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[11px] font-bold text-[#0054e3]">
                            #{String(i + 1).padStart(2, "0")} ·{" "}
                            {project.tier.toUpperCase()}
                          </span>
                          {project.statuses.map((s) => (
                            <StatusBadge key={s} status={s} />
                          ))}
                        </div>
                        <h3 className="font-display font-bold text-[16px]">
                          {project.title}
                        </h3>
                        <p className="text-[13px] text-[#4a473d]">
                          {cats.map((c) => c.title).join(" · ")} — {project.tagline}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => openProjectCaseStudy(project.slug)}
                        className="xp-btn px-3 py-1.5 font-mono text-[12px] font-bold cursor-pointer shrink-0"
                      >
                        Inspect →
                      </button>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            /* 6C & 6E. SEARCH & DISCOVERY FILTERS */
            <motion.div
              key="discover"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-5"
            >
              <div className="xp-welcome-inset p-4 sm:p-5 space-y-3.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative flex-1 min-w-[220px]">
                    <Search
                      className="w-4 h-4 text-[#5c594e] absolute left-3 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search projects, tech, features, categories..."
                      aria-label="Search all projects"
                      className="w-full pl-9 pr-3 py-2 bg-white border border-[#7f9db9] rounded-[3px] text-[13.5px] focus:outline-2 focus:outline-[#0054e3]"
                    />
                  </div>

                  <select
                    aria-label="Filter by category"
                    value={categoryFilter}
                    onChange={(e) =>
                      setCategoryFilter(e.target.value as "all" | LabCategoryId)
                    }
                    className="px-3 py-2 bg-white border border-[#7f9db9] rounded-[3px] text-[13px]"
                  >
                    <option value="all">All Categories</option>
                    {LAB_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                  </select>

                  <select
                    aria-label="Filter by status"
                    value={statusFilter}
                    onChange={(e) =>
                      setStatusFilter(e.target.value as "ALL" | ProjectStatus)
                    }
                    className="px-3 py-2 bg-white border border-[#7f9db9] rounded-[3px] text-[13px]"
                  >
                    <option value="ALL">All Statuses</option>
                    <option value="LIVE">LIVE</option>
                    <option value="LOCAL PROTOTYPE">LOCAL PROTOTYPE</option>
                    <option value="IN DEVELOPMENT">IN DEVELOPMENT</option>
                    <option value="EXPERIMENTAL">EXPERIMENTAL</option>
                  </select>

                  <div className="flex items-center gap-1">
                    {(
                      [
                        { id: "all", label: "All" },
                        { id: "major", label: "Major (4)" },
                        { id: "experiments", label: "Other (7)" },
                      ] as const
                    ).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTierFilter(t.id)}
                        className={`px-2.5 py-1.5 rounded-[3px] border font-mono text-[11.5px] font-semibold cursor-pointer ${
                          tierFilter === t.id
                            ? "bg-[#316ac5] text-white border-[#0a246a]"
                            : "bg-white text-[#171717] border-[#aca899]"
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {filteredProjects.length === 0 ? (
                <div className="p-10 bg-white border border-[#aca899] text-center space-y-2">
                  <p className="font-display font-bold text-lg">
                    No matching exhibits found
                  </p>
                  <p className="text-[13.5px] text-[#5c594e]">
                    Try clearing one of your active filters or searching another
                    technology.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setCategoryFilter("all");
                      setStatusFilter("ALL");
                      setTierFilter("all");
                    }}
                    className="xp-btn px-3.5 py-1.5 font-mono text-[12px] font-bold cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredProjects.map((project) => (
                    <article
                      key={project.slug}
                      className="bg-white border border-[#aca899] rounded-[4px] p-4 flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-2">
                        <div className="flex flex-wrap gap-1">
                          {project.statuses.map((s) => (
                            <StatusBadge key={s} status={s} />
                          ))}
                        </div>
                        <h3 className="font-display font-bold text-lg">
                          {project.title}
                        </h3>
                        <p className="font-serif italic text-[15.5px] text-[#0054e3]">
                          {project.tagline}
                        </p>
                        <p className="text-[13px] text-[#2b2a27]">
                          {project.summary}
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {project.technologies.map((t) => (
                            <span
                              key={t}
                              className="px-1.5 py-0.5 bg-[#f5f3ea] border border-[#d5d0be] font-mono text-[11px]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                      {renderExhibitActions(project)}
                    </article>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
