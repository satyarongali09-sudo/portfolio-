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
  const [crtPowerOn, setCrtPowerOn] = useState(true);
  const [crtFxEnabled, setCrtFxEnabled] = useState(true);
  const [powerCycleKey, setPowerCycleKey] = useState(0);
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
        <div
          className={`crt-screen-inner ${crtPowerOn ? "crt-on" : "crt-off"}`}
          aria-hidden={!crtPowerOn}
        >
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

        {/* Lucas Bebber / hut8 CRT scanlines, RGB grille, flicker, curved glass & AV-1 badge */}
        {crtPowerOn && crtFxEnabled && (
          <>
            <div className="crt-scanlines" aria-hidden="true" />
            <div className="crt-flicker" aria-hidden="true" />
            <div key={powerCycleKey} className="crt-av-badge" aria-hidden="true">
              AV-1
            </div>
          </>
        )}
        <div className="crt-glass-overlay" aria-hidden="true" />

        {/* Click screen to power back on if turned off */}
        {!crtPowerOn && (
          <button
            type="button"
            onClick={() => {
              setCrtPowerOn(true);
              setPowerCycleKey((k) => k + 1);
            }}
            className="fixed inset-0 z-[9998] flex items-center justify-center bg-transparent text-white/60 hover:text-white font-mono text-xs tracking-widest uppercase cursor-pointer"
          >
            Monitor Off — Click Power or Screen to Turn On
          </button>
        )}
      </div>

      {/* Retro CRT Bezel Bottom Rim with Power & Scanline Controls */}
      <div className="h-[18px] pt-1.5 px-6 flex items-center justify-between select-none">
        <span className="font-mono text-[9px] tracking-[0.26em] text-white/35 uppercase">
          SATYA.OS TRINITRON CRT-17
        </span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setCrtFxEnabled((v) => !v)}
            className="font-mono text-[9px] tracking-wider uppercase text-white/55 hover:text-white cursor-pointer"
            title="Toggle CRT scanlines & flicker"
          >
            CRT FX: {crtFxEnabled ? "ON" : "OFF"}
          </button>
          <button
            type="button"
            onClick={() => {
              setCrtPowerOn((on) => {
                if (!on) setPowerCycleKey((k) => k + 1);
                return !on;
              });
            }}
            aria-label={crtPowerOn ? "Turn CRT monitor off" : "Turn CRT monitor on"}
            className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[3px] bg-white/10 hover:bg-white/20 border border-white/20 font-mono text-[9px] tracking-wider uppercase text-white/80 cursor-pointer"
          >
            <span
              className={`w-2 h-2 rounded-full transition-colors ${
                crtPowerOn
                  ? "bg-[#22ff55] shadow-[0_0_8px_#22ff55]"
                  : "bg-[#003321] border border-white/30"
              }`}
            />
            {crtPowerOn ? "Power" : "Standby"}
          </button>
        </div>
      </div>
    </div>
  );
}
