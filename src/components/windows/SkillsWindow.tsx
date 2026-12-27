"use client";

import { SKILL_CATEGORIES } from "@/data/skills";
import { useWindowManager } from "../desktop/WindowManagerContext";

const ACCENT_BORDER: Record<string, string> = {
  cobalt: "border-t-cobalt",
  botanical: "border-t-botanical",
  coral: "border-t-coral",
  ink: "border-t-ink",
};

const ACCENT_TEXT: Record<string, string> = {
  cobalt: "text-cobalt",
  botanical: "text-botanical",
  coral: "text-coral",
  ink: "text-ink",
};

export function SkillsWindow() {
  const { openProjectCaseStudy } = useWindowManager();

  return (
    <div className="p-5 sm:p-6 bg-paper space-y-5">
      <div className="border-b-2 border-ink pb-3">
        <h2 className="font-display text-2xl font-bold tracking-tight">
          Technical Toolbox
        </h2>
        <p className="text-xs text-muted font-mono mt-0.5">
          Practical technologies linked directly to projects that use them — no arbitrary proficiency bars.
        </p>
      </div>

      <div className="space-y-4">
        {SKILL_CATEGORIES.map((cat) => (
          <section
            key={cat.id}
            className={`p-4 bg-cream border-2 border-ink border-t-[5px] ${ACCENT_BORDER[cat.accent]}`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
              <h3
                className={`font-mono text-xs font-bold tracking-widest uppercase ${ACCENT_TEXT[cat.accent]}`}
              >
                {cat.title}
              </h3>
              <span className="text-xs text-muted">{cat.subtitle}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {cat.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="p-2.5 bg-paper border border-ink/30 flex flex-col gap-1.5"
                >
                  <div className="font-display font-bold text-sm">{skill.name}</div>
                  {skill.projects.length > 0 ? (
                    <div className="flex flex-wrap gap-1">
                      {skill.projects.map((p) => (
                        <button
                          key={p.slug}
                          type="button"
                          onClick={() => openProjectCaseStudy(p.slug)}
                          className="text-[10px] font-mono px-1.5 py-0.5 bg-cream hover:bg-cobalt hover:text-paper border border-ink/25 transition-colors cursor-pointer"
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <span className="text-[10px] font-mono text-muted">
                      Workflow &amp; tooling
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
