"use client";

import { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/data/profile";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
import { getProjectsInFolder, PROJECT_FOLDERS, type ProjectFolderId } from "@/data/projectFolders";
import { SKILL_CATEGORIES } from "@/data/skills";
import { useWindowManager } from "../desktop/WindowManagerContext";

interface Line {
  id: number;
  kind: "cmd" | "out" | "accent" | "err";
  text: string;
}

const VALID_COMMANDS = [
  "help",
  "about",
  "projects",
  "skills",
  "github",
  "resume",
  "contact",
  "clear",
  "date",
  "recruiter",
] as const;

export function TerminalWindow() {
  const { openApp, openProjectCaseStudy, onEnterRecruiterMode } = useWindowManager();
  const [cwd, setCwd] = useState<ProjectFolderId | null>(null);
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<Line[]>([
    {
      id: 1,
      kind: "accent",
      text: "SATYA.OS Safe Portfolio Terminal v1.0",
    },
    {
      id: 2,
      kind: "out",
      text: "Type 'help' for allowlisted navigation commands. Arbitrary shell execution is disabled.",
    },
  ]);
  const counter = useRef(3);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const append = (entries: Omit<Line, "id">[]) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((e) => ({ ...e, id: counter.current++ })),
    ]);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    const cmd = trimmed.toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setLines([]);
      return;
    }

    append([{ kind: "cmd", text: `satya@os:~$ ${trimmed}` }]);

    if (cmd === "ls" || cmd === "dir") {
      if (cwd === null || cwd === "root") {
        append([
          { kind: "accent", text: "C:\\Users\\Satya\\Projects folders:" },
          ...PROJECT_FOLDERS.map((f) => ({
            kind: "out" as const,
            text: `  [DIR] ${f.id.padEnd(10)} — ${f.name} (${f.slugs.length})`,
          })),
          { kind: "out", text: "Tip: use 'cd featured' or 'open <slug>'." },
        ]);
      } else {
        const list = getProjectsInFolder(cwd);
        append([
          { kind: "accent", text: `Projects in '${cwd}':` },
          ...list.map((p) => ({
            kind: "out" as const,
            text: `  ${p.slug.padEnd(24)} [${p.statuses[0]}] ${p.shortTitle}`,
          })),
        ]);
      }
      return;
    }

    if (cmd.startsWith("cd ")) {
      const target = cmd.slice(3).trim();
      if (target === ".." || target === "root" || target === "~") {
        setCwd(null);
        append([{ kind: "out", text: "Returned to C:\\Users\\Satya" }]);
      } else if (target === "projects") {
        setCwd("root");
        append([{ kind: "out", text: "Directory: C:\\Users\\Satya\\Projects" }]);
      } else {
        const match = PROJECT_FOLDERS.find(
          (f) => f.id === target || f.name.toLowerCase().includes(target)
        );
        if (match) {
          setCwd(match.id);
          append([
            {
              kind: "out",
              text: `Directory: C:\\Users\\Satya\\Projects\\${match.name}`,
            },
          ]);
        } else {
          append([
            {
              kind: "err",
              text: `Folder not found: '${target}'. Try: ${PROJECT_FOLDERS.map((f) => f.id).join(", ")}`,
            },
          ]);
        }
      }
      return;
    }

    if (cmd.startsWith("open ") || cmd.startsWith("cat ")) {
      const slug = cmd.replace(/^(open|cat)\s+/, "").trim();
      const proj = getProjectBySlug(slug);
      if (!proj) {
        append([
          {
            kind: "err",
            text: `Project '${slug}' not found. Run 'projects' to list slugs.`,
          },
        ]);
      } else if (cmd.startsWith("cat ")) {
        append([
          { kind: "accent", text: `${proj.title} [${proj.statuses.join(", ")}]` },
          { kind: "out", text: proj.summary },
          { kind: "out", text: `Tech: ${proj.technologies.join(", ")}` },
        ]);
      } else {
        append([{ kind: "out", text: `→ Opening ${proj.shortTitle} details...` }]);
        openProjectCaseStudy(proj.slug);
      }
      return;
    }

    switch (cmd) {
      case "help":
        append([
          { kind: "accent", text: "Available commands:" },
          { kind: "out", text: "  about       — Show intro & open About Me window" },
          { kind: "out", text: "  projects    — List all 11 projects & open Projects" },
          { kind: "out", text: "  ls / dir    — List project directories or items" },
          { kind: "out", text: "  cd <folder> — Navigate folders (featured, ai, web, creative)" },
          { kind: "out", text: "  open <slug> — Open a project's details window" },
          { kind: "out", text: "  cat <slug>  — Print project summary & tech stack" },
          { kind: "out", text: "  skills      — Display skill categories & open Skills" },
          { kind: "out", text: "  github      — Display primary & secondary GitHub URLs" },
          { kind: "out", text: "  resume      — Open Resume viewer" },
          { kind: "out", text: "  contact     — Display email & open Contact window" },
          { kind: "out", text: "  date        — Show current local date & time" },
          { kind: "out", text: "  recruiter   — Switch to Recruiter Mode" },
          { kind: "out", text: "  clear       — Clear terminal screen" },
        ]);
        break;
      case "about":
        append([
          { kind: "accent", text: `${PROFILE.name} — ${PROFILE.positioning}` },
          { kind: "out", text: PROFILE.intro[0] },
          {
            kind: "out",
            text: `Education: ${PROFILE.education.degree} (Expected ${PROFILE.education.expectedGraduation})`,
          },
          { kind: "out", text: "→ Opening About Me window..." },
        ]);
        openApp("about");
        break;
      case "projects":
        append([
          { kind: "accent", text: `Documented Projects (${PROJECTS.length}):` },
          ...PROJECTS.map((p) => ({
            kind: "out" as const,
            text: `  [${p.tier.toUpperCase()}] ${p.title} (${p.statuses.join(", ")})`,
          })),
          { kind: "out", text: "→ Opening My Projects window..." },
        ]);
        openApp("projects");
        break;
      case "skills":
        append([
          { kind: "accent", text: "Technical Toolbox:" },
          ...SKILL_CATEGORIES.map((c) => ({
            kind: "out" as const,
            text: `  ${c.title}: ${c.skills.map((s) => s.name).join(", ")}`,
          })),
          { kind: "out", text: "→ Opening Skills window..." },
        ]);
        openApp("skills");
        break;
      case "github":
        append([
          { kind: "accent", text: "GitHub Profiles:" },
          { kind: "out", text: `  Primary:   ${PROFILE.contact.githubPrimary}` },
          { kind: "out", text: `  Secondary: ${PROFILE.contact.githubSecondary}` },
        ]);
        break;
      case "resume":
        append([
          {
            kind: "out",
            text: PROFILE.resume.hasResumePdf
              ? `PDF ready at ${PROFILE.resume.pdfPath}`
              : `PDF placeholder ready at public${PROFILE.resume.pdfPath}`,
          },
          { kind: "out", text: "→ Opening Resume window..." },
        ]);
        openApp("resume");
        break;
      case "contact":
        append([
          { kind: "accent", text: "Contact Details:" },
          { kind: "out", text: `  Email: ${PROFILE.contact.email}` },
          { kind: "out", text: `  Status: ${PROFILE.availability.detail}` },
          { kind: "out", text: "→ Opening Contact window..." },
        ]);
        openApp("contact");
        break;
      case "date":
        append([{ kind: "out", text: new Date().toString() }]);
        break;
      case "recruiter":
        append([{ kind: "accent", text: "→ Switching to Recruiter Mode..." }]);
        onEnterRecruiterMode();
        break;
      default:
        append([
          {
            kind: "err",
            text: `Unknown command '${cmd}'. Try one of: ${VALID_COMMANDS.join(", ")}`,
          },
        ]);
    }
  };

  return (
    <div className="h-full min-h-[340px] flex flex-col bg-[#0c0c0c] text-[#d9d9d9] font-mono text-xs sm:text-[13px]">
      <div className="px-3 py-1.5 bg-[#1b1b1b] border-b border-white/15 flex flex-wrap gap-1.5 items-center">
        <span className="text-[#b5b5b5] text-[10px] mr-1">SATYA.OS Command Prompt — quick run:</span>
        {["help", "projects", "skills", "about", "github", "contact", "clear"].map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runCommand(cmd)}
            className="px-2 py-0.5 bg-[#316ac5]/80 hover:bg-[#316ac5] border border-white/25 rounded-[2px] text-[10px] text-white cursor-pointer"
          >
            {cmd}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto os-scroll p-4 space-y-1 leading-relaxed">
        {lines.map((line) => (
          <div
            key={line.id}
            className={
              line.kind === "cmd"
                ? "text-[#7aa2ff] font-bold mt-2"
                : line.kind === "accent"
                  ? "text-[#ffd27d] font-bold"
                  : line.kind === "err"
                    ? "text-[#ff8f87]"
                    : "text-[#e5e5e5] whitespace-pre-wrap"
            }
          >
            {line.text}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCommand(input);
          setInput("");
        }}
        className="flex items-center gap-2 px-4 py-2.5 border-t border-white/20 bg-[#141414]"
      >
        <span className="text-white font-bold shrink-0">C:\Users\Satya&gt;</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          aria-label="Terminal command input"
          placeholder="type 'help' and press Enter..."
          className="flex-1 bg-transparent text-white outline-none placeholder:text-white/40"
        />
      </form>
    </div>
  );
}
