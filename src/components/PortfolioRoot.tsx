"use client";

import { useState, useSyncExternalStore } from "react";
import { BootSequence, shouldSkipBoot } from "./desktop/BootSequence";
import { DesktopShell } from "./desktop/DesktopShell";
import { MobilePortfolio } from "./mobile/MobilePortfolio";
import { RecruiterView } from "./recruiter/RecruiterView";

const emptySubscribe = () => () => {};

function subscribeMobile(callback: () => void) {
  const mq = window.matchMedia("(max-width: 1023px)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getMobileSnapshot() {
  return window.matchMedia("(max-width: 1023px)").matches;
}

export function PortfolioRoot() {
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const isMobile = useSyncExternalStore(
    subscribeMobile,
    getMobileSnapshot,
    () => false
  );
  const skipBootByPreference = useSyncExternalStore(
    emptySubscribe,
    shouldSkipBoot,
    () => false
  );

  const [recruiterMode, setRecruiterMode] = useState(false);
  const [bootDismissed, setBootDismissed] = useState(false);
  const bootDone = bootDismissed || skipBootByPreference;

  if (recruiterMode) {
    return <RecruiterView onBackToDesktop={() => setRecruiterMode(false)} />;
  }

  // SSR / pre-hydration clean shell so portfolio remains readable without JS glitches
  if (!hydrated) {
    return (
      <div className="min-h-screen bg-cobalt text-paper flex flex-col items-center justify-center p-6 text-center">
        <h1 className="font-display text-5xl font-bold tracking-[-0.04em]">
          SATYA<span className="text-coral">.</span>OS
        </h1>
        <p className="mt-2 font-serif italic text-xl text-cream">
          I turn ideas into digital products.
        </p>
        <a
          href="/recruiter"
          className="mt-6 px-4 py-2 bg-paper text-ink border-2 border-ink font-display font-bold text-sm"
        >
          Open Recruiter Mode
        </a>
      </div>
    );
  }

  if (isMobile) {
    return <MobilePortfolio onEnterRecruiterMode={() => setRecruiterMode(true)} />;
  }

  return (
    <div className="crt-screen">
      <div className="crt-screen-inner crt-on">
        <DesktopShell onEnterRecruiterMode={() => setRecruiterMode(true)} />
        {!bootDone && (
          <BootSequence
            onEnterWorkspace={() => setBootDismissed(true)}
            onRecruiterMode={() => {
              setBootDismissed(true);
              setRecruiterMode(true);
            }}
          />
        )}
      </div>

      {/* Pure curved CRT screen effects (no monitor body, taskbar fully unclipped) */}
      <div className="crt-scanlines" aria-hidden="true" />
      <div className="crt-flicker" aria-hidden="true" />
      <div className="crt-glass-overlay" aria-hidden="true" />

      {/* Subtle curved CRT corner vignette rim (minimal dark curved corners only) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 620"
        preserveAspectRatio="none"
        className="fixed inset-0 w-full h-full pointer-events-none z-[9997]"
      >
        <path
          fillRule="evenodd"
          fill="#070709"
          d="M 0 0 H 1000 V 620 H 0 Z M 22 4 Q 500 -4 978 4 Q 996 5 997 24 Q 1003 310 997 596 Q 996 615 978 616 Q 500 624 22 616 Q 4 615 3 596 Q -3 310 3 24 Q 4 5 22 4 Z"
        />
      </svg>
    </div>
  );
}
