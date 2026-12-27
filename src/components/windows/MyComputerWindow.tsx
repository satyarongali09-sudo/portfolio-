"use client";

import { Cpu, FileText, FolderOpen, HardDrive, Sparkles, Terminal, Wrench } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { useWindowManager } from "../desktop/WindowManagerContext";

export function MyComputerWindow() {
  const { openApp } = useWindowManager();

  const drives = [
    {
      label: "Projects (C:)",
      detail: `${PROJECTS.length} documented builds · 4 flagship`,
      appId: "projects" as const,
      icon: FolderOpen,
      accent: "text-cobalt",
    },
    {
      label: "Toolbox (D:)",
      detail: "5 practical technology categories",
      appId: "skills" as const,
      icon: Wrench,
      accent: "text-botanical",
    },
    {
      label: "Lab & Shaders (E:)",
      detail: "Interactive canvas & 3D experiments",
      appId: "experiments" as const,
      icon: Sparkles,
      accent: "text-coral",
    },
    {
      label: "Resume & Bio (F:)",
      detail: "B.Tech CSE · Expected 2029",
      appId: "resume" as const,
      icon: FileText,
      accent: "text-cobalt",
    },
    {
      label: "Portfolio Shell (Z:)",
      detail: "Allowlisted safe terminal",
      appId: "terminal" as const,
      icon: Terminal,
      accent: "text-ink",
    },
  ];

  return (
    <div className="p-5 sm:p-6 bg-paper space-y-6">
      <div className="flex items-center gap-4 p-4 bg-cream border-2 border-ink">
        <div className="w-14 h-14 bg-cobalt text-paper border-2 border-ink flex items-center justify-center shrink-0">
          <Cpu className="w-7 h-7" />
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold leading-tight">
            {PROFILE.productName} System Info
          </h2>
          <p className="font-mono text-xs text-muted mt-0.5">
            Owner: {PROFILE.name} · {PROFILE.education.degree} ({PROFILE.education.expectedGraduation})
          </p>
          <p className="font-mono text-[11px] text-botanical mt-1">
            Stack: Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Motion
          </p>
        </div>
      </div>

      <div>
        <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-muted mb-3 flex items-center gap-1.5">
          <HardDrive className="w-3.5 h-3.5" /> Workspace Drives
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {drives.map((d) => {
            const Icon = d.icon;
            return (
              <button
                key={d.label}
                type="button"
                onClick={() => openApp(d.appId)}
                className="flex items-center gap-3 p-3.5 bg-cream border-1.5 border-ink hover:bg-paper hover:shadow-[3px_3px_0_#171717] transition-all text-left cursor-pointer tactile"
              >
                <Icon className={`w-6 h-6 shrink-0 ${d.accent}`} />
                <div>
                  <div className="font-display font-bold text-sm">{d.label}</div>
                  <div className="text-xs text-muted">{d.detail}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-3 bg-cream border border-ink/25 font-mono text-[11px] text-muted">
        Architecture note: Static structured content (no database required). Easily customize owner metadata in{" "}
        <code className="text-ink font-semibold">src/data/profile.ts</code> and projects in{" "}
        <code className="text-ink font-semibold">src/data/projects.ts</code>.
      </div>
    </div>
  );
}
