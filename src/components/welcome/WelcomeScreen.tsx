"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import { playOsSound } from "@/lib/sound";
import { PortfolioTerminal } from "./PortfolioTerminal";
import { WelcomeWindow } from "./WelcomeWindow";

interface WelcomeScreenProps {
  onExploreWork: () => void;
}

export function WelcomeScreen({ onExploreWork }: WelcomeScreenProps) {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

  useEffect(() => {
    if (!terminalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setTerminalOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [terminalOpen]);

  const handleOpenTerminal = () => {
    if (soundEnabled) playOsSound("open", true);
    setTerminalOpen(true);
  };

  const handleCloseTerminal = () => {
    if (soundEnabled) playOsSound("close", true);
    setTerminalOpen(false);
  };

  const handleExploreWork = () => {
    if (soundEnabled) playOsSound("click", true);
    onExploreWork();
  };

  const handlePlayClick = () => {
    if (soundEnabled) playOsSound("click", true);
  };

  return (
    <main className="xp-welcome-backdrop flex items-center justify-center p-4 sm:p-6 md:p-10">
      {/* Subtle Windows XP Bliss-inspired horizon at the bottom edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-0 h-28 sm:h-36 z-0"
        style={{
          background:
            "radial-gradient(120% 100% at 50% 100%, rgba(92, 165, 58, 0.34) 0%, rgba(92, 165, 58, 0.08) 52%, transparent 78%)",
        }}
      />

      <div className="relative z-10 w-full flex items-center justify-center">
        <AnimatePresence mode="wait">
          {!terminalOpen ? (
            <WelcomeWindow
              key="welcome-window"
              onOpenTerminal={handleOpenTerminal}
              onExploreWork={handleExploreWork}
              terminalOpen={terminalOpen}
              soundEnabled={soundEnabled}
              onToggleSound={() => setSoundEnabled((prev) => !prev)}
            />
          ) : (
            <PortfolioTerminal
              key="portfolio-terminal"
              onClose={handleCloseTerminal}
              onExploreWork={handleExploreWork}
              onPlayClickSound={handlePlayClick}
            />
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
