"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Brain,
  Cloud,
  Code2,
  Cpu,
  Database,
  Eye,
  FolderOpen,
  Globe,
  HardDrive,
  Layers,
  Layout,
  Monitor,
  Palette,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import {
  SKILL_CATEGORIES,
  type SkillIconKey,
  type SkillItem,
} from "@/data/skills";
import { useWindowManager } from "../desktop/WindowManagerContext";

const CATEGORY_ICON: Record<string, typeof Layout> = {
  frontend: Layout,
  backend: Database,
  "mobile-desktop": Smartphone,
  "ai-cv": Cpu,
  creative: Sparkles,
  "testing-deployment": ShieldCheck,
};

const SKILL_ICON: Record<SkillIconKey, typeof Globe> = {
  globe: Globe,
  code: Code2,
  palette: Palette,
  database: Database,
  server: Server,
  smartphone: Smartphone,
  monitor: Monitor,
  brain: Brain,
  eye: Eye,
  sparkles: Sparkles,
  layers: Layers,
  shield: ShieldCheck,
  terminal: Terminal,
  cloud: Cloud,
};

export function SkillsWindow() {
  const { openProjectCaseStudy } = useWindowManager();
  const prefersReducedMotion = useReducedMotion();
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    SKILL_CATEGORIES[0].id
  );
  const [selectedSkill, setSelectedSkill] = useState<{
    categoryTitle: string;
    skill: SkillItem;
  } | null>(null);

  const activeCategory =
    SKILL_CATEGORIES.find((c) => c.id === activeCategoryId) ??
    SKILL_CATEGORIES[0];

  useEffect(() => {
    if (!selectedSkill) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedSkill(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedSkill]);

  return (
    <div className="relative min-h-full bg-[#f5f3ea] text-[#171717] flex flex-col">
      {/* XP System Properties / Device Manager Address Bar */}
      <header className="bg-[#ece9d8] border-b border-[#aca899] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[13.5px] font-sans">
          <HardDrive className="w-4 h-4 text-[#0054e3] shrink-0" aria-hidden="true" />
          <span className="text-[#5c594e]">System:</span>
          <span className="bg-white border border-[#7f9db9] px-2.5 py-0.5 font-mono text-[12.5px] text-[#171717]">
            C:\System\Device Manager\{activeCategory.title}
          </span>
        </div>
        <span className="font-mono text-[12px] text-[#5c594e]">
          {activeCategory.skills.length} capabilities · Evidence-backed
        </span>
      </header>

      {/* Main Device Manager Split */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-[240px_1fr] min-h-0">
        {/* Left Category Tree */}
        <aside
          aria-label="Skill categories"
          className="bg-[#eae6d7] border-b md:border-b-0 md:border-r border-[#aca899] p-3 flex md:flex-col gap-1.5 overflow-x-auto"
        >
          <div className="hidden md:block px-2 py-1 text-[11px] font-mono font-bold uppercase tracking-wider text-[#5c594e]">
            Device Categories
          </div>
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICON[category.id] ?? Cpu;
            const isActive = category.id === activeCategory.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategoryId(category.id)}
                className={`shrink-0 md:w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-[4px] text-left text-[13.5px] font-sans font-semibold transition-colors duration-100 cursor-pointer ${
                  isActive
                    ? "bg-[#316ac5] text-white shadow-xs"
                    : "text-[#171717] hover:bg-white/75"
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? "text-[#ffd479]" : "text-[#0054e3]"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="truncate">{category.title}</span>
                </span>
                <span
                  className={`font-mono text-[11px] px-1.5 py-0.5 rounded-[3px] shrink-0 ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-[#dcd7c7] text-[#4a473d]"
                  }`}
                >
                  {category.skills.length}
                </span>
              </button>
            );
          })}

          <div className="hidden md:block mt-auto pt-4 border-t border-[#ccc7b5] px-2 text-[12px] leading-relaxed text-[#4a473d]">
            I don&apos;t just collect technologies. I explore them, apply them,
            and learn by building real software.
          </div>
        </aside>

        {/* Right Technology Evidence Pane */}
        <div className="bg-white p-5 sm:p-6 space-y-5">
          <div className="border-b border-[#e2dfd2] pb-3.5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0054e3]">
                System Capabilities
              </p>
              <h2 className="mt-0.5 font-display text-2xl font-bold tracking-[-0.02em] text-[#171717]">
                {activeCategory.title}
              </h2>
              <p className="mt-1 text-[14px] text-[#4a473d]">
                {activeCategory.subtitle}
              </p>
            </div>
            <span className="font-mono text-[12px] text-[#5c594e]">
              Click any technology to inspect evidence
            </span>
          </div>

          {activeCategory.id === "ai-cv" && (
            <section className="xp-welcome-inset p-4 sm:p-5 space-y-3">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0054e3]">
                  AGENTIC AI &amp; INTELLIGENT SYSTEMS
                </p>
                <h3 className="mt-0.5 font-display font-bold text-[17px] text-[#171717]">
                  Beyond prompting. Exploring how AI agents think, collaborate, and execute.
                </h3>
              </div>

              <div className="space-y-2 text-[13.5px] leading-relaxed text-[#2b2a27]">
                <p>
                  One of the areas I&apos;m particularly interested in is Agentic AI —
                  building systems where AI models can reason through tasks, use tools,
                  maintain context, and coordinate multiple steps to accomplish a goal.
                </p>
                <p>
                  I&apos;ve been experimenting with agent frameworks, model integrations,
                  workflow orchestration, and sandboxed execution environments (including
                  Docker for isolated execution).
                </p>
              </div>

              <div className="p-3 bg-[#eef4ff] border border-[#b7ccf5] rounded-[4px] flex flex-wrap items-center justify-between gap-3">
                <div className="text-[13px] text-[#193d94] space-y-0.5">
                  <div className="font-mono text-[11px] font-bold uppercase">
                    Where I&apos;ve applied them · My Interest
                  </div>
                  <p>
                    <strong>AI Engineering Orchestrator</strong> — Exploring multi-agent
                    coding workflows, task coordination, and controlled execution so agents
                    can plan, use tools, execute tasks, and verify results.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openProjectCaseStudy("unified-ai-orchestrator")}
                  className="xp-btn-primary inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[12px] font-bold cursor-pointer shrink-0"
                >
                  <FolderOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>AI Engineering Orchestrator</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </section>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
            {activeCategory.skills.map((skill) => {
              const Icon = SKILL_ICON[skill.iconKey];
              return (
                <button
                  key={skill.name}
                  type="button"
                  onClick={() =>
                    setSelectedSkill({
                      categoryTitle: activeCategory.title,
                      skill,
                    })
                  }
                  className="xp-welcome-dialog-box p-4 text-left hover:border-[#0054e3] transition-colors duration-150 flex flex-col justify-between gap-3 cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#0054e3]"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-[4px] bg-[#eef4ff] border border-[#b7ccf5] flex items-center justify-center text-[#0054e3] shrink-0">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <h3 className="font-display font-bold text-[16px] text-[#171717] group-hover:text-[#0054e3]">
                          {skill.name}
                        </h3>
                      </div>
                      <span className="font-mono text-[11px] text-[#0054e3] opacity-80 group-hover:opacity-100">
                        Properties →
                      </span>
                    </div>

                    <p className="text-[13.5px] leading-snug text-[#2b2a27]">
                      {skill.oneLiner}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-[#e4e0ce]">
                    <span className="font-mono text-[11px] text-[#5c594e]">
                      Applied in:
                    </span>
                    {skill.projects.map((p) => (
                      <span
                        key={p.slug}
                        className="px-2 py-0.5 rounded-[3px] bg-white border border-[#ccc7b5] font-mono text-[11px] font-semibold text-[#171717]"
                      >
                        {p.label}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Windows XP-Inspired Technology Properties Dialog */}
      <AnimatePresence>
        {selectedSkill && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.14 }}
            className="fixed inset-0 z-[9820] bg-[#0a1833]/55 flex items-center justify-center p-4"
            onClick={() => setSelectedSkill(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedSkill.skill.name} Properties`}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 6 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 320, damping: 26 }
              }
              onClick={(e) => e.stopPropagation()}
              className="xp-window w-full max-w-[500px] overflow-hidden"
            >
              {/* XP Blue Title Bar */}
              <div className="xp-titlebar flex items-center justify-between px-3 py-2">
                <span className="font-sans text-[13px] font-bold">
                  {selectedSkill.skill.name} Properties
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  aria-label="Close properties dialog"
                  className="w-5 h-5 rounded-[3px] bg-gradient-to-b from-[#f38068] to-[#c7331a] border border-white/60 text-white flex items-center justify-center cursor-pointer hover:brightness-110 focus-visible:outline-2 focus-visible:outline-white"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              {/* Dialog Body */}
              <div className="p-4 sm:p-5 bg-[#ece9d8] space-y-4">
                <div className="flex items-center gap-3 pb-3 border-b border-[#ccc7b5]">
                  {(() => {
                    const Icon = SKILL_ICON[selectedSkill.skill.iconKey];
                    return (
                      <div className="w-10 h-10 rounded-[5px] bg-[#eef4ff] border border-[#0054e3]/40 flex items-center justify-center text-[#0054e3] shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                    );
                  })()}
                  <div>
                    <h3 className="font-display font-bold text-lg text-[#171717]">
                      {selectedSkill.skill.name}
                    </h3>
                    <p className="font-mono text-[11.5px] text-[#5c594e]">
                      {selectedSkill.categoryTitle}
                    </p>
                  </div>
                </div>

                <div className="xp-welcome-inset p-3.5 space-y-3 text-[13.5px] leading-relaxed">
                  <div>
                    <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0054e3]">
                      What it is used for
                    </div>
                    <p className="mt-0.5 text-[#222222]">
                      {selectedSkill.skill.usedFor}
                    </p>
                  </div>

                  <div>
                    <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#174d3c]">
                      How I applied it
                    </div>
                    <p className="mt-0.5 text-[#222222]">
                      {selectedSkill.skill.howApplied}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#4a473d]">
                    Project Evidence ({selectedSkill.skill.projects.length})
                  </div>
                  <div className="space-y-2 max-h-[190px] overflow-y-auto pr-0.5">
                    {selectedSkill.skill.projects.map((project) => (
                      <div
                        key={project.slug}
                        className="p-3 bg-white border border-[#aca899] rounded-[4px] flex flex-wrap items-center justify-between gap-2"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-display font-bold text-[14px] text-[#171717]">
                              {project.label}
                            </span>
                            <span className="px-1.5 py-0.5 rounded-[2px] bg-[#eef4ff] border border-[#b7ccf5] font-mono text-[10px] font-bold text-[#193d94]">
                              {project.status}
                            </span>
                          </div>
                          <p className="text-[12.5px] text-[#4a473d] mt-0.5">
                            {project.context}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setSelectedSkill(null);
                            openProjectCaseStudy(project.slug);
                          }}
                          className="xp-btn-primary inline-flex items-center gap-1 px-2.5 py-1.5 font-mono text-[11.5px] font-bold cursor-pointer shrink-0"
                        >
                          <FolderOpen className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Case Study</span>
                          <ArrowRight className="w-3 h-3" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={() => setSelectedSkill(null)}
                    className="xp-btn px-4 py-1.5 text-[12.5px] font-semibold cursor-pointer"
                  >
                    OK
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
