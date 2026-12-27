"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Briefcase, Power, SkipForward } from "lucide-react";
import { PROFILE } from "@/data/profile";

const SKIP_KEY = "satya-os-skip-intro";

export function shouldSkipBoot(): boolean {
  if (typeof window === "undefined") return false;
  try {
    if (window.localStorage.getItem(SKIP_KEY) === "true") return true;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return true;
  } catch {
    return false;
  }
  return false;
}

function Win7FlagSmall() {
  return (
    <svg width="24" height="20" viewBox="0 0 200 170" fill="none" aria-hidden="true">
      <path d="M 30 22 Q 40 16, 56 15 Q 80 12, 102 18 L 102 82 Q 80 76, 56 80 Q 40 82, 30 88 Z" fill="#ff4e00" />
      <path d="M 114 20 Q 126 14, 142 12 Q 165 10, 188 16 L 188 80 Q 165 86, 142 82 Q 126 80, 114 76 Z" fill="#7fba00" />
      <path d="M 30 98 Q 40 92, 56 90 Q 80 86, 102 92 L 102 156 Q 80 150, 56 154 Q 40 156, 30 162 Z" fill="#00a4ef" />
      <path d="M 114 94 Q 126 88, 142 86 Q 165 84, 188 90 L 188 154 Q 165 160, 142 156 Q 126 154, 114 148 Z" fill="#ffb900" />
    </svg>
  );
}

