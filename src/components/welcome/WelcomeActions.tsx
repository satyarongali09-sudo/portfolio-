"use client";

import { ArrowRight, Terminal } from "lucide-react";

interface WelcomeActionsProps {
  onOpenTerminal: () => void;
  onExploreWork: () => void;
  terminalOpen: boolean;
}

export function WelcomeActions({
  onOpenTerminal,
  onExploreWork,
  terminalOpen,
}: WelcomeActionsProps) {
  return (
    <div className="xp-welcome-dialog-box p-3.5 sm:p-4">
      <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#d5d0be]">
        <div className="flex items-center gap-2 min-w-0">
          <span
            aria-hidden="true"
            className="inline-flex h-2.5 w-2.5 shrink-0 rounded-full bg-[#3c8c3c] ring-2 ring-[#3c8c3c]/25"
          />
          <span className="font-mono text-[11px] font-semibold tracking-wide text-[#49463c] truncate">
            SYSTEM PROMPT · CHOOSE AN ACTION
          </span>
        </div>
        <span className="hidden sm:inline-block font-mono text-[10px] text-[#6e6c67]">
          Enter / Click
        </span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <button
          type="button"
          onClick={onOpenTerminal}
          aria-expanded={terminalOpen}
          className="xp-welcome-primary-btn inline-flex items-center justify-center gap-2.5 px-5 py-3 min-h-[44px] font-mono text-xs sm:text-sm font-bold tracking-[0.04em] cursor-pointer"
        >
          <Terminal className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>[ OPEN TERMINAL ]</span>
        </button>

        <button
          type="button"
          onClick={onExploreWork}
          className="xp-welcome-secondary-btn inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] font-display text-xs sm:text-sm font-bold tracking-[0.03em] cursor-pointer"
        >
          <span>EXPLORE MY WORK</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
