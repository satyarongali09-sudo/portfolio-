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
    <div className="crt-monitor-bezel">
      <div className="crt-screen">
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
        <div className="crt-glass-overlay" aria-hidden="true" />
      </div>
      {/* Subtle CRT bezel bottom rim with tiny power LED */}
      <div
        aria-hidden="true"
        className="h-[6px] pt-1 px-5 flex items-center justify-end gap-2 select-none"
      >
        <span className="font-mono text-[8px] tracking-[0.22em] text-white/35 uppercase">
          SATYA.OS CRT-17
        </span>
        <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80] shadow-[0_0_6px_#4ade80]" />
      </div>
    </div>
  );
}
