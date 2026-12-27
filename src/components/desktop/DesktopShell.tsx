"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import { getProjectBySlug } from "@/data/projects";
import { APP_REGISTRY, DESKTOP_SHORTCUTS, type WindowState } from "./types";
import { useWindowManager, WindowManagerProvider } from "./WindowManagerContext";
import { DesktopWallpaper } from "./DesktopWallpaper";
import { DesktopWindow } from "./DesktopWindow";
import { Taskbar } from "./Taskbar";
import { StartMenu } from "./StartMenu";
import { ContextMenu } from "./ContextMenu";
import { CommandPalette } from "./CommandPalette";
import { WelcomeHeroWindow } from "../windows/WelcomeHeroWindow";
import { AboutWindow } from "../windows/AboutWindow";
import { ProjectsWindow } from "../windows/ProjectsWindow";
import { MyComputerWindow } from "../windows/MyComputerWindow";
import { SkillsWindow } from "../windows/SkillsWindow";
import { ExperimentsWindow } from "../windows/ExperimentsWindow";
import { BuildLogWindow } from "../windows/BuildLogWindow";
import { ResumeWindow } from "../windows/ResumeWindow";
import { ContactWindow } from "../windows/ContactWindow";
import { RecycleBinWindow } from "../windows/RecycleBinWindow";
import { TerminalWindow } from "../windows/TerminalWindow";
import { ProjectCaseStudyView } from "../shared/ProjectCaseStudyView";

function renderWindowBody(win: WindowState, openProjects: () => void) {
  switch (win.appId) {
    case "welcome":
      return <WelcomeHeroWindow />;
    case "about":
      return <AboutWindow />;
    case "projects":
      return <ProjectsWindow />;
    case "case-study": {
      const project = win.projectSlug ? getProjectBySlug(win.projectSlug) : undefined;
      if (!project) {
        return (
          <div className="p-8 font-mono text-sm text-muted">
            Project not found.
          </div>
        );
      }
      return (
        <ProjectCaseStudyView project={project} compact onBack={openProjects} />
      );
    }
    case "computer":
      return <MyComputerWindow />;
    case "skills":
      return <SkillsWindow />;
    case "experiments":
      return <ExperimentsWindow />;
    case "build-log":
      return <BuildLogWindow />;
    case "resume":
      return <ResumeWindow />;
    case "contact":
      return <ContactWindow />;
    case "recycle-bin":
      return <RecycleBinWindow />;
    case "terminal":
      return <TerminalWindow />;
    default:
      return null;
  }
}

