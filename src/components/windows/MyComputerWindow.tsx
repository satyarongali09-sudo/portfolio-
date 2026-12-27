"use client";

import { useState } from "react";
import { Activity, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { useWindowManager } from "../desktop/WindowManagerContext";

export function MyComputerWindow() {
  const { openApp, onEnterRecruiterMode } = useWindowManager();
  const [showDiagMeme, setShowDiagMeme] = useState(false);

  const drives = [
    {
      label: "Projects (C:)",
      detail: `${PROJECTS.length} documented builds · 4 flagship`,
      appId: "projects" as const,
      iconSrc: "/images/icons/projects.png",
    },
    {
      label: "Toolbox (D:)",
      detail: "5 practical technology categories",
      appId: "skills" as const,
      iconSrc: "/images/icons/skills.png",
    },
    {
      label: "Lab & Shaders (E:)",
      detail: "Interactive canvas & 3D experiments",
      appId: "experiments" as const,
      iconSrc: "/images/icons/experiments.png",
    },
    {
      label: "Resume & Bio (F:)",
      detail: `B.Tech CSE · Expected ${PROFILE.education.expectedGraduation}`,
      appId: "resume" as const,
      iconSrc: "/images/icons/resume.png",
    },
    {
      label: "Command Prompt (Z:)",
      detail: "Allowlisted safe portfolio shell",
      appId: "terminal" as const,
      iconSrc: "/images/icons/terminal.png",
    },
    {
      label: "Minesweeper (G:)",
      detail: "Classic 9×9 retro game",
      appId: "minesweeper" as const,
      iconSrc: "/images/icons/minesweeper.png",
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
              className="block hover:underline cursor-pointer text-left"
            >
              View About Satya
            </button>
            <button
              type="button"
              onClick={() => openApp("projects")}
              className="block hover:underline cursor-pointer text-left"
            >
              Browse All 11 Projects
            </button>
            <button
              type="button"
              onClick={() => setShowDiagMeme(true)}
              className="flex items-center gap-1 hover:underline cursor-pointer text-left font-bold text-[#c43820]"
            >
              <Activity className="w-3 h-3 shrink-0" /> Run System Diagnostics
            </button>
            <button
              type="button"
              onClick={onEnterRecruiterMode}
              className="block hover:underline cursor-pointer text-left font-bold"
            >
              Open Recruiter Mode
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
              className="block hover:underline cursor-pointer text-left"
            >
              Contact Satya
            </button>
            <button
              type="button"
              onClick={() => openApp("resume")}
              className="block hover:underline cursor-pointer text-left"
            >
              Resume Viewer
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
          <img
            src="/images/icons/computer.png"
            alt="My Computer"
            className="w-12 h-12 object-contain [image-rendering:pixelated] shrink-0"
          />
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
          <h3 className="text-[11px] font-bold text-[#0a246a] pb-1 border-b border-[#89a9d6] mb-3">
            Drives &amp; Workspace Folders
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {drives.map((d) => (
              <button
                key={d.label}
                type="button"
                onClick={() => openApp(d.appId)}
                className="flex items-center gap-3 p-3 rounded-[3px] bg-white hover:bg-[#eaf2fc] border border-transparent hover:border-[#7da2ce] transition-colors text-left cursor-pointer"
              >
                <img
                  src={d.iconSrc}
                  alt={d.label}
                  className="w-9 h-9 object-contain [image-rendering:pixelated] shrink-0"
                />
                <div>
                  <div className="font-sans font-bold text-[12px] text-[#0a246a]">
                    {d.label}
                  </div>
                  <div className="text-[11px] text-[#555]">{d.detail}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="p-3 bg-[#ece9d8] border border-[#aca899] text-[11px] text-[#333] font-mono">
          Static structured data — edit <strong>src/data/profile.ts</strong> and{" "}
          <strong>src/data/projects.ts</strong> with zero database required.
        </div>
      </div>

      {/* Retro Diagnostics Easter Egg Dialog */}
      {showDiagMeme && (
        <div
          role="dialog"
          aria-label="System Diagnostics"
          className="fixed inset-0 z-[9850] bg-black/45 flex items-center justify-center p-4"
          onClick={() => setShowDiagMeme(false)}
        >
          <div
            className="bg-[#c0c0c0] border-2 border-[#000] p-1 shadow-[6px_6px_0_rgba(0,0,0,0.45)] max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-2 py-1 bg-[#000080] text-white text-xs font-mono font-bold mb-1">
              <span>Diagnostics Result</span>
              <button
                type="button"
                onClick={() => setShowDiagMeme(false)}
                aria-label="Close popup"
                className="bg-[#c0c0c0] text-black px-1 cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
            <img
              src="/images/retro/computer-setup-meme.jpg"
              alt="Windows Computer Setup Your Computer Sucks So What"
              className="w-full h-auto block cursor-pointer"
              onClick={() => setShowDiagMeme(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
