"use client";

import { useEffect, useState } from "react";
import { Briefcase, Search, Volume2, VolumeX } from "lucide-react";
import { APP_REGISTRY } from "./types";
import { useWindowManager } from "./WindowManagerContext";

export function Taskbar({
  startOpen,
  onToggleStart,
  onOpenPalette,
}: {
  startOpen: boolean;
  onToggleStart: () => void;
  onOpenPalette: () => void;
}) {
  const {
    windows,
    activeWindowId,
    focusWindow,
    minimizeWindow,
    soundEnabled,
    setSoundEnabled,
    onEnterRecruiterMode,
  } = useWindowManager();

  const [now, setNow] = useState<string>("");
  const [dateStr, setDateStr] = useState<string>("");

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setNow(
        d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      );
      setDateStr(
        d.toLocaleDateString([], { month: "short", day: "numeric" })
      );
    };
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <footer
      className="fixed bottom-0 left-0 right-0 h-[46px] xp-taskbar z-[9000] flex items-center justify-between gap-2 select-none"
      aria-label="SATYA.OS Taskbar"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Left: Start button + open window tabs */}
      <div className="flex items-center h-full min-w-0 flex-1 gap-1.5 pr-2">
        <button
          type="button"
          onClick={onToggleStart}
          aria-expanded={startOpen}
          aria-haspopup="menu"
          className="xp-start-btn h-full px-4 sm:px-5 flex items-center gap-2 text-paper font-display font-bold italic text-base tracking-tight cursor-pointer shrink-0 rounded-r-xl"
        >
          <span className="inline-grid grid-cols-2 gap-[2px] w-3.5 h-3.5">
            <span className="bg-coral" />
            <span className="bg-paper" />
            <span className="bg-cobalt-light" />
            <span className="bg-cream" />
          </span>
          <span>start</span>
        </button>

        <div className="flex items-center gap-1 min-w-0 overflow-x-auto py-1">
          {windows.map((win) => {
            const Icon = APP_REGISTRY[win.appId].icon;
            const active = activeWindowId === win.id && !win.minimized;
            return (
              <button
                key={win.id}
                type="button"
                onClick={() => {
                  if (active) {
                    minimizeWindow(win.id);
                  } else {
                    focusWindow(win.id);
                  }
                }}
                className={`h-[32px] px-2.5 flex items-center gap-1.5 max-w-[175px] shrink-0 rounded-[4px] text-xs font-medium border transition-colors cursor-pointer tactile ${
                  active
                    ? "bg-cobalt-dark text-paper border-ink/70 shadow-[inset_0_1px_4px_rgba(0,0,0,0.45)]"
                    : "bg-cobalt-light/45 text-paper border-paper/30 hover:bg-cobalt-light/70"
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{win.title.replace("SATYA.OS — ", "")}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Quick tools + System tray */}
      <div className="flex items-center h-full shrink-0 gap-1.5 pr-2">
        <button
          type="button"
          onClick={onOpenPalette}
          title="Command Palette (Ctrl+K)"
          className="h-[30px] px-2.5 inline-flex items-center gap-1.5 rounded-[4px] bg-cobalt-dark/65 hover:bg-cobalt-dark text-paper border border-paper/25 font-mono text-[11px] cursor-pointer tactile"
        >
          <Search className="w-3.5 h-3.5" />
          <span className="hidden xl:inline">Ctrl+K</span>
        </button>

        <button
          type="button"
          onClick={onEnterRecruiterMode}
          className="h-[30px] px-3 inline-flex items-center gap-1.5 rounded-[4px] bg-coral hover:bg-coral-dark text-paper border border-ink font-display font-bold text-xs cursor-pointer tactile shadow-[1px_1px_0_#171717]"
        >
          <Briefcase className="w-3.5 h-3.5" />
          <span>Recruiter Mode</span>
        </button>

        <div className="h-full flex items-center gap-2.5 pl-3 pr-2 ml-1 bg-cobalt-dark/80 border-l-2 border-ink/35 text-paper">
          <button
            type="button"
            onClick={() => setSoundEnabled(!soundEnabled)}
            aria-label={soundEnabled ? "Mute OS sounds" : "Enable optional OS sounds"}
            title={soundEnabled ? "Sound On (click to mute)" : "Sound Off (click to enable)"}
            className="text-cream hover:text-paper cursor-pointer"
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 opacity-80" />
            )}
          </button>
          <div className="text-right leading-none font-mono tabular-nums">
            <div className="text-[11px] font-semibold">{now || "—:—"}</div>
            <div className="text-[9px] text-cream/80 mt-0.5">{dateStr}</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
