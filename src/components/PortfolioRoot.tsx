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

      {/* Pure curved CRT screen effects (reference proportions, no monitor body, original colors preserved) */}
      <div className="crt-scanlines" aria-hidden="true" />
      <div className="crt-flicker" aria-hidden="true" />
      <div className="crt-glass-overlay" aria-hidden="true" />

      {/* Feathered convex CRT glass aperture matching reference bowed top/bottom/side proportions */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 562"
        preserveAspectRatio="none"
        className="fixed inset-0 w-full h-full pointer-events-none z-[9997]"
      >
        <defs>
          <filter id="crtEdgeFeather" x="-6%" y="-6%" width="112%" height="112%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>
        {/* Soft feathered dark-glass barrel falloff */}
        <path
          fillRule="evenodd"
          fill="#000000"
          filter="url(#crtEdgeFeather)"
          d="M -40 -40 H 1040 V 602 H -40 Z M 46 20 Q 500 -8 954 20 Q 982 22 986 52 Q 1006 281 986 510 Q 982 540 954 542 Q 500 570 46 542 Q 18 540 14 510 Q -6 281 14 52 Q 18 22 46 20 Z"
        />
        {/* Crisp outer pure-black corner mask */}
        <path
          fillRule="evenodd"
          fill="#000000"
          d="M 0 0 H 1000 V 562 H 0 Z M 34 10 Q 500 -10 966 10 Q 992 12 995 40 Q 1006 281 995 522 Q 992 550 966 552 Q 500 572 34 552 Q 8 550 5 522 Q -6 281 5 40 Q 8 12 34 10 Z"
        />
      </svg>
    </div>
  );
}