export function BootSequence({
  onEnterWorkspace,
  onRecruiterMode,
}: {
  onEnterWorkspace: () => void;
  onRecruiterMode: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const [stage, setStage] = useState<"boot" | "login">(prefersReduced ? "login" : "boot");
  const [rememberSkip, setRememberSkip] = useState(false);
  const [passInput, setPassInput] = useState("");

  useEffect(() => {
    if (stage !== "boot") return;
    const t = window.setTimeout(() => {
      setStage("login");
    }, 2400);
    return () => {
      window.clearTimeout(t);
    };
  }, [stage]);

  const handleEnter = (skipNextTime?: boolean) => {
    if (skipNextTime ?? rememberSkip) {
      try {
        window.localStorage.setItem(SKIP_KEY, "true");
      } catch {
        // Ignore storage failures
      }
    }
    onEnterWorkspace();
  };

  if (stage === "boot") {
    return (
      <div
        className="fixed inset-0 z-[9999] bg-black text-white flex flex-col items-center justify-center select-none overflow-hidden"
        role="dialog"
        aria-label="Starting SATYA.OS Boot Animation"
      >
        <div className="fixed top-5 right-6 flex items-center gap-3 z-10">
          <button
            type="button"
            onClick={onRecruiterMode}
            className="text-xs text-white/75 hover:text-white underline underline-offset-4 cursor-pointer flex items-center gap-1.5"
          >
            <Briefcase className="w-3.5 h-3.5" /> Recruiter Mode
          </button>
          <button
            type="button"
            onClick={() => handleEnter(false)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs bg-white/10 hover:bg-white/20 text-white border border-white/30 rounded-sm cursor-pointer"
          >
            <SkipForward className="w-3.5 h-3.5" /> Skip Intro
          </button>
        </div>

        <div className="flex flex-col items-center">
          <div className="win7-stage" aria-hidden="true">
            <div className="win7-orb win7-orb-red" />
            <div className="win7-orb win7-orb-green" />
            <div className="win7-orb win7-orb-blue" />
            <div className="win7-orb win7-orb-yellow" />
          </div>

          <h1 className="mt-10 font-serif text-3xl sm:text-4xl font-normal tracking-wide text-white drop-shadow-[0_0_16px_rgba(255,255,255,0.22)]">
            Starting SATYA.OS
          </h1>
          <p className="mt-2 font-mono text-[11px] text-white/50 tracking-widest uppercase">
            {PROFILE.tagline}
          </p>
        </div>

        <div className="fixed bottom-6 text-[11px] text-[#777] font-sans">
          © Satya · Personal Developer Workspace
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col justify-between select-none text-white overflow-hidden"
      role="dialog"
      aria-label="SATYA.OS Windows 7 Aero Login Screen"
      style={{
        background:
          "radial-gradient(ellipse at 52% 28%, #34b5f5 0%, #198bd9 42%, #0c62b3 78%, #074487 100%)",
      }}
    >
      {/* Signature Windows 7 Aero Translucent Swooping Light Ribbons */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <defs>
          <linearGradient id="aeroWave1" x1="0%" y1="0%" x2="100%" y2="40%">
            <stop offset="0%" stopColor="#8ce8ff" stopOpacity="0.28" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#6cf5c2" stopOpacity="0.22" />
          </linearGradient>
          <linearGradient id="aeroWave2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#72d8ff" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#2df0a8" stopOpacity="0.18" />
          </linearGradient>
        </defs>
        <path
          d="M-80 280 C260 220, 620 260, 1520 420"
          stroke="url(#aeroWave1)"
          strokeWidth="3.5"
          fill="none"
        />
        <path
          d="M-120 80 C340 40, 560 460, 1540 240"
          stroke="url(#aeroWave2)"
          strokeWidth="2.5"
          fill="none"
        />
        <path
          d="M220 -40 C160 260, 440 520, 920 940"
          stroke="#ffffff"
          strokeOpacity="0.14"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M-100 620 C360 490, 940 610, 1540 760"
          stroke="#79f2c0"
          strokeOpacity="0.22"
          strokeWidth="2"
          fill="none"
        />
        <ellipse
          cx="1180"
          cy="140"
          rx="420"
          ry="180"
          fill="#7de3ff"
          fillOpacity="0.12"
        />
      </svg>

      {/* Top-right quick skip */}
      <div className="relative z-10 flex items-center justify-end gap-3 px-6 pt-5">
        <button
          type="button"
          onClick={() => handleEnter(false)}
          className="inline-flex items-center gap-1.5 px-3 py-1 text-[11px] bg-white/12 hover:bg-white/22 text-white border border-white/35 rounded-[3px] backdrop-blur-xs cursor-pointer transition-colors"
        >
          <SkipForward className="w-3.5 h-3.5" /> Skip Intro
        </button>
      </div>

      {/* Centered Windows 7 Aero User Avatar + Input Row */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.24, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center justify-center px-4 -mt-4"
      >
        {/* Iconic Glassy Aero Squircle Avatar Frame */}
        <button
          type="button"
          onClick={() => handleEnter()}
          aria-label="Click Satya avatar to enter workspace"
          className="group relative p-[9px] rounded-[16px] cursor-pointer transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98]"
          style={{
            background:
              "linear-gradient(180deg, rgba(240,250,255,0.88) 0%, rgba(165,220,250,0.62) 48%, rgba(105,180,232,0.72) 100%)",
            boxShadow:
              "0 8px 26px rgba(0, 32, 74, 0.5), inset 0 1px 1px rgba(255,255,255,0.95), 0 0 0 1px rgba(10, 55, 110, 0.55)",
          }}
        >
          {/* Inner portrait */}
          <div className="relative w-[132px] h-[132px] rounded-[8px] overflow-hidden border border-[#1d5e99]/80 bg-[#e6eef5]">
            <img
              src={PROFILE.photos.mainPortrait}
              alt={PROFILE.photos.mainPortraitAlt}
              className="w-full h-full object-cover object-top"
            />
            {/* Glossy Aero top-half sheen */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[46%] pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.06) 100%)",
              }}
            />
          </div>
        </button>

        {/* Centered Username */}
        <h1
          className="mt-4 font-sans text-[28px] font-normal tracking-[0.01em] text-white"
          style={{ textShadow: "0 2px 6px rgba(0, 28, 70, 0.72)" }}
        >
          {PROFILE.name}
        </h1>
        <p
          className="text-xs text-white/85 -mt-0.5"
          style={{ textShadow: "0 1px 3px rgba(0, 28, 70, 0.65)" }}
        >
          {PROFILE.positioning}
        </p>

        {/* Iconic Windows 7 White Input + Circular Glossy Arrow Button */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleEnter();
          }}
          className="mt-4 flex items-center gap-2"
        >
          <input
            type="password"
            value={passInput}
            onChange={(e) => setPassInput(e.target.value)}
            placeholder="Enter Workspace (no password needed)"
            aria-label="Optional password input — press Enter to open workspace"
            className="w-[248px] sm:w-[272px] h-[30px] px-2.5 text-[12px] text-[#171717] bg-white rounded-[3px] border border-[#2a6fa8] shadow-[inset_0_1px_3px_rgba(0,0,0,0.28),0_1px_0_rgba(255,255,255,0.4)] placeholder:text-[#7a7a7a] outline-none focus:border-[#ffffff]"
          />
          <button
            type="submit"
            aria-label="Enter Workspace"
            title="Enter Workspace"
            className="w-[31px] h-[31px] rounded-full flex items-center justify-center text-white cursor-pointer transition-all hover:brightness-110 active:scale-95 shrink-0"
            style={{
              background:
                "linear-gradient(180deg, #9ad8ff 0%, #3ba2ef 46%, #1872c9 52%, #2993e6 100%)",
              border: "1.5px solid rgba(255,255,255,0.88)",
              boxShadow:
                "0 2px 6px rgba(0, 32, 74, 0.45), inset 0 1px 1px rgba(255,255,255,0.85)",
            }}
          >
            <ArrowRight className="w-4 h-4 stroke-[2.75]" />
          </button>
        </form>

        {/* Primary accessible CTA + remember skip */}
        <div className="mt-4 flex flex-col items-center gap-2.5">
          <button
            type="button"
            onClick={() => handleEnter()}
            className="px-5 py-1.5 rounded-[4px] text-xs font-semibold text-white cursor-pointer transition-all hover:brightness-110 active:scale-[0.98]"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.12) 50%, rgba(0,55,115,0.26) 52%, rgba(255,255,255,0.16) 100%)",
              border: "1px solid rgba(255,255,255,0.65)",
              boxShadow: "0 2px 8px rgba(0, 30, 75, 0.3)",
            }}
          >
            Enter Workspace
          </button>

          <label className="flex items-center gap-2 text-[11px] text-white/90 cursor-pointer select-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
            <input
              type="checkbox"
              checked={rememberSkip}
              onChange={(e) => setRememberSkip(e.target.checked)}
              className="accent-[#198bd9] w-3.5 h-3.5"
            />
            Skip intro on future visits
          </label>
        </div>
      </motion.div>

      {/* Bottom Windows 7 Aero Footer */}
      <div className="relative z-10 px-6 pb-5 flex items-end justify-between gap-4">
        <button
          type="button"
          onClick={onRecruiterMode}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[4px] bg-white/14 hover:bg-white/24 border border-white/45 text-xs font-medium text-white cursor-pointer shadow-sm transition-colors"
        >
          <Briefcase className="w-3.5 h-3.5" />
          Recruiter Mode
        </button>

        <div className="hidden sm:flex items-center gap-2 opacity-90">
          <Win7FlagSmall />
          <span
            className="font-display text-lg font-semibold tracking-tight text-white"
            style={{ textShadow: "0 1px 4px rgba(0, 25, 65, 0.6)" }}
          >
            SATYA.OS
          </span>
        </div>

        <button
          type="button"
          onClick={() => handleEnter(false)}
          title="Enter Desktop"
          aria-label="Enter Desktop"
          className="w-8 h-7 rounded-[4px] flex items-center justify-center text-white cursor-pointer hover:brightness-110"
          style={{
            background: "linear-gradient(180deg, #ee7c68 0%, #c83b24 52%, #a62714 100%)",
            border: "1px solid rgba(255,255,255,0.65)",
            boxShadow: "0 2px 6px rgba(0,0,0,0.35)",
          }}
        >
          <Power className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
