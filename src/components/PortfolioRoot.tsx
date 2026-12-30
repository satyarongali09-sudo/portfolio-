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
      <div className="crt-frame">
        <div className="crt-screen-inner crt-on">
          <DesktopShell
            initialApp="welcome"
            onEnterRecruiterMode={() => setRecruiterMode(true)}
          />
          {!bootDone && (
            <BootSequence
              onEnterWorkspace={() => setBootDismissed(true)}
              onRecruiterMode={() => {
                setBootDismissed(true);
                setRecruiterMode(true);
              }}
            />
          )}

          {/* CRT scanlines, subtle flicker & light glass reflection inside safe curved frame */}
          <div className="crt-scanlines" aria-hidden="true" />
          <div className="crt-flicker" aria-hidden="true" />
          <div className="crt-glass-overlay" aria-hidden="true" />
        </div>

        {/* Convex 16:10 bulged CRT aperture extending smoothly to all 4 corners */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 625"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none z-[9997]"
        >
          <defs>
            <filter id="crtOuterSoft" x="-4%" y="-4%" width="108%" height="108%">
              <feGaussianBlur stdDeviation="4" />
            </filter>
          </defs>
          <path
            fillRule="evenodd"
            fill="#000000"
            filter="url(#crtOuterSoft)"
            d="M -20 -20 H 1020 V 645 H -20 Z M 38 14 Q 500 -2 962 14 Q 988 16 990 42 Q 1002 312.5 990 583 Q 988 609 962 611 Q 500 627 38 611 Q 12 609 10 583 Q -2 312.5 10 42 Q 12 16 38 14 Z"
          />
          <path
            fillRule="evenodd"
            fill="#000000"
            d="M 0 0 H 1000 V 625 H 0 Z M 34 11 Q 500 -4 966 11 Q 991 13 993 38 Q 1004 312.5 993 587 Q 991 612 966 614 Q 500 629 34 614 Q 9 612 7 587 Q -4 312.5 7 38 Q 9 13 34 11 Z"
          />
        </svg>
      </div>
    </div>
  );
}
