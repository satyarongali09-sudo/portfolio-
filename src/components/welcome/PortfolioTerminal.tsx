"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, Terminal, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { SKILL_CATEGORIES } from "@/data/skills";
import { TerminalInput } from "./TerminalInput";
import { TerminalOutput, type TerminalEntry } from "./TerminalOutput";

const COMMAND_LIST = [
  "help",
  "about",
  "projects",
  "skills",
  "journey",
  "contact",
  "clear",
] as const;

interface PortfolioTerminalProps {
  onClose: () => void;
  onExploreWork: () => void;
  onPlayClickSound?: () => void;
}

function buildWelcomeEntries(): TerminalEntry[] {
  return [
    {
      id: 1,
      kind: "heading",
      text: "Welcome to Satya's Portfolio Terminal.",
    },
    {
      id: 2,
      kind: "muted",
      text: "A little space where ideas become software.",
    },
    {
      id: 3,
      kind: "heading",
      text: "Available commands:",
    },
    { id: 4, kind: "text", text: "  help     — Show available commands." },
    { id: 5, kind: "text", text: "  about    — Learn about Satya." },
    { id: 6, kind: "text", text: "  projects — Explore my software projects." },
    { id: 7, kind: "text", text: "  skills   — Explore my technical toolkit." },
    { id: 8, kind: "text", text: "  journey  — Discover my development journey." },
    { id: 9, kind: "text", text: "  contact  — Find ways to connect." },
    { id: 10, kind: "text", text: "  clear    — Clear the terminal." },
  ];
}

