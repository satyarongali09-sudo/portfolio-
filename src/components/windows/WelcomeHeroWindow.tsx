"use client";

import { ArrowRight, FileText, FolderOpen, Github, User } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useWindowManager } from "../desktop/WindowManagerContext";

export function WelcomeHeroWindow() {
  const { openApp } = useWindowManager();

  return (
    <div className="relative min-h-full bg-white overflow-hidden p-6 sm:p-8 flex flex-col justify-between gap-6">
      {/* Subtle XP sky header wash + editorial brush marks behind text */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-20 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(82,163,247,0.14) 0%, rgba(255,255,255,0) 100%)",
        }}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 600 400"
        className="absolute -right-8 -bottom-10 w-72 h-56 pointer-events-none opacity-20"
      >
        <path
          d="M20 380 C160 220, 320 300, 560 80"
          stroke="#0054E3"
          strokeWidth="36"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M410 180 C380 120, 405 70, 445 85 C445 125, 430 160, 410 180 Z" fill="#E85B50" />
        <path d="M445 190 C495 150, 540 160, 535 205 C495 210, 465 202, 445 190 Z" fill="#E85B50" />
      </svg>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-[1.25fr_0.9fr] gap-7 items-center my-auto">
        {/* Left: Crisp Developer Positioning */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[3px] bg-[#3c8c3c] text-white font-mono text-[11px] font-semibold tracking-wider uppercase border border-[#245924] shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#ffd24d]" />
            {PROFILE.availability.status}
          </div>

          <h1 className="mt-4 font-display text-4xl sm:text-5xl font-bold tracking-[-0.04em] leading-[1.02] text-ink">
            {PROFILE.headline}
          </h1>
          <p className="mt-1.5 font-serif italic text-3xl sm:text-[34px] leading-tight text-cobalt">
            {PROFILE.subheading}
          </p>
          <p className="mt-4 text-sm sm:text-base text-ink/85 leading-relaxed max-w-md">
            {PROFILE.supportingText}
          </p>
          <p className="mt-2 font-mono text-xs text-muted">
            {PROFILE.education.degree} · Class of {PROFILE.education.expectedGraduation}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => openApp("projects")}
              className="xp-btn-primary inline-flex items-center gap-2 px-4 py-2.5 font-display font-bold text-sm cursor-pointer"
            >
              <FolderOpen className="w-4 h-4" />
              Explore Projects
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={PROFILE.contact.githubPrimary}
              target="_blank"
              rel="noopener noreferrer"
              className="xp-btn inline-flex items-center gap-1.5 px-3.5 py-2.5 font-display font-semibold text-xs"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
            </a>
            <button
              type="button"
              onClick={() => openApp("resume")}
              className="xp-btn inline-flex items-center gap-1.5 px-3.5 py-2.5 font-display font-semibold text-xs cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              Resume
            </button>
            <button
              type="button"
              onClick={() => openApp("about")}
              className="xp-btn inline-flex items-center gap-1.5 px-3.5 py-2.5 font-display font-semibold text-xs cursor-pointer"
            >
              <User className="w-3.5 h-3.5" />
              About Me
            </button>
          </div>
        </div>

        {/* Right: Torn-paper Editorial Cutout Portrait */}
        <div className="relative flex justify-center">
          <div className="relative w-full max-w-[260px]">
            {/* Backing coral tape card */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-cobalt translate-x-2.5 translate-y-2.5 rotate-2 border-2 border-ink"
            />
            <div className="relative bg-cream p-2.5 border-2 border-ink torn-paper">
              <img
                src={PROFILE.photos.mainPortrait}
                alt={PROFILE.photos.mainPortraitAlt}
                className="w-full aspect-[3/4] object-cover object-top"
              />
            </div>
            {/* Handwritten annotation */}
            <span className="font-hand text-xl font-bold text-coral -rotate-6 absolute -top-4 -left-4 bg-paper px-2 py-0.5 border border-ink shadow-[2px_2px_0_#171717]">
              Satya · 2029
            </span>
          </div>
        </div>
      </div>

      {/* Bottom quick hints strip */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-ink/20 font-mono text-[11px] text-muted">
        <span>Double-click desktop icons · Press Ctrl+K for command palette</span>
        <span className="text-ink font-semibold">4 Flagship · 11 Total Projects</span>
      </div>
    </div>
  );
}
