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
      setNow(d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
      setDateStr(d.toLocaleDateString([], { month: "short", day: "numeric" }));
    };
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <footer
      className="fixed bottom-0 left-0 right-0 h-[38px] pb-[2px] xp-taskbar z-[9000] flex items-center justify-between select-none"
      aria-label="SATYA.OS Taskbar"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center h-full min-w-0 flex-1 gap-1.5 pr-2">
        <button
          type="button"
          onClick={onToggleStart}
          aria-expanded={startOpen}
          aria-haspopup="menu"
          className="xp-start-btn h-full pl-7 pr-5 flex items-center gap-2 font-sans font-bold italic text-[17px] tracking-tight cursor-pointer shrink-0"
        >
          <span className="xp-windows-flag w-[18px] h-[18px]" aria-hidden="true">
            <span className="xp-windows-flag-red rounded-[1px]" />
            <span className="xp-windows-flag-green rounded-[1px]" />
            <span className="xp-windows-flag-blue rounded-[1px]" />
            <span className="xp-windows-flag-yellow rounded-[1px]" />
          </span>
          <span>start</span>
        </button>

        <div className="w-[1px] h-[22px] bg-black/20 border-r border-white/15 shrink-0" />

        <div className="flex items-center gap-1 min-w-0 overflow-x-auto py-1">
          {windows.map((win) => {
            const iconSrc = APP_REGISTRY[win.appId].iconSrc;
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
                className={`xp-taskbar-item h-[26px] px-2.5 flex items-center gap-1.5 max-w-[170px] min-w-[96px] shrink-0 text-[11px] font-medium cursor-pointer ${
                  active ? "xp-taskbar-item-active" : ""
                }`}
              >
                <img
                  src={iconSrc}
                  alt=""
                  className="w-4 h-4 object-contain [image-rendering:pixelated] shrink-0"
                />
                <span className="truncate">{win.title.replace("SATYA.OS — ", "")}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="xp-taskbar-tray h-full flex items-center gap-2 pl-2.5 pr-7 shrink-0 text-white">
        <button
          type="button"
          onClick={onOpenPalette}
          title="Command Palette (Ctrl+K)"
          className="h-[22px] px-2 inline-flex items-center gap-1 rounded-[3px] bg-white/15 hover:bg-white/25 border border-white/30 text-[10px] font-mono cursor-pointer"
        >
          <Search className="w-3 h-3" />
          <span className="hidden xl:inline">Ctrl+K</span>
        </button>

        <button
          type="button"
          onClick={onEnterRecruiterMode}
          className="h-[22px] px-2.5 inline-flex items-center gap-1 rounded-[3px] bg-[#e86b2b] hover:bg-[#f27c3d] text-white border border-white/60 text-[11px] font-bold shadow-[0_1px_2px_rgba(0,0,0,0.3)] cursor-pointer tactile"
        >
          <Briefcase className="w-3 h-3" />
          <span>Recruiter Mode</span>
        </button>

        <div className="w-px h-[20px] bg-black/20 border-r border-white/15" />

        <button
          type="button"
          onClick={() => setSoundEnabled(!soundEnabled)}
          aria-label={soundEnabled ? "Mute OS sounds" : "Enable optional OS sounds"}
          title={soundEnabled ? "Sound On (click to mute)" : "Sound Off (click to enable)"}
          className="text-white/90 hover:text-white cursor-pointer"
        >
          {soundEnabled ? (
            <Volume2 className="w-3.5 h-3.5" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 opacity-85" />
          )}
        </button>

        <div className="text-right leading-none font-sans tabular-nums pl-1" title={dateStr}>
          <div className="text-[11px] font-bold drop-shadow-[0_1px_1px_rgba(0,0,0,0.5)]">
            {now || "—:—"}
          </div>
          <div className="text-[9px] text-white/85 mt-0.5">{dateStr}</div>
        </div>
      </div>
    </footer>
  );
}