export function PortfolioTerminal({
  onClose,
  onExploreWork,
  onPlayClickSound,
}: PortfolioTerminalProps) {
  const prefersReducedMotion = useReducedMotion();
  const idCounter = useRef(20);
  const nextId = () => idCounter.current++;

  const [entries, setEntries] = useState<TerminalEntry[]>(() =>
    buildWelcomeEntries()
  );
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [entries]);

  const append = (newItems: Omit<TerminalEntry, "id">[]) => {
    setEntries((prev) => [
      ...prev,
      ...newItems.map((item) => ({ ...item, id: nextId() })),
    ]);
  };

  const executeCommand = (raw: string) => {
    const trimmed = raw.trim();
    const cmd = trimmed.toLowerCase();
    if (!cmd) return;

    onPlayClickSound?.();
    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIndex(-1);

    if (cmd === "clear") {
      setEntries([]);
      return;
    }

    append([{ kind: "cmd", text: `satya@xp:~$ ${trimmed}` }]);

    switch (cmd) {
      case "help":
        append([
          { kind: "heading", text: "Available commands:" },
          { kind: "text", text: "  help     — Show available commands." },
          { kind: "text", text: "  about    — Learn about Satya." },
          { kind: "text", text: "  projects — Explore my software projects." },
          { kind: "text", text: "  skills   — Explore my technical toolkit." },
          { kind: "text", text: "  journey  — Discover my development journey." },
          { kind: "text", text: "  contact  — Find ways to connect." },
          { kind: "text", text: "  clear    — Clear the terminal." },
        ]);
        break;

      case "about":
        append([
          {
            kind: "heading",
            text: `${PROFILE.name} — AI-Assisted Software Developer | Product Builder`,
          },
          {
            kind: "text",
            text: "I'm a Computer Science student exploring the intersection of software development, AI-assisted workflows, and product thinking.",
          },
          {
            kind: "text",
            text: "I actively use modern AI development tools to plan, build, debug, and refine software — while staying responsible for understanding, validating, and improving what ships.",
          },
          {
            kind: "muted",
            text: "Curious by nature. Builder by habit. Always learning.",
          },
        ]);
        break;

      case "projects":
        append([
          {
            kind: "heading",
            text: `Software Projects (${PROJECTS.length} documented in portfolio):`,
          },
          ...PROJECTS.map((project) => ({
            kind: "text" as const,
            text: `  • ${project.shortTitle} — ${project.tagline} [${project.statuses.join(", ")}]`,
          })),
          {
            kind: "muted",
            text: "Want to inspect full case studies, architecture diagrams, and screenshots?",
          },
          {
            kind: "action",
            text: "Open Projects Section",
            actionLabel: "EXPLORE MY WORK",
            onAction: onExploreWork,
          },
        ]);
        break;

      case "skills":
        append([
          { kind: "heading", text: "Technical Toolkit:" },
          ...SKILL_CATEGORIES.map((category) => ({
            kind: "text" as const,
            text: `  ${category.title}: ${category.skills.map((s) => s.name).join(", ")}`,
          })),
        ]);
        break;

      case "journey":
        append([
          { kind: "heading", text: "Development Journey:" },
          {
            kind: "text",
            text: `• Studying ${PROFILE.education.degree} (Class of ${PROFILE.education.expectedGraduation}).`,
          },
          {
            kind: "text",
            text: "• Learning by building real utilities and experiments across web, mobile, and desktop.",
          },
          {
            kind: "text",
            text: "• Using AI-assisted workflows as a force multiplier for planning, debugging, and iteration while verifying every piece of behavior.",
          },
          {
            kind: "muted",
            text: "Next stop: turning more rough ideas into reliable, useful software.",
          },
        ]);
        break;

      case "contact":
        append([
          { kind: "heading", text: "Ways to Connect:" },
          {
            kind: "link",
            text: "  Email:    ",
            href: `mailto:${PROFILE.contact.email}`,
          },
          {
            kind: "link",
            text: "  GitHub:   ",
            href: PROFILE.contact.githubPrimary,
          },
          {
            kind: "muted",
            text: `  ${PROFILE.availability.detail}`,
          },
        ]);
        break;

      default:
        append([
          {
            kind: "error",
            text: `Command not found: '${trimmed}'. Type 'help' to see available commands.`,
          },
        ]);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    executeCommand(input);
    setInput("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIndex = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const partial = input.trim().toLowerCase();
      if (!partial) return;
      const match = COMMAND_LIST.find((c) => c.startsWith(partial));
      if (match) setInput(match);
    }
  };

  return (
    <motion.section
      role="dialog"
      aria-label="Satya's Portfolio Terminal"
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 320, damping: 26 }
      }
      className="xp-terminal-window w-full max-w-[700px] overflow-hidden"
    >
      {/* Classic XP Terminal Title Bar */}
      <header className="xp-welcome-titlebar flex items-center justify-between gap-2 px-3.5 py-2">
        <div className="flex items-center gap-2 min-w-0">
          <Terminal className="w-4 h-4 text-[#a9f5c0] shrink-0" aria-hidden="true" />
          <span className="font-mono text-xs sm:text-[13px] font-bold truncate">
            Satya&apos;s Portfolio Terminal
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-[3px] bg-white/15 hover:bg-white/25 border border-white/35 text-[11px] font-sans font-semibold text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
          >
            <ArrowLeft className="w-3 h-3" aria-hidden="true" />
            <span>Back</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close terminal"
            className="inline-flex items-center justify-center w-6 h-6 rounded-[3px] bg-gradient-to-b from-[#f38068] to-[#c7331a] border border-white/55 text-white cursor-pointer hover:brightness-110 focus-visible:outline-2 focus-visible:outline-white"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Quick Command Bar for easy discovery & mobile taps */}
      <div className="flex flex-wrap items-center gap-1.5 px-3.5 py-2 bg-[#e6e2cf] border-b border-[#c5c0ae]">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#5a5648] mr-1">
          Quick run:
        </span>
        {COMMAND_LIST.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => {
              executeCommand(cmd);
              inputRef.current?.focus();
            }}
            className="px-2 py-1 rounded-[3px] bg-white hover:bg-[#316ac5] hover:text-white border border-[#aba696] font-mono text-[11px] text-[#171717] cursor-pointer transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-[#0855dd]"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Terminal Output & Input */}
      <div
        ref={scrollAreaRef}
        onClick={() => inputRef.current?.focus()}
        className="xp-terminal-screen p-4 sm:p-5 h-[360px] sm:h-[400px] overflow-y-auto cursor-text flex flex-col justify-between"
      >
        <TerminalOutput entries={entries} />
        <TerminalInput
          value={input}
          onChange={setInput}
          onSubmit={handleSubmit}
          onKeyDown={handleKeyDown}
          inputRef={inputRef}
        />
      </div>

      {/* Terminal Status Bar */}
      <footer className="xp-statusbar flex items-center justify-between gap-2 px-3.5 py-1.5 text-[11px]">
        <span>Enter to run · Tab to autocomplete · ↑/↓ for history</span>
        <button
          type="button"
          onClick={onExploreWork}
          className="font-semibold text-[#0054e3] hover:underline cursor-pointer shrink-0"
        >
          Explore My Work →
        </button>
      </footer>
    </motion.section>
  );
}
