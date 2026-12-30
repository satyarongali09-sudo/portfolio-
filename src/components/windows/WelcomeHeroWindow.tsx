"use client";

import {
  FolderOpen,
  Github,
  Linkedin,
  Mail,
  Monitor,
  Terminal,
  User,
  Zap,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useWindowManager } from "../desktop/WindowManagerContext";

export function WelcomeHeroWindow() {
  const { openApp, onEnterRecruiterMode } = useWindowManager();

  const linkedinHref =
    PROFILE.contact.linkedinConfigured && PROFILE.contact.linkedinUrl
      ? PROFILE.contact.linkedinUrl
      : undefined;

  return (
    <div className="min-h-full bg-[#f5f3ea] text-[#171717] flex flex-col">
      {/* Top Stage: XP Sky + Philips 201B4 CRT Monitor + Yellow Sticky Note */}
      <div className="philips-sky-stage px-4 sm:px-6 pt-5 pb-4 border-b border-[#aca899] flex flex-col items-center">
        <div className="relative w-full max-w-[540px]">
          {/* Beige Philips 201B4 CRT Monitor */}
          <div className="philips-bezel p-3.5 sm:p-4 relative">
            {/* Top Bezel Label */}
            <div className="flex items-center justify-between px-1 pb-2 text-[10px] font-mono text-[#5f5b4e]">
              <span className="font-bold tracking-wider">
                201 <span className="border border-[#7f7a6a] px-1 py-0.2 bg-[#ece8da]">B4</span>
              </span>
              <span className="uppercase tracking-[0.16em] text-[9px] opacity-80">
                SATYA.OS · WELCOME
              </span>
            </div>

            {/* Tilted Yellow Sticky Note on top-right bezel */}
            <div
              className="philips-sticky-note absolute -top-2 right-4 sm:right-6 z-20 rotate-[3.5deg] px-3 py-2 w-[132px] sm:w-[148px] rounded-[2px]"
              aria-label="Sticky note: Hello, I'm Satya"
            >
              <p className="font-hand text-[19px] sm:text-[21px] font-bold leading-none text-[#1f2937]">
                Hello, I&apos;m Satya
              </p>
              <p className="font-hand text-[13px] leading-tight text-[#4b5563] mt-0.5">
                version 2026
              </p>
            </div>

            {/* Inner Curved Blue CRT Screen */}
            <div className="philips-inner-screen px-4 sm:px-6 py-5 sm:py-6 text-white relative overflow-hidden">
              <div className="relative z-10 max-w-[410px]">
                <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#d6ecff] font-semibold">
                  SATYA.OS // PERSONAL WORKSPACE
                </p>
                <h1 className="mt-1.5 font-display text-2xl sm:text-[32px] font-bold tracking-[-0.03em] leading-[1.06] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
                  Hey there! I&apos;m Satya.
                </h1>
                <p className="mt-1.5 text-xs sm:text-sm text-[#e8f4ff] font-medium">
                  Welcome to my little corner of the digital world.
                </p>

                {/* Classic XP Dialog Box inside Monitor Screen */}
                <div className="mt-4 xp-window bg-[#ece9d8] text-[#171717] overflow-hidden shadow-lg">
                  <div className="xp-titlebar flex items-center justify-between px-2.5 py-1 text-[11px] font-bold">
                    <span>welcome.exe</span>
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center justify-center w-4 h-4 rounded-[2px] bg-[#d64830] border border-white/60 text-[10px] leading-none"
                    >
                      ×
                    </span>
                  </div>
                  <div className="p-3 space-y-2.5">
                    <p className="font-sans text-[11.5px] sm:text-xs text-[#222] leading-snug">
                      Ready to explore? Open My Computer or launch the Terminal.
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openApp("computer")}
                        className="xp-btn-primary inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] font-bold cursor-pointer"
                      >
                        <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>[ OPEN MY COMPUTER ]</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => openApp("terminal")}
                        className="xp-btn inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] font-bold cursor-pointer"
                      >
                        <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>[ OPEN TERMINAL ]</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Philips Bezel Controls */}
            <div className="flex items-center justify-between px-2 pt-2.5 text-[10px] text-[#5f5b4e]">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#38c152] border border-[#247a34] shadow-[0_0_6px_rgba(56,193,82,0.75)]" />
                <span className="font-mono text-[9px] uppercase tracking-wider">ON</span>
              </div>
              <span className="font-display font-bold tracking-[0.22em] text-[10px] text-[#575245]">
                PHILIPS
              </span>
              <div className="flex items-center gap-1" aria-hidden="true">
                <span className="w-3 h-1.5 rounded-full bg-[#c9c3b2] border border-[#96907e]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#c9c3b2] border border-[#96907e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#dcd7c7] border border-[#96907e]" />
              </div>
            </div>
          </div>

          {/* Monitor Stand Base */}
          <div className="mx-auto w-36 sm:w-44 h-4 philips-stand" aria-hidden="true" />
        </div>
      </div>

      {/* Main Welcome Note Content */}
      <div className="p-5 sm:p-6 space-y-5 flex-1">
        {/* Intro Story */}
        <section className="xp-welcome-inset p-4 sm:p-5 space-y-2.5 text-[13px] sm:text-sm leading-relaxed text-[#242320]">
          <p>
            I&apos;m a Computer Science student, developer, and curious mind who loves
            exploring technology, experimenting with ideas, and building things that
            make a difference.
          </p>
          <p>
            Over time, I&apos;ve built{" "}
            <strong className="font-semibold text-[#171717]">
              11 projects, including 4 major projects
            </strong>
            . Each one represents an idea, a challenge, and something new I&apos;ve
            learned along the way.
          </p>
          <p className="font-medium text-[#193d94]">
            Curious to see what I&apos;ve been working on? You&apos;re just a few
            clicks away.
          </p>
        </section>

        {/* Two-Column Guide: Exploration + In a Hurry */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Your Computer, Your Exploration */}
          <section className="xp-welcome-dialog-box p-4 space-y-3">
            <div className="flex items-center gap-2 border-b border-[#d5d0be] pb-2">
              <Monitor className="w-4 h-4 text-[#0054e3] shrink-0" aria-hidden="true" />
              <h2 className="font-mono text-xs font-bold tracking-wider uppercase text-[#0a246a]">
                YOUR COMPUTER, YOUR EXPLORATION
              </h2>
            </div>
            <p className="text-xs text-[#4a473d] leading-relaxed">
              This isn&apos;t your usual portfolio. Think of it as my personal Windows
              XP-inspired computer.
            </p>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => openApp("computer")}
                  className="w-full text-left px-2 py-1.5 rounded-[3px] hover:bg-[#316ac5] hover:text-white transition-colors duration-100 cursor-pointer flex items-start gap-2"
                >
                  <Monitor className="w-3.5 h-3.5 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    <strong>This PC</strong> — Explore my digital workspace.
                  </span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openApp("about")}
                  className="w-full text-left px-2 py-1.5 rounded-[3px] hover:bg-[#316ac5] hover:text-white transition-colors duration-100 cursor-pointer flex items-start gap-2"
                >
                  <User className="w-3.5 h-3.5 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    <strong>About Me</strong> — Get to know the person behind the screen.
                  </span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openApp("projects")}
                  className="w-full text-left px-2 py-1.5 rounded-[3px] hover:bg-[#316ac5] hover:text-white transition-colors duration-100 cursor-pointer flex items-start gap-2"
                >
                  <FolderOpen className="w-3.5 h-3.5 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    <strong>Projects &amp; Files</strong> — Discover my experiments,
                    creations, and work.
                  </span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openApp("contact")}
                  className="w-full text-left px-2 py-1.5 rounded-[3px] hover:bg-[#316ac5] hover:text-white transition-colors duration-100 cursor-pointer flex items-start gap-2"
                >
                  <Mail className="w-3.5 h-3.5 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    <strong>Connect</strong> — Find me across GitHub, LinkedIn, and email.
                  </span>
                </button>
              </li>
            </ul>
          </section>

          {/* In a Hurry? */}
          <section className="xp-welcome-dialog-box p-4 flex flex-col justify-between gap-3">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 border-b border-[#d5d0be] pb-2">
                <Zap className="w-4 h-4 text-[#e85b50] shrink-0" aria-hidden="true" />
                <h2 className="font-mono text-xs font-bold tracking-wider uppercase text-[#0a246a]">
                  IN A HURRY?
                </h2>
              </div>
              <p className="text-xs font-semibold text-[#171717]">
                Press{" "}
                <kbd className="px-1.5 py-0.5 bg-white border border-[#aca899] rounded-[3px] font-mono text-[11px] shadow-xs">
                  Ctrl + K
                </kbd>{" "}
                to open Recruiter Mode.
              </p>
              <p className="text-xs text-[#4a473d] leading-relaxed">
                A quick, organized overview of who I am, what I do, my strongest
                projects, technical skills, and contact information — everything you
                need without exploring the entire system.
              </p>
            </div>

            <button
              type="button"
              onClick={onEnterRecruiterMode}
              className="xp-btn inline-flex items-center justify-center gap-1.5 px-3 py-2 font-mono text-xs font-bold cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5 text-[#e85b50]" aria-hidden="true" />
              <span>Open Recruiter Mode</span>
            </button>
          </section>
        </div>

        {/* A Little Note Before You Explore */}
        <section className="xp-welcome-inset p-4 sm:p-5 space-y-2 text-xs sm:text-[13px] leading-relaxed text-[#2b2a27]">
          <h2 className="font-mono text-xs font-bold tracking-wider uppercase text-[#193d94]">
            A LITTLE NOTE BEFORE YOU EXPLORE
          </h2>
          <p>
            I built this space to be more than a collection of links and projects.
            It&apos;s a reflection of my curiosity, learning, experiments, and journey
            as a developer.
          </p>
          <p>
            So, take your time. Open a folder, explore something, and don&apos;t
            hesitate to look around.
          </p>
          <p className="pt-1 font-semibold text-[#171717]">
            I&apos;m glad you made it here. Welcome aboard!{" "}
            <span className="font-serif italic font-normal text-[#193d94]">— Satya</span>
          </p>
        </section>

        {/* Bottom Actions & Direct Links */}
        <footer className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2 border-t border-[#d5d0be]">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => openApp("computer")}
              className="xp-btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 font-mono text-xs font-bold cursor-pointer"
            >
              <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
              <span>[ OPEN MY COMPUTER ]</span>
            </button>
            <button
              type="button"
              onClick={() => openApp("terminal")}
              className="xp-btn inline-flex items-center gap-1.5 px-3.5 py-2 font-mono text-xs font-bold cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>[ OPEN TERMINAL ]</span>
            </button>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs text-[#4a473d]">
            <a
              href={PROFILE.contact.githubPrimary}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#0054e3] hover:underline"
            >
              <Github className="w-3.5 h-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <span aria-hidden="true">·</span>
            {linkedinHref ? (
              <a
                href={linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#0054e3] hover:underline"
              >
                <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => openApp("contact")}
                className="inline-flex items-center gap-1 hover:text-[#0054e3] hover:underline cursor-pointer"
              >
                <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </button>
            )}
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${PROFILE.contact.email}`}
              className="inline-flex items-center gap-1 hover:text-[#0054e3] hover:underline"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