function DesktopSurface() {
  const {
    windows,
    activeWindowId,
    selectedShortcut,
    selectShortcut,
    openApp,
    cycleWindows,
  } = useWindowManager();

  const [startOpen, setStartOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [ctxMenu, setCtxMenu] = useState<{ x: number; y: number } | null>(null);
  const [switcherLabel, setSwitcherLabel] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
        setStartOpen(false);
        return;
      }

      if (e.key === "Escape") {
        setStartOpen(false);
        setPaletteOpen(false);
        setCtxMenu(null);
        return;
      }

      if (e.altKey && (e.key.toLowerCase() === "w" || e.key === "Tab")) {
        e.preventDefault();
        const nextId = cycleWindows();
        if (nextId) {
          const target = windows.find((w) => w.id === nextId);
          setSwitcherLabel(target?.title ?? "Window Switched");
          window.setTimeout(() => setSwitcherLabel(null), 900);
        }
        return;
      }

      if (
        e.key === "Enter" &&
        selectedShortcut &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA" &&
        document.activeElement?.tagName !== "BUTTON" &&
        document.activeElement?.tagName !== "A"
      ) {
        e.preventDefault();
        openApp(selectedShortcut);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cycleWindows, openApp, selectedShortcut, windows]);

  const iconAccentStyle: Record<string, string> = {
    cobalt: "bg-gradient-to-br from-[#52a3f7] to-[#0f58c7] text-white border-white/80",
    coral: "bg-gradient-to-br from-[#f2876b] to-[#c73d24] text-white border-white/80",
    botanical: "bg-gradient-to-br from-[#64bd64] to-[#247024] text-white border-white/80",
    ink: "bg-gradient-to-br from-[#6d7a89] to-[#2e3844] text-white border-white/80",
  };

  return (
    <main
      className="fixed inset-0 overflow-hidden select-none"
      onClick={() => {
        setStartOpen(false);
        setCtxMenu(null);
        selectShortcut(null);
      }}
      onContextMenu={(e) => {
        if ((e.target as HTMLElement).closest("[role='dialog']")) return;
        e.preventDefault();
        setStartOpen(false);
        setCtxMenu({ x: e.clientX, y: e.clientY });
      }}
    >
      <DesktopWallpaper />

      {/* Classic XP desktop shortcuts grid */}
      <nav
        aria-label="Desktop shortcuts"
        className="relative z-[2] pt-5 pl-3 pb-12 grid grid-flow-col grid-rows-6 gap-y-2.5 gap-x-1.5 w-fit"
      >
        {DESKTOP_SHORTCUTS.map((appId) => {
          const spec = APP_REGISTRY[appId];
          const Icon = spec.icon;
          const isSelected = selectedShortcut === appId;
          return (
            <button
              key={appId}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                selectShortcut(appId);
              }}
              onDoubleClick={(e) => {
                e.stopPropagation();
                openApp(appId);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.stopPropagation();
                  openApp(appId);
                }
              }}
              className={`w-[86px] flex flex-col items-center gap-1 p-1.5 rounded-[3px] text-center cursor-pointer transition-colors ${
                isSelected
                  ? "bg-[#316ac5]/55 outline-1 outline-dotted outline-white/90"
                  : "hover:bg-white/15"
              }`}
            >
              <span
                className={`w-11 h-11 rounded-[7px] border shadow-[0_3px_6px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.45)] flex items-center justify-center ${iconAccentStyle[spec.accent]}`}
              >
                <Icon className="w-5 h-5 drop-shadow-[0_1px_1px_rgba(0,0,0,0.35)]" />
              </span>
              <span
                className={`text-[11px] font-sans leading-tight px-1 py-0.5 rounded-[2px] text-white ${
                  isSelected
                    ? "bg-[#316ac5]"
                    : "drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]"
                }`}
              >
                {spec.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Open windows */}
      <AnimatePresence>
        {windows
          .filter((w) => !w.minimized)
          .map((win) => (
            <DesktopWindow
              key={win.id}
              win={win}
              isActive={activeWindowId === win.id}
            >
              {renderWindowBody(win, () => openApp("projects"))}
            </DesktopWindow>
          ))}
      </AnimatePresence>

      {/* Alt+Tab / Alt+W visual HUD */}
      {switcherLabel && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[9700] px-4 py-2 bg-ink text-paper border-2 border-paper font-mono text-xs shadow-lg">
          Switched → {switcherLabel}
        </div>
      )}

      {/* Start Menu */}
      <AnimatePresence>
        {startOpen && <StartMenu onClose={() => setStartOpen(false)} />}
      </AnimatePresence>

      {/* Context Menu */}
      {ctxMenu && (
        <ContextMenu
          x={ctxMenu.x}
          y={ctxMenu.y}
          onClose={() => setCtxMenu(null)}
          onOpenPalette={() => setPaletteOpen(true)}
        />
      )}

      {/* Command Palette */}
      {paletteOpen && <CommandPalette onClose={() => setPaletteOpen(false)} />}

      {/* Bottom Taskbar */}
      <Taskbar
        startOpen={startOpen}
        onToggleStart={() => {
          setStartOpen((v) => !v);
          setCtxMenu(null);
        }}
        onOpenPalette={() => {
          setPaletteOpen(true);
          setStartOpen(false);
        }}
      />
    </main>
  );
}

export function DesktopShell({
  onEnterRecruiterMode,
}: {
  onEnterRecruiterMode: () => void;
}) {
  return (
    <WindowManagerProvider onEnterRecruiterMode={onEnterRecruiterMode}>
      <DesktopSurface />
    </WindowManagerProvider>
  );
}
