"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import { getProjectBySlug } from "@/data/projects";
import { APP_REGISTRY, DESKTOP_SHORTCUTS, type AppId, type WindowState } from "./types";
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
import { MinesweeperWindow } from "../windows/MinesweeperWindow";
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
    case "minesweeper":
      return <MinesweeperWindow />;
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

      {/* Classic XP desktop shortcuts grid with authentic sliced pixel icons */}
      <nav
        aria-label="Desktop shortcuts"
        className="relative z-[2] pt-5 pl-4 pb-14 grid grid-flow-col grid-rows-6 gap-y-3 gap-x-3 w-fit"
      >
        {DESKTOP_SHORTCUTS.map((appId) => {
          const spec = APP_REGISTRY[appId];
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
              className={`w-[100px] flex flex-col items-center gap-1.5 p-2 rounded-[4px] text-center cursor-pointer transition-colors ${
                isSelected
                  ? "bg-[#316ac5]/55 outline-1 outline-dotted outline-white/90"
                  : "hover:bg-white/15"
              }`}
            >
              <img
                src={spec.iconSrc}
                alt={spec.label}
                draggable={false}
                className="w-12 h-12 object-contain [image-rendering:pixelated] drop-shadow-[0_2px_3px_rgba(0,0,0,0.6)]"
              />
              <span
                className={`text-[13px] font-medium font-sans leading-tight px-1.5 py-0.5 rounded-[2px] text-white ${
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
  initialApp = "welcome",
}: {
  onEnterRecruiterMode: () => void;
  initialApp?: AppId;
}) {
  return (
    <WindowManagerProvider
      onEnterRecruiterMode={onEnterRecruiterMode}
      initialApp={initialApp}
    >
      <DesktopSurface />
    </WindowManagerProvider>
  );
}
