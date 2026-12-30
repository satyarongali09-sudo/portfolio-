"use client";

import { motion, useReducedMotion } from "motion/react";
import { Monitor, Volume2, VolumeX } from "lucide-react";
import { WelcomeActions } from "./WelcomeActions";

interface WelcomeWindowProps {
  onOpenTerminal: () => void;
  onExploreWork: () => void;
  terminalOpen: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function WelcomeWindow({
  onOpenTerminal,
  onExploreWork,
  terminalOpen,
  soundEnabled,
  onToggleSound,
}: WelcomeWindowProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      aria-labelledby="welcome-headline"
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 300, damping: 26 }
      }
      className="xp-welcome-window w-full max-w-[680px] overflow-hidden"
    >
      {/* Authentic Windows XP Luna Title Bar */}
      <header className="xp-welcome-titlebar flex items-center justify-between gap-3 px-3.5 py-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            aria-hidden="true"
            className="w-5 h-5 rounded-[3px] bg-white/15 border border-white/35 flex items-center justify-center shrink-0"
          >
            <Monitor className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="font-sans text-xs sm:text-[13px] font-bold tracking-[0.01em] truncate">
            SATYA.OS — Welcome
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? "Mute interface sounds" : "Enable subtle interface sounds"}
            title={soundEnabled ? "Interface sounds: On" : "Interface sounds: Off"}
            className="w-6 h-6 rounded-[3px] bg-white/15 hover:bg-white/25 border border-white/35 flex items-center justify-center text-white cursor-pointer transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-white"
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>

          {/* Classic XP decorative window controls (non-destructive on welcome screen) */}
          <span
            aria-hidden="true"
            className="hidden sm:inline-flex items-center justify-center w-6 h-6 rounded-[3px] bg-gradient-to-b from-[#6bb6ff] to-[#1a66d1] border border-white/50 text-[11px] font-bold leading-none opacity-85"
          >
            _
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:inline-flex items-center justify-center w-6 h-6 rounded-[3px] bg-gradient-to-b from-[#f38068] to-[#c7331a] border border-white/55 text-[11px] font-bold leading-none opacity-90"
          >
            ×
          </span>
        </div>
      </header>

      {/* Subtle XP Sub-strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-1.5 bg-[#e6e2cf] border-b border-[#c5c0ae] font-mono text-[11px] text-[#4c493e]">
        <span>AI-Assisted Software Developer | Product Builder</span>
        <span className="text-[#193d94] font-semibold">B.Tech CSE · Builder</span>
      </div>

      {/* Main Window Body */}
      <div className="p-4 sm:p-7 space-y-5 sm:space-y-6">
        <div className="xp-welcome-inset p-5 sm:p-7 relative overflow-hidden">
          {/* Subtle XP sky accent wash at top-right */}
          <div
            aria-hidden="true"
            className="absolute -top-12 -right-12 w-48 h-48 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(36, 85, 197, 0.11) 0%, rgba(36, 85, 197, 0) 72%)",
            }}
          />

          <div className="relative z-10 space-y-3.5">
            <p className="font-mono text-xs sm:text-[13px] font-bold tracking-[0.14em] uppercase text-[#193d94]">
              HELLO, I&apos;M SATYA.
            </p>

            <h1
              id="welcome-headline"
              className="font-display text-3xl sm:text-[40px] md:text-[44px] font-bold tracking-[-0.035em] leading-[1.04] text-[#171717]"
            >
              I BUILD IDEAS INTO REAL SOFTWARE.
            </h1>

            <p className="text-sm sm:text-[15.5px] leading-[1.65] text-[#2b2a27] max-w-[54ch]">
              I&apos;m a Computer Science student exploring the intersection of software
              development, AI-assisted workflows, and product thinking. I enjoy turning
              ideas into functional applications, experimenting with technology, and
              learning by building.
            </p>

            <p className="pt-1 font-serif italic text-lg sm:text-[21px] text-[#193d94]">
              Curious by nature. Builder by habit. Always learning.
            </p>
          </div>
        </div>

        {/* Classic XP Dialog Action Box */}
        <WelcomeActions
          onOpenTerminal={onOpenTerminal}
          onExploreWork={onExploreWork}
          terminalOpen={terminalOpen}
        />
      </div>

      {/* Classic XP Status Bar */}
      <footer className="xp-statusbar flex items-center justify-between gap-3 px-4 py-1.5 text-[11px]">
        <span className="truncate">
          Workspace ready · Press Open Terminal to explore interactively
        </span>
        <span className="font-mono shrink-0 text-[#4c493e]">SATYA.OS</span>
      </footer>
    </motion.section>
  );
}
