"use client";

import { Cpu, FileText, FolderOpen, HardDrive, Mail, Sparkles, Terminal, Wrench } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { useWindowManager } from "../desktop/WindowManagerContext";

export function MyComputerWindow() {
  const { openApp, onEnterRecruiterMode } = useWindowManager();

  const drives = [
    {
      label: "Projects (C:)",
      detail: `${PROJECTS.length} documented builds · 4 flagship`,
      appId: "projects" as const,
      icon: FolderOpen,
      accent: "text-[#1463c6]",
    },
    {
      label: "Toolbox (D:)",
      detail: "5 practical technology categories",
      appId: "skills" as const,
      icon: Wrench,
      accent: "text-[#2d882e]",
    },
    {
      label: "Lab & Shaders (E:)",
      detail: "Interactive canvas & 3D experiments",
      appId: "experiments" as const,
      icon: Sparkles,
      accent: "text-[#d4462c]",
    },
    {
      label: "Resume & Bio (F:)",
      detail: `B.Tech CSE · Expected ${PROFILE.education.expectedGraduation}`,
      appId: "resume" as const,
      icon: FileText,
      accent: "text-[#1463c6]",
    },
    {
      label: "Command Prompt (Z:)",
      detail: "Allowlisted safe portfolio shell",
      appId: "terminal" as const,
      icon: Terminal,
      accent: "text-[#333333]",
    },
  ];

  return (
    <div className="min-h-full grid grid-cols-1 md:grid-cols-[200px_1fr] bg-white">
      {/* Authentic Windows XP Explorer Blue Left Task Pane */}
      <aside className="xp-task-pane p-3 space-y-3 text-[11px] font-sans">
        <div className="rounded-t-[4px] overflow-hidden shadow-sm">
          <div className="xp-task-card-header px-2.5 py-1.5 font-bold">
            System Tasks
          </div>
          <div className="bg-[#d6dff7] p-2.5 space-y-1.5 text-[#215dc6]">
            <button
              type="button"
              onClick={() => openApp("about")}
              className="flex items-center gap-1.5 hover:underline cursor-pointer text-left"
            >
              <Cpu className="w-3.5 h-3.5 shrink-0" /> View About Satya
            </button>
            <button
              type="button"
              onClick={() => openApp("projects")}
              className="flex items-center gap-1.5 hover:underline cursor-pointer text-left"
            >
              <FolderOpen className="w-3.5 h-3.5 shrink-0" /> Browse All 11 Projects
            </button>
            <button
              type="button"
              onClick={onEnterRecruiterMode}
              className="flex items-center gap-1.5 hover:underline cursor-pointer text-left font-bold"
            >
              <HardDrive className="w-3.5 h-3.5 shrink-0" /> Open Recruiter Mode
            </button>
          </div>
        </div>

        <div className="rounded-t-[4px] overflow-hidden shadow-sm">
          <div className="xp-task-card-header px-2.5 py-1.5 font-bold">
            Other Places
          </div>
          <div className="bg-[#d6dff7] p-2.5 space-y-1.5 text-[#215dc6]">
            <button
              type="button"
              onClick={() => openApp("contact")}
              className="flex items-center gap-1.5 hover:underline cursor-pointer text-left"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" /> Contact Satya
            </button>
            <button
              type="button"
              onClick={() => openApp("resume")}
              className="flex items-center gap-1.5 hover:underline cursor-pointer text-left"
            >
              <FileText className="w-3.5 h-3.5 shrink-0" /> Resume Viewer
            </button>
          </div>
        </div>

        <div className="rounded-t-[4px] overflow-hidden shadow-sm">
          <div className="xp-task-card-header px-2.5 py-1.5 font-bold">
            Details
          </div>
          <div className="bg-[#d6dff7] p-2.5 text-[#0a246a] space-y-1 leading-snug">
            <div className="font-bold">{PROFILE.productName}</div>
            <div>{PROFILE.education.degree}</div>
            <div>Class of {PROFILE.education.expectedGraduation}</div>
          </div>
        </div>
      </aside>

      {/* Right white drives panel */}
      <div className="p-5 space-y-5 bg-white">
        <div className="flex items-center gap-4 pb-3 border-b border-[#d4d0c8]">
          <div className="w-12 h-12 rounded-[5px] bg-gradient-to-br from-[#52a3f7] to-[#0f58c7] text-white border border-[#003c74] flex items-center justify-center shrink-0 shadow-sm">
            <Cpu className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#0a246a] leading-tight">
              {PROFILE.productName} System Info
            </h2>
            <p className="text-xs text-[#555]">
              {PROFILE.positioning} · Next.js 16 · React 19 · TypeScript
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-[11px] font-bold text-[#0a246a] pb-1 border-b border-gradient-to-r border-[#89a9d6] mb-3">
            Drives &amp; Workspace Folders
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {drives.map((d) => {
              const Icon = d.icon;
              return (
                <button
                  key={d.label}
                  type="button"
                  onClick={() => openApp(d.appId)}
                  className="flex items-center gap-3 p-3 rounded-[3px] bg-white hover:bg-[#eaf2fc] border border-transparent hover:border-[#7da2ce] transition-colors text-left cursor-pointer"
                >
                  <Icon className={`w-8 h-8 shrink-0 ${d.accent}`} />
                  <div>
                    <div className="font-sans font-bold text-[12px] text-[#0a246a]">
                      {d.label}
                    </div>
                    <div className="text-[11px] text-[#555]">{d.detail}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-3 bg-[#ece9d8] border border-[#aca899] text-[11px] text-[#333] font-mono">
          Static structured data — edit <strong>src/data/profile.ts</strong> and{" "}
          <strong>src/data/projects.ts</strong> with zero database required.
        </div>
      </div>
    </div>
  );
}
