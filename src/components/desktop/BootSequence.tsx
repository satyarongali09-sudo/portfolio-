"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Briefcase, SkipForward } from "lucide-react";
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

function XpFlagLogo({ size = 86 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.85} viewBox="0 0 200 170" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="xpBootRed" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ff4e00" />
          <stop offset="100%" stopColor="#ff8c00" />
        </linearGradient>
        <linearGradient id="xpBootGreen" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7fba00" />
          <stop offset="100%" stopColor="#a3d532" />
        </linearGradient>
        <linearGradient id="xpBootBlue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00a4ef" />
          <stop offset="100%" stopColor="#32bcf8" />
        </linearGradient>
        <linearGradient id="xpBootYellow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffb900" />
          <stop offset="100%" stopColor="#ffd132" />
        </linearGradient>
      </defs>
      <path d="M 30 22 Q 40 16, 56 15 Q 80 12, 102 18 L 102 82 Q 80 76, 56 80 Q 40 82, 30 88 Z" fill="url(#xpBootRed)" />
      <path d="M 114 20 Q 126 14, 142 12 Q 165 10, 188 16 L 188 80 Q 165 86, 142 82 Q 126 80, 114 76 Z" fill="url(#xpBootGreen)" />
      <path d="M 30 98 Q 40 92, 56 90 Q 80 86, 102 92 L 102 156 Q 80 150, 56 154 Q 40 156, 30 162 Z" fill="url(#xpBootBlue)" />
      <path d="M 114 94 Q 126 88, 142 86 Q 165 84, 188 90 L 188 154 Q 165 160, 142 156 Q 126 154, 114 148 Z" fill="url(#xpBootYellow)" />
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
  const [progress, setProgress] = useState(prefersReduced ? 100 : 18);
  const [rememberSkip, setRememberSkip] = useState(false);

  useEffect(() => {
    if (stage !== "boot") return;
    const t1 = window.setTimeout(() => setProgress(52), 260);
    const t2 = window.setTimeout(() => setProgress(86), 720);
    const t3 = window.setTimeout(() => {
      setProgress(100);
      setStage("login");
    }, 1250);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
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
        className="fixed inset-0 z-[9999] bg-black text-white flex flex-col items-center justify-center select-none"
        role="dialog"
        aria-label="SATYA.OS Boot Screen"
      >
        <div className="fixed top-5 right-6 flex items-center gap-3">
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

        <div className="flex flex-col items-center mb-12">
          <XpFlagLogo size={96} />
          <div className="mt-4 text-sm text-[#a6a6a6] tracking-wide">
            Satya<sup className="text-[9px] ml-0.5">®</sup>
          </div>
          <div className="flex items-baseline leading-none mt-1">
            <span className="font-display text-6xl font-bold italic tracking-[-0.04em] text-white">
              SATYA
            </span>
            <span className="font-display text-4xl font-bold italic text-[#ff6600] ml-1.5 -translate-y-3">
              os
            </span>
          </div>
          <p className="mt-2 text-xs text-white/60 tracking-wide">
            {PROFILE.tagline}
          </p>
        </div>

        <div className="w-[210px] h-[22px] border border-[#5a5a5a] rounded-[3px] p-[3px] bg-black overflow-hidden relative shadow-[inset_0_1px_3px_rgba(255,255,255,0.12)]">
          <div
            className="flex gap-[3px] h-full transition-all duration-300"
            style={{ width: `${progress}%`, overflow: "hidden" }}
          >
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
              <div
                key={i}
                className="w-[12px] h-full shrink-0 rounded-[1px]"
                style={{
                  background: "linear-gradient(180deg, #6cb4ff 0%, #2b7de9 42%, #134eaa 100%)",
                }}
              />
            ))}
          </div>
        </div>

        <div className="fixed bottom-6 left-7 text-[11px] text-[#888]">
          SATYA.OS — Personal Developer Workspace
        </div>
        <div className="fixed bottom-6 right-7 text-[13px] text-[#888] font-bold italic">
          Portfolio<sup className="text-[8px]">®</sup>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col select-none text-white overflow-hidden"
      role="dialog"
      aria-label="SATYA.OS Welcome Login Screen"
    >
      <div className="h-[74px] shrink-0 bg-[#00309c] border-b-[3px] border-[#e8a135] px-6 flex items-center justify-between">
        <span className="font-mono text-xs text-white/80 tracking-wider">
          SATYA.OS // Personal Workspace
        </span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onRecruiterMode}
            className="inline-flex items-center gap-1.5 text-xs text-white/90 hover:text-white underline underline-offset-4 cursor-pointer"
          >
            <Briefcase className="w-3.5 h-3.5" /> Recruiter Mode
          </button>
          <button
            type="button"
            onClick={() => handleEnter(false)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs bg-white/15 hover:bg-white/25 border border-white/40 rounded-[3px] cursor-pointer"
          >
            <SkipForward className="w-3.5 h-3.5" /> Skip Intro
          </button>
        </div>
      </div>

      <div
        className="flex-1 flex items-center justify-center px-6 py-8 relative"
        style={{
          background:
            "radial-gradient(circle at 22% 28%, #85a4f5 0%, #5a7edc 38%, #3c5dc4 100%)",
        }}
      >
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-[1fr_1px_1.15fr] items-center gap-8 md:gap-10"
        >
          <div className="md:text-right flex flex-col md:items-end">
            <XpFlagLogo size={74} />
            <div className="flex items-baseline leading-none mt-3">
              <span className="font-display text-5xl sm:text-6xl font-bold italic tracking-[-0.04em] text-white drop-shadow-[2px_2px_4px_rgba(0,0,0,0.3)]">
                SATYA
              </span>
              <span className="font-display text-3xl font-bold italic text-[#ff8833] ml-1.5 -translate-y-2">
                os
              </span>
            </div>
            <p className="mt-3 text-base text-white/95 font-medium">
              To begin, click your user profile
            </p>
            <p className="mt-1 text-xs text-white/75 max-w-xs">
              {PROFILE.education.degree} · Class of {PROFILE.education.expectedGraduation}
            </p>
          </div>

          <div
            className="hidden md:block w-px h-64"
            style={{
              background:
                "linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.65) 50%, transparent 100%)",
            }}
          />

          <div className="flex flex-col gap-4 max-w-sm">
            <button
              type="button"
              onClick={() => handleEnter()}
              className="group w-full flex items-center gap-4 p-3 rounded-lg bg-[#0d3b9e]/55 hover:bg-[#0d3b9e]/90 border-2 border-white/60 hover:border-[#ffd27d] transition-all text-left cursor-pointer shadow-[0_6px_20px_rgba(0,0,0,0.22)]"
            >
              <div className="w-[72px] h-[72px] shrink-0 rounded-[5px] border-2 border-white shadow-md overflow-hidden bg-[#ece9d8]">
                <img
                  src={PROFILE.photos.mainPortrait}
                  alt={PROFILE.photos.mainPortraitAlt}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-display font-bold text-2xl leading-tight text-white">
                  {PROFILE.name}
                </div>
                <div className="text-xs text-[#ffe3a3] font-medium mt-0.5">
                  AI Engineer / Product Engineer
                </div>
                <div className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] text-white/90">
                  <span className="w-2 h-2 rounded-full bg-[#7fba00]" />
                  {PROFILE.availability.status}
                </div>
              </div>
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleEnter()}
                className="flex-1 py-2.5 px-4 bg-[#3c8c3c] hover:bg-[#49a349] text-white font-display font-bold text-sm rounded-[4px] border border-white/65 shadow-[0_2px_6px_rgba(0,0,0,0.25)] cursor-pointer tactile"
              >
                Enter Workspace
              </button>
              <button
                type="button"
                onClick={onRecruiterMode}
                className="py-2.5 px-3.5 bg-white/15 hover:bg-white/25 text-white font-display font-semibold text-xs rounded-[4px] border border-white/45 cursor-pointer tactile"
              >
                Recruiter Mode
              </button>
            </div>

            <label className="flex items-center gap-2 text-xs text-white/90 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberSkip}
                onChange={(e) => setRememberSkip(e.target.checked)}
                className="accent-[#ff8833] w-3.5 h-3.5"
              />
              Skip intro on future visits (saved locally)
            </label>
          </div>
        </motion.div>
      </div>

      <div className="h-[64px] shrink-0 bg-[#00309c] border-t-[2px] border-[#527be0] px-6 flex items-center justify-between text-xs text-white/85">
        <button
          type="button"
          onClick={onRecruiterMode}
          className="inline-flex items-center gap-2 hover:text-white cursor-pointer"
        >
          <span className="w-6 h-6 rounded-[3px] bg-[#e05b32] border border-white/60 inline-flex items-center justify-center">
            <Briefcase className="w-3.5 h-3.5 text-white" />
          </span>
          <span>Open fast-scanning Recruiter Mode</span>
        </button>
        <span className="hidden sm:inline text-white/70">
          Built with Next.js 16 · React 19 · SATYA.OS
        </span>
      </div>
    </div>
  );
}
