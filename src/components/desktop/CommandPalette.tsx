"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Briefcase, Search, X } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { APP_REGISTRY, DESKTOP_SHORTCUTS } from "./types";
import { useWindowManager } from "./WindowManagerContext";

interface PaletteItem {
  id: string;
  label: string;
  sublabel: string;
  group: "Apps" | "Projects" | "Mode";
  action: () => void;
}

export function CommandPalette({ onClose }: { onClose: () => void }) {
  const { openApp, openProjectCaseStudy, onEnterRecruiterMode } = useWindowManager();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const items = useMemo<PaletteItem[]>(() => {
    const appItems: PaletteItem[] = [
      {
        id: "app-welcome",
        label: APP_REGISTRY.welcome.label,
        sublabel: APP_REGISTRY.welcome.description,
        group: "Apps",
        action: () => openApp("welcome"),
      },
      ...DESKTOP_SHORTCUTS.map((appId) => ({
        id: `app-${appId}`,
        label: APP_REGISTRY[appId].label,
        sublabel: APP_REGISTRY[appId].description,
        group: "Apps" as const,
        action: () => openApp(appId),
      })),
    ];

    const projectItems: PaletteItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      label: p.title,
      sublabel: p.tagline,
      group: "Projects",
      action: () => openProjectCaseStudy(p.slug),
    }));

    const modeItems: PaletteItem[] = [
      {
        id: "mode-recruiter",
        label: "Recruiter Mode",
        sublabel: "Fast-scanning conventional portfolio layout",
        group: "Mode",
        action: onEnterRecruiterMode,
      },
    ];

    return [...modeItems, ...appItems, ...projectItems];
  }, [openApp, openProjectCaseStudy, onEnterRecruiterMode]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.sublabel.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const runItem = (item: PaletteItem | undefined) => {
    if (!item) return;
    item.action();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[9800] flex items-start justify-center pt-24 px-4 bg-ink/45"
      onClick={onClose}
      role="dialog"
      aria-label="SATYA.OS Command Palette"
    >
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: -8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.14, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-paper border-2 border-ink shadow-[8px_8px_0_rgba(23,23,23,0.4)] overflow-hidden"
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b-2 border-ink bg-cream">
          <Search className="w-4 h-4 text-cobalt shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setSelectedIndex((i) => Math.min(filtered.length - 1, i + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setSelectedIndex((i) => Math.max(0, i - 1));
              } else if (e.key === "Enter") {
                e.preventDefault();
                runItem(filtered[selectedIndex]);
              } else if (e.key === "Escape") {
                onClose();
              }
            }}
            placeholder="Jump to an app, project case study, or Recruiter Mode..."
            className="flex-1 bg-transparent text-sm font-sans text-ink placeholder:text-muted outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="text-muted hover:text-ink cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <ul className="max-h-80 overflow-y-auto os-scroll divide-y divide-ink/10">
          {filtered.length === 0 ? (
            <li className="px-4 py-8 text-center text-sm text-muted font-mono">
              No matching apps or projects.
            </li>
          ) : (
            filtered.map((item, idx) => (
              <li key={item.id}>
                <button
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => runItem(item)}
                  className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors cursor-pointer ${
                    idx === selectedIndex
                      ? "bg-cobalt text-paper"
                      : "hover:bg-cream text-ink"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      {item.group === "Mode" && <Briefcase className="w-3.5 h-3.5 shrink-0" />}
                      <span className="font-display font-bold text-sm truncate">
                        {item.label}
                      </span>
                      <span
                        className={`text-[10px] font-mono px-1.5 py-0.5 uppercase ${
                          idx === selectedIndex
                            ? "bg-paper/20 text-paper"
                            : "bg-cream text-muted"
                        }`}
                      >
                        {item.group}
                      </span>
                    </div>
                    <p
                      className={`text-xs truncate mt-0.5 ${
                        idx === selectedIndex ? "text-cream" : "text-muted"
                      }`}
                    >
                      {item.sublabel}
                    </p>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-70" />
                </button>
              </li>
            ))
          )}
        </ul>

        <div className="flex items-center justify-between px-4 py-2 bg-cream border-t border-ink/20 font-mono text-[10px] text-muted">
          <span>↑↓ navigate · Enter launch · Esc close</span>
          <span>SATYA.OS</span>
        </div>
      </motion.div>
    </div>
  );
}
