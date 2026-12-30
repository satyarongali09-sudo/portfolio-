"use client";

import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  FolderOpen,
  Home,
  Info,
  Monitor,
  RefreshCw,
  Search,
  Terminal,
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
    <div className="min-h-full bg-[#ffffff] text-[#171717] font-mono flex flex-col">
      {/* Classic Retro Browser Chrome (inspired by Mozilla Firefox / Windows XP) */}
      <div className="bg-[#ece9d8] border-b border-[#aca899] select-none">
        {/* Menu Strip */}
        <div className="flex items-center gap-3.5 px-3 py-1.5 text-[12px] font-sans text-[#171717] border-b border-[#d4d0c8]">
          <span>File</span>
          <span>Edit</span>
          <span>View</span>
          <span>Go</span>
          <span>Bookmarks</span>
          <span>Tools</span>
          <span>Help</span>
        </div>

        {/* Navigation & Address Bar */}
        <div className="flex flex-wrap items-center gap-2 px-2.5 py-1.5 border-b border-[#d4d0c8]">
          <div className="flex items-center gap-1">
            <span
              aria-hidden="true"
              className="w-6 h-6 rounded-full bg-[#68b868] border border-[#3c7a3c] text-white flex items-center justify-center shadow-xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </span>
            <span
              aria-hidden="true"
              className="w-6 h-6 rounded-full bg-[#d4d0c8] border border-[#aca899] text-[#7a7870] flex items-center justify-center"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
            <button
              type="button"
              onClick={() => openApp("welcome")}
              title="Refresh Welcome"
              aria-label="Refresh Welcome"
              className="w-6 h-6 rounded-[3px] hover:bg-white/70 border border-transparent hover:border-[#aca899] text-[#3563a8] flex items-center justify-center cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => openApp("computer")}
              title="Open My Computer"
              aria-label="Open My Computer"
              className="w-6 h-6 rounded-[3px] hover:bg-white/70 border border-transparent hover:border-[#aca899] text-[#3563a8] flex items-center justify-center cursor-pointer"
            >
              <Home className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Address Box */}
          <div className="flex-1 min-w-[180px] flex items-center gap-1.5 bg-white border border-[#7f9db9] px-2.5 py-1 text-[12.5px] font-sans text-[#171717] shadow-[inset_1px_1px_2px_rgba(0,0,0,0.08)]">
            <Monitor className="w-3.5 h-3.5 text-[#2455c5] shrink-0" aria-hidden="true" />
            <span className="truncate">satya.os/welcome</span>
          </div>

          <button
            type="button"
            onClick={() => openApp("projects")}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[3px] bg-[#e3e0d1] hover:bg-[#d8d4c3] border border-[#aca899] text-[12px] font-sans text-[#171717] cursor-pointer"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#4ea84e] inline-block" aria-hidden="true" />
            <span>Go</span>
          </button>

          <div className="hidden sm:flex items-center gap-1 bg-white border border-[#7f9db9] px-2.5 py-1 text-[12px] font-sans text-[#6e6c67] w-32">
            <Search className="w-3.5 h-3.5 text-[#2455c5] shrink-0" aria-hidden="true" />
            <span className="truncate">SATYA.OS</span>
          </div>
        </div>

        {/* Bookmarks Bar */}
        <div className="flex items-center gap-4 px-3 py-1.5 text-[12px] font-sans text-[#2b2a27]">
          <button
            type="button"
            onClick={() => openApp("about")}
            className="inline-flex items-center gap-1 hover:text-[#2455c5] hover:underline cursor-pointer"
          >
            <Bookmark className="w-3 h-3 text-[#c74137]" aria-hidden="true" />
            <span>Getting Started</span>
          </button>
          <button
            type="button"
            onClick={() => openApp("projects")}
            className="inline-flex items-center gap-1 hover:text-[#2455c5] hover:underline cursor-pointer"
          >
            <FolderOpen className="w-3 h-3 text-[#e09f24]" aria-hidden="true" />
            <span>Latest Projects</span>
          </button>
          <button
            type="button"
            onClick={() => openApp("terminal")}
            className="inline-flex items-center gap-1 hover:text-[#2455c5] hover:underline cursor-pointer"
          >
            <Terminal className="w-3 h-3 text-[#174d3c]" aria-hidden="true" />
            <span>Open Terminal</span>
          </button>
        </div>
      </div>

      {/* Top Split Hero Band (Retro Gray Frame + Minion Welcome Banner) */}
      <div className="bg-[#f2f0e8] border-b border-[#aca899] p-4 sm:p-5">
        <div className="grid grid-cols-1 sm:grid-cols-[185px_1fr] gap-4 sm:gap-5 items-center">
          {/* Left: Waving Minion Welcome Banner */}
          <div className="mx-auto sm:mx-0 w-[165px] sm:w-[185px] bg-white border border-[#8e8b7e] p-1.5 shadow-[2px_2px_0_#d0ccc0]">
            <img
              src="/images/retro/minion-wave.jpg"
              alt="Cheerful waving Minion welcoming visitors to Satya's portfolio"
              className="w-full aspect-square object-contain bg-white"
            />
          </div>

          {/* Right: Identity, Heartwarming Intro & Find Me Links */}
          <div className="space-y-3">
            <h1 className="font-display text-2xl sm:text-[30px] font-bold tracking-[-0.02em] text-[#111111] leading-tight">
              HEY THERE! I&apos;M{" "}
              <span className="text-[#1b45a8]">SATYA</span>.
            </h1>

            <p className="text-[13.5px] sm:text-[14px] leading-relaxed text-[#222222]">
              <span className="text-[#1b45a8] font-semibold">
                Welcome to my little corner of the digital world.
              </span>{" "}
              I&apos;m a Computer Science student, developer &amp; curious mind who
              loves building things that make a difference.
            </p>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12.5px] font-bold tracking-wide text-[#171717]">
              <span>FIND ME HERE:</span>
              <a
                href={PROFILE.contact.githubPrimary}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1b45a8] underline underline-offset-2 hover:text-[#e85b50]"
              >
                GITHUB
              </a>
              <span aria-hidden="true">·</span>
              {linkedinHref ? (
                <a
                  href={linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1b45a8] underline underline-offset-2 hover:text-[#e85b50]"
                >
                  LINKEDIN
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => openApp("contact")}
                  className="text-[#1b45a8] underline underline-offset-2 hover:text-[#e85b50] cursor-pointer"
                >
                  LINKEDIN
                </button>
              )}
              <span aria-hidden="true">·</span>
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="text-[#1b45a8] underline underline-offset-2 hover:text-[#e85b50]"
              >
                EMAIL
              </a>
            </div>

            {/* Thin Retro Vibe / Status Strip */}
            <div className="bg-white border border-[#222222] px-3 py-2 text-[12.5px] text-[#222222]">
              ^_^ curious by nature · builder by habit ·{" "}
              <span className="text-[#1b45a8] font-semibold">
                11 projects (4 major builds)
              </span>
            </div>

            {/* Subtle Quick-Jump Row */}
            <div className="flex flex-wrap items-center justify-end gap-2.5 text-[12px] font-semibold text-[#1b45a8]">
              <button
                type="button"
                onClick={() => openApp("computer")}
                className="underline underline-offset-2 hover:text-[#e85b50] cursor-pointer"
              >
                THIS PC
              </button>
              <span className="text-[#6e6c67]" aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => openApp("about")}
                className="underline underline-offset-2 hover:text-[#e85b50] cursor-pointer"
              >
                ABOUT ME
              </button>
              <span className="text-[#6e6c67]" aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => openApp("projects")}
                className="underline underline-offset-2 hover:text-[#e85b50] cursor-pointer"
              >
                PROJECTS
              </button>
              <span className="text-[#6e6c67]" aria-hidden="true">|</span>
              <button
                type="button"
                onClick={onEnterRecruiterMode}
                className="underline underline-offset-2 hover:text-[#e85b50] cursor-pointer"
              >
                RECRUITER MODE
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Two-Column Retro Content Grid (matching reference layout) */}
      <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 flex-1 bg-white">
        {/* Left Column */}
        <div className="space-y-4">
          <section className="space-y-2">
            <h2 className="text-[18px] font-bold text-[#1b45a8] tracking-tight">
              welcome aboard !
            </h2>
            <p className="text-[13.5px] leading-[1.65] text-[#222222]">
              I&apos;m a Computer Science student, developer, and curious mind who
              loves exploring technology, experimenting with ideas, and building
              things that make a difference. Over time, I&apos;ve built{" "}
              <span className="text-[#1b45a8] font-semibold">
                11 projects, including 4 major projects
              </span>
              . Each one represents an idea, a challenge, and something new I&apos;ve
              learned along the way.
            </p>
          </section>

          {/* Classic Windows Dialog Box (matching reference Exit Windows dialog) */}
          <section className="border-2 border-[#0a246a] bg-[#ece9d8] shadow-[3px_3px_0_rgba(0,0,0,0.18)]">
            <div className="xp-titlebar flex items-center justify-between px-2.5 py-1.5 text-[12px] font-sans font-bold">
              <span>SATYA.OS — Quick Launch</span>
              <span
                aria-hidden="true"
                className="w-4 h-4 bg-[#ece9d8] text-[#171717] border border-[#7f7b6e] flex items-center justify-center text-[11px] leading-none"
              >
                ×
              </span>
            </div>
            <div className="p-3.5 space-y-3">
              <div className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="w-6 h-6 rounded-full bg-[#1b45a8] text-white flex items-center justify-center shrink-0 mt-0.5"
                >
                  <Info className="w-3.5 h-3.5" />
                </span>
                <p className="font-sans text-[13px] leading-snug text-[#171717]">
                  Curious to see what I&apos;ve been working on? You&apos;re just a
                  few clicks away.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => openApp("computer")}
                  className="xp-btn-primary px-3 py-1.5 text-[12px] font-bold cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>[ OPEN MY COMPUTER ]</span>
                </button>
                <button
                  type="button"
                  onClick={() => openApp("terminal")}
                  className="xp-btn px-3 py-1.5 text-[12px] font-bold cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>[ OPEN TERMINAL ]</span>
                </button>
              </div>
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="text-[18px] font-bold text-[#1b45a8] tracking-tight">
              a little note !
            </h2>
            <p className="text-[13.5px] leading-[1.65] text-[#222222]">
              I built this space to be more than a collection of links and projects.
              It&apos;s a reflection of my curiosity, learning, experiments, and
              journey as a developer. So, take your time. Open a folder, explore
              something, and don&apos;t hesitate to look around.
            </p>
            <p className="text-[13.5px] font-bold text-[#1b45a8]">
              I&apos;m glad you made it here. Welcome aboard! — Satya
            </p>
          </section>
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          {/* Bordered Exploration Box (matching reference INTERESTS !! box) */}
          <section className="border border-[#171717] bg-white">
            <div className="bg-[#d6d6d6] border-b border-[#171717] px-3 py-1.5 text-[12.5px] font-bold tracking-wide text-[#171717]">
              YOUR COMPUTER, YOUR EXPLORATION !!
            </div>
            <div className="p-3.5 space-y-2.5 text-[13px] leading-relaxed text-[#222222]">
              <p className="text-[#4a473d]">
                This isn&apos;t your usual portfolio. Think of it as my personal
                Windows XP-inspired computer:
              </p>
              <ul className="space-y-1.5">
                <li>
                  <button
                    type="button"
                    onClick={() => openApp("computer")}
                    className="text-left hover:text-[#1b45a8] hover:underline cursor-pointer"
                  >
                    <strong className="text-[#1b45a8]">This PC</strong> — Explore my
                    digital workspace.
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openApp("about")}
                    className="text-left hover:text-[#1b45a8] hover:underline cursor-pointer"
                  >
                    <strong className="text-[#1b45a8]">About Me</strong> — Get to know
                    the person behind the screen.
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openApp("projects")}
                    className="text-left hover:text-[#1b45a8] hover:underline cursor-pointer"
                  >
                    <strong className="text-[#1b45a8]">Projects &amp; Files</strong> —
                    Discover my experiments, creations, and work.
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openApp("contact")}
                    className="text-left hover:text-[#1b45a8] hover:underline cursor-pointer"
                  >
                    <strong className="text-[#1b45a8]">Connect</strong> — Find me
                    across GitHub, LinkedIn, and email.
                  </button>
                </li>
              </ul>
            </div>
          </section>

          {/* In a Hurry? (matching reference comforts . . .) */}
          <section className="space-y-2.5">
            <h2 className="text-[18px] font-bold text-[#1b45a8] tracking-tight">
              in a hurry . . .
            </h2>
            <p className="text-[13.5px] leading-[1.65] text-[#222222]">
              Press{" "}
              <kbd className="px-1.5 py-0.5 bg-[#ece9d8] border border-[#7f7b6e] text-[12px] font-bold">
                Ctrl + K
              </kbd>{" "}
              to open{" "}
              <button
                type="button"
                onClick={onEnterRecruiterMode}
                className="text-[#1b45a8] font-semibold underline underline-offset-2 hover:text-[#e85b50] cursor-pointer"
              >
                Recruiter Mode
              </button>
              . A quick, organized overview of who I am, what I do, my strongest
              projects, technical skills, and contact information — everything you
              need without exploring the entire system.
            </p>
            <button
              type="button"
              onClick={onEnterRecruiterMode}
              className="xp-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-bold cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5 text-[#e85b50]" aria-hidden="true" />
              <span>Open Recruiter Mode</span>
            </button>
          </section>

          {/* Right-aligned Footer Signature (matching reference kin list . . .) */}
          <section className="pt-2 border-t border-[#e0ddd2] text-right space-y-1">
            <h2 className="text-[17px] font-bold text-[#1b45a8] tracking-tight">
              satya.os . . .
            </h2>
            <p className="text-[12.5px] text-[#4a473d]">
              4 Major Projects · 11 Total Builds · B.Tech CSE &apos;29
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
