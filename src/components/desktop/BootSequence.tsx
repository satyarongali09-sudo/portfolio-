"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Briefcase, SkipForward } from "lucide-react";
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

export function BootSequence({
  onEnterWorkspace,
  onRecruiterMode,
}: {
  onEnterWorkspace: () => void;
  onRecruiterMode: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const [stage, setStage] = useState<"boot" | "login">(prefersReduced ? "login" : "boot");
  const [progress, setProgress] = useState(prefersReduced ? 100 : 12);
  const [rememberSkip, setRememberSkip] = useState(false);

  useEffect(() => {
    if (stage !== "boot") return;
    const t1 = window.setTimeout(() => setProgress(48), 260);
    const t2 = window.setTimeout(() => setProgress(84), 680);
    const t3 = window.setTimeout(() => {
      setProgress(100);
      setStage("login");
    }, 1150);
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

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col justify-between bg-ink text-paper overflow-hidden"
      role="dialog"
      aria-label="SATYA.OS startup screen"
    >
      {/* Top strip */}
      <div className="flex items-center justify-between px-6 py-4 bg-cobalt-dark border-b-2 border-paper/15">
        <div className="flex items-center gap-2.5">
          <span className="inline-block w-3 h-3 bg-coral border border-ink" />
          <span className="font-mono text-xs tracking-[0.2em] font-semibold uppercase">
            SATYA.OS // Personal Workspace
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onRecruiterMode}
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-cream hover:text-paper underline underline-offset-4 cursor-pointer"
          >
            <Briefcase className="w-3.5 h-3.5" />
            Recruiter Mode
          </button>
          <button
            type="button"
            onClick={() => handleEnter(false)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-semibold bg-paper text-ink border border-ink hover:bg-cream transition-colors cursor-pointer tactile"
          >
            <SkipForward className="w-3.5 h-3.5" />
            Skip Intro
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center px-6 py-8 bg-gradient-to-b from-cobalt to-cobalt-dark relative">
        <div className="absolute inset-0 paper-grain opacity-30 pointer-events-none" />

        {stage === "boot" ? (
          <motion.div
            key="boot"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative z-10 w-full max-w-md text-center"
          >
            <div className="inline-flex items-center gap-2 mb-5 px-3 py-1 bg-botanical border border-ink text-xs font-mono tracking-wider uppercase">
              Booting Desktop Environment
            </div>
            <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-[-0.04em] text-paper">
              SATYA<span className="text-coral">.</span>OS
            </h1>
            <p className="mt-2 font-serif italic text-xl text-cream">
              &ldquo;{PROFILE.tagline}&rdquo;
            </p>

            {/* Retro segmented XP loading bar */}
            <div className="mt-8 mx-auto w-72 h-5 bg-ink border-2 border-paper/80 p-0.5 shadow-[3px_3px_0_#171717]">
              <div
                className="h-full bg-coral transition-all duration-300 ease-out flex gap-1 overflow-hidden"
                style={{ width: `${progress}%` }}
              >
                <span className="flex-1 bg-coral" />
                <span className="w-2 bg-paper/40" />
                <span className="flex-1 bg-coral" />
              </div>
            </div>
            <p className="mt-3 font-mono text-[11px] text-cream/85 tracking-wider">
              Loading desktop, case studies &amp; scrapbook archive... {progress}%
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="login"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.26, ease: "easeOut" }}
            className="relative z-10 w-full max-w-2xl grid grid-cols-1 md:grid-cols-[1fr_auto_1.15fr] items-center gap-6 md:gap-8 bg-paper text-ink p-7 sm:p-9 border-2 border-ink shadow-[10px_10px_0_rgba(23,23,23,0.4)]"
          >
            {/* Left identity column */}
            <div>
              <span className="inline-block px-2.5 py-0.5 bg-botanical text-paper font-mono text-[11px] tracking-widest uppercase">
                User Profile
              </span>
              <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.04em] leading-none">
                SATYA<span className="text-coral">.</span>OS
              </h1>
              <p className="mt-2 font-serif italic text-xl text-cobalt">
                Welcome to my workspace.
              </p>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                {PROFILE.education.degree} · Class of {PROFILE.education.expectedGraduation}.
                Open the desktop for windows &amp; scrapbook, or jump straight to Recruiter Mode.
              </p>
            </div>

            <div className="hidden md:block w-px self-stretch bg-ink/20" />

            {/* Right user card */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4 p-3 bg-cream border-2 border-ink">
                <div className="w-16 h-16 shrink-0 border-2 border-ink overflow-hidden bg-paper">
                  <img
                    src={PROFILE.photos.mainPortrait}
                    alt={PROFILE.photos.mainPortraitAlt}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <div className="font-display font-bold text-lg leading-tight">
                    {PROFILE.name}
                  </div>
                  <div className="font-mono text-[11px] text-cobalt font-semibold truncate">
                    AI / Product Engineer
                  </div>
                  <div className="mt-1 inline-flex items-center gap-1.5 text-[11px] text-botanical font-medium">
                    <span className="w-2 h-2 rounded-full bg-botanical" />
                    {PROFILE.availability.status}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleEnter()}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-cobalt text-paper font-display font-bold text-sm border-2 border-ink shadow-[3px_3px_0_#171717] hover:bg-cobalt-dark transition-colors cursor-pointer tactile"
              >
                Enter Workspace
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onRecruiterMode}
                className="w-full inline-flex items-center justify-center gap-2 py-2 px-4 bg-paper text-ink font-mono text-xs font-semibold border-1.5 border-ink hover:bg-cream transition-colors cursor-pointer tactile"
              >
                <Briefcase className="w-3.5 h-3.5" />
                Open Recruiter Mode (Fast View)
              </button>

              <label className="flex items-center gap-2 text-xs text-muted cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberSkip}
                  onChange={(e) => setRememberSkip(e.target.checked)}
                  className="accent-cobalt w-3.5 h-3.5"
                />
                Skip intro on future visits (saved locally)
              </label>
            </div>
          </motion.div>
        )}
      </div>

      {/* Bottom strip */}
      <div className="flex items-center justify-between px-6 py-3 bg-cobalt-dark border-t-2 border-paper/15 font-mono text-[11px] text-cream/85">
        <span>Press Enter Workspace to launch desktop</span>
        <span>Built with Next.js 16 · React 19 · Tailwind CSS</span>
      </div>
    </div>
  );
}
