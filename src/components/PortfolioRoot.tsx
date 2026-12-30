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

        {/* Subtle outer bowed CRT edge frame strictly in the black margin — never covers taskbar or icons */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 562"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none z-[9997]"
        >
          <defs>
            <filter id="crtOuterSoft" x="-4%" y="-4%" width="108%" height="108%">
              <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>
          <path
            fillRule="evenodd"
            fill="#000000"
            filter="url(#crtOuterSoft)"
            d="M -20 -20 H 1020 V 582 H -20 Z M 28 11 Q 500 2 972 11 Q 988 12 990 29 Q 998 281 990 533 Q 988 550 972 551 Q 500 560 28 551 Q 12 550 10 533 Q 2 281 10 29 Q 12 12 28 11 Z"
          />
          <path
            fillRule="evenodd"
            fill="#000000"
            d="M 0 0 H 1000 V 562 H 0 Z M 26 9 Q 500 0 974 9 Q 990 10 992 27 Q 1000 281 992 535 Q 990 552 974 553 Q 500 562 26 553 Q 10 552 8 535 Q 0 281 8 27 Q 10 10 26 9 Z"
          />
        </svg>
      </div>
    </div>
  );
}
