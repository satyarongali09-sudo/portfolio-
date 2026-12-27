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
      <div className="crt-bezel-well">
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

          {/* Bowed Convex CRT Inner Plastic Mask — curves all 4 sides gently outward instead of straight lines */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 620"
            preserveAspectRatio="none"
            className="fixed inset-0 w-full h-full pointer-events-none z-[9997]"
          >
            <defs>
              <linearGradient id="crtPlasticMask" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#939087" />
                <stop offset="16%" stopColor="#b9b6ac" />
                <stop offset="52%" stopColor="#cecbc2" />
                <stop offset="86%" stopColor="#e2e0d7" />
                <stop offset="100%" stopColor="#eceae2" />
              </linearGradient>
            </defs>
            {/* Outer rect minus convex pillow-curved CRT opening */}
            <path
              fillRule="evenodd"
              fill="url(#crtPlasticMask)"
              d="M 0 0 H 1000 V 620 H 0 Z M 38 14 Q 500 -4 962 14 Q 988 15 990 42 Q 1004 310 990 578 Q 988 605 962 606 Q 500 624 38 606 Q 12 605 10 578 Q -4 310 10 42 Q 12 15 38 14 Z"
            />
            {/* Crisp dark inner rubber tube rim along the curved opening */}
            <path
              fill="none"
              stroke="rgba(22, 20, 18, 0.72)"
              strokeWidth="3.5"
              d="M 38 14 Q 500 -4 962 14 Q 988 15 990 42 Q 1004 310 990 578 Q 988 605 962 606 Q 500 624 38 606 Q 12 605 10 578 Q -4 310 10 42 Q 12 15 38 14 Z"
            />
          </svg>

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
      </div>

      {/* Vintage Beige/Off-White Plastic Bottom Bezel Slot & Controls */}
      <div className="mt-2.5 px-3 flex items-center justify-between gap-4 select-none">
        <div className="crt-plastic-groove h-[14px] flex-1 rounded-[2px] flex items-center px-3 justify-between">
          <span className="font-mono text-[9px] font-bold tracking-[0.22em] text-[#4f4d46] uppercase">
            SATYA.OS CRT-17
          </span>
          <button
            type="button"
            onClick={() => setCrtFxEnabled((v) => !v)}
            className="font-mono text-[9px] font-bold tracking-wider uppercase text-[#3d3b35] hover:text-[#0054e3] cursor-pointer"
            title="Toggle CRT scanlines & flicker"
          >
            CRT FX: {crtFxEnabled ? "ON" : "OFF"}
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setCrtPowerOn((on) => {
              if (!on) setPowerCycleKey((k) => k + 1);
              return !on;
            });
          }}
          aria-label={crtPowerOn ? "Turn CRT monitor off" : "Turn CRT monitor on"}
          className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[3px] bg-gradient-to-b from-[#ebe9e1] to-[#c8c5bb] hover:brightness-105 border border-[#8e8b82] shadow-[inset_0_1px_0_#ffffff,0_1px_1px_rgba(0,0,0,0.2)] font-mono text-[9px] font-bold tracking-wider uppercase text-[#33322d] cursor-pointer shrink-0"
        >
          <span
            className={`w-2 h-2 rounded-full transition-colors ${
              crtPowerOn
                ? "bg-[#22c55e] shadow-[0_0_6px_#22c55e]"
                : "bg-[#4a554c] border border-[#2d332e]"
            }`}
          />
          {crtPowerOn ? "Power" : "Standby"}
        </button>
      </div>
    </div>
  );
}
