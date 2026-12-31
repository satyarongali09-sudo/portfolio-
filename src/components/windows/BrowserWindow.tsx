"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  ExternalLink,
  Home,
  Lock,
  RefreshCw,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useWindowManager } from "../desktop/WindowManagerContext";

type BrowserTab = "google" | "about" | "projects" | "ai" | "contact";

const FEATURED_RESULTS = [
  {
    slug: "tapmenu",
    title: "TapMenu 2.0 — Smart QR Dining & POS",
    url: "https://tapmenu-sage.vercel.app",
    description:
      "QR-based dining menu, table ordering, kitchen display, and companion point-of-sale workflow.",
    tech: "Next.js, TypeScript, Tailwind CSS, PostgreSQL, Supabase, Electron, Kotlin, Jetpack Compose",
    liveUrl: "https://tapmenu-sage.vercel.app",
    repoUrl: undefined,
    repoNote: "Private Repository",
  },
  {
    slug: "schoolride",
    title: "SchoolRide — Real-Time School Transit",
    url: "https://github.com/satyarongali09-sudo/schoolRide",
    description:
      "Real-time school transportation platform with live GPS tracking, trip management, and role-based dashboards.",
    tech: "TypeScript, React Native, Expo, Supabase, SQLite",
    liveUrl: "https://school-ride-ten.vercel.app",
    repoUrl: "https://github.com/satyarongali09-sudo/schoolRide",
  },
  {
    slug: "truelabel",
    title: "TrueLabel — Food Label Scanner",
    url: "https://github.com/satyarongali07/truelable",
    description:
      "Packaged food ingredient scanner and nutrition comparison web application.",
    tech: "Next.js, TypeScript, Tailwind CSS, HTML",
    liveUrl: "https://truelable.vercel.app",
    repoUrl: "https://github.com/satyarongali07/truelable",
  },
  {
    slug: "dayslip",
    title: "DaySlip — Habit Grids & Print Receipts",
    url: "https://github.com/satyarongali07/dayslips",
    description:
      "Your year in squares. Your progress in print — habit grids, daily journaling, receipt archives, and desktop companion.",
    tech: "Next.js, React, TypeScript, Tailwind CSS, Node.js, CockroachDB, SQLite, Electron",
    liveUrl: "https://dayslips.vercel.app",
    repoUrl: "https://github.com/satyarongali07/dayslips",
  },
  {
    slug: "moviegoblin",
    title: "MovieGoblin — Daily Movie-Guessing Game",
    url: "https://github.com/satyarongali09-sudo/MovieGoblin",
    description:
      "A daily semantic movie-guessing game built with TypeScript and Supabase.",
    tech: "TypeScript, Next.js, Supabase",
    liveUrl: "https://movie-goblin.vercel.app",
    repoUrl: "https://github.com/satyarongali09-sudo/MovieGoblin",
  },
  {
    slug: "hand-cricket",
    title: "Hand Cricket — Webcam Gesture Gameplay",
    url: "https://github.com/satyarongali09-sudo/handcricket",
    description:
      "Browser-based Hand Cricket powered by real-time webcam hand-landmark detection.",
    tech: "HTML, React, MediaPipe",
    liveUrl: "https://handcricket-omega.vercel.app",
    repoUrl: "https://github.com/satyarongali09-sudo/handcricket",
  },
];

const CURIOUS_FACTS = [
  "Satya has built 11 documented projects, including 4 major product-focused builds.",
  "Hand Cricket uses real-time MediaPipe 3D hand-landmark detection directly in the browser.",
  "DaySlip pairs a web habit grid with a native Windows desktop receipt companion.",
  "SATYA.OS includes a working Windows XP Recycle Bin, Terminal, and Device Manager Skills Explorer.",
];

export function BrowserWindow() {
  const { openApp, openProjectCaseStudy } = useWindowManager();
  const [activeTab, setActiveTab] = useState<BrowserTab>("google");
  const [query, setQuery] = useState("Who is Satya Rongali?");
  const [submittedQuery, setSubmittedQuery] = useState("Who is Satya Rongali?");
  const [curiousIndex, setCuriousIndex] = useState<number | null>(null);

  const addressByTab: Record<BrowserTab, string> = {
    google: "https://portfolio-7fi8.vercel.app/",
    about: "https://portfolio-7fi8.vercel.app/about",
    projects: "https://portfolio-7fi8.vercel.app/projects",
    ai: "https://portfolio-7fi8.vercel.app/ai-lab",
    contact: "https://portfolio-7fi8.vercel.app/contact",
  };

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    setSubmittedQuery(query.trim() || "Who is Satya Rongali?");
    setCuriousIndex(null);
    setActiveTab("google");
  };

  const handleFeelingCurious = () => {
    setCuriousIndex((prev) =>
      prev === null ? 0 : (prev + 1) % CURIOUS_FACTS.length
    );
  };

  const linkedinHref =
    PROFILE.contact.linkedinConfigured && PROFILE.contact.linkedinUrl
      ? PROFILE.contact.linkedinUrl
      : "https://www.linkedin.com/in/sai-satya-teja-rongali-03448238b";

  return (
    <div className="min-h-full bg-[#ffffff] text-[#171717] flex flex-col font-sans">
      {/* Vintage Satya Chrome Browser Chrome */}
      <div className="bg-[#cfd6e2] border-b border-[#8a96a8] select-none">
        {/* Classic Rounded Browser Tabs */}
        <div className="flex items-end gap-1 px-3 pt-2 overflow-x-auto">
          {(
            [
              { id: "google", label: "Google" },
              { id: "about", label: "About Satya" },
              { id: "projects", label: "Projects" },
              { id: "ai", label: "AI Lab" },
              { id: "contact", label: "Contact" },
            ] as { id: BrowserTab; label: string }[]
          ).map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-1.5 rounded-t-[7px] text-[12.5px] font-semibold border border-b-0 transition-colors cursor-pointer shrink-0 ${
                  isActive
                    ? "bg-[#fbfaf6] text-[#171717] border-[#8a96a8] shadow-[0_-1px_2px_rgba(0,0,0,0.06)]"
                    : "bg-[#dce2ec] text-[#2c3747] border-[#9aa6b8] hover:bg-[#e7ecf3]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Navigation & Address Bar */}
        <div className="bg-[#fbfaf6] border-t border-[#8a96a8] border-b border-[#c2bdb0] px-3 py-2 flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setActiveTab("google")}
              title="Back to Google Search"
              aria-label="Back to Google Search"
              className="xp-btn w-7 h-7 flex items-center justify-center cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#1e40af]" aria-hidden="true" />
            </button>
            <button
              type="button"
              disabled
              aria-label="Forward"
              className="xp-btn w-7 h-7 flex items-center justify-center opacity-45 cursor-not-allowed"
            >
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                setSubmittedQuery("Who is Satya Rongali?");
                setQuery("Who is Satya Rongali?");
                setCuriousIndex(null);
              }}
              title="Refresh"
              aria-label="Refresh"
              className="xp-btn w-7 h-7 flex items-center justify-center cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 text-[#15803d]" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("google")}
              title="Home"
              aria-label="Home"
              className="xp-btn w-7 h-7 flex items-center justify-center cursor-pointer"
            >
              <Home className="w-3.5 h-3.5 text-[#b45309]" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 min-w-[200px] flex items-center gap-2 bg-white border border-[#7f9db9] rounded-[3px] px-2.5 py-1 text-[13px] font-mono">
            <Lock className="w-3.5 h-3.5 text-[#15803d] shrink-0" aria-hidden="true" />
            <span className="truncate text-[#171717]">
              {addressByTab[activeTab]}
            </span>
          </div>
        </div>

        {/* Bookmarks Bar */}
        <div className="bg-[#f3f1ea] px-3.5 py-1.5 flex flex-wrap items-center gap-3 text-[12.5px] font-semibold text-[#1d4ed8]">
          <span className="inline-flex items-center gap-1 text-[#4a473d]">
            <Bookmark className="w-3.5 h-3.5 text-[#d97706]" aria-hidden="true" />
            Bookmarks:
          </span>
          <button
            type="button"
            onClick={() => openApp("welcome")}
            className="hover:underline cursor-pointer"
          >
            My Portfolio
          </button>
          <span className="text-[#9ca3af]">|</span>
          <a
            href={PROFILE.contact.githubPrimary}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            GitHub
          </a>
          <span className="text-[#9ca3af]">|</span>
          <a
            href={linkedinHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            LinkedIn
          </a>
          <span className="text-[#9ca3af]">|</span>
          <button
            type="button"
            onClick={() => openApp("projects")}
            className="hover:underline cursor-pointer"
          >
            Projects
          </button>
          <span className="text-[#9ca3af]">|</span>
          <button
            type="button"
            onClick={() => openApp("contact")}
            className="hover:underline cursor-pointer"
          >
            Contact
          </button>
        </div>
      </div>

      {/* Main Browser Viewport */}
      <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-7 bg-white">
        {/* Vintage Search Homepage Composition */}
        <section className="max-w-2xl mx-auto text-center space-y-4 pb-6 border-b border-[#e5e2d8]">
          <div>
            <div className="font-serif text-4xl sm:text-5xl font-bold tracking-tight select-none">
              <span className="text-[#1d4ed8]">S</span>
              <span className="text-[#dc2626]">a</span>
              <span className="text-[#d97706]">t</span>
              <span className="text-[#1d4ed8]">y</span>
              <span className="text-[#15803d]">a</span>
              <span className="text-[#dc2626]">S</span>
              <span className="text-[#1d4ed8]">e</span>
              <span className="text-[#d97706]">a</span>
              <span className="text-[#15803d]">r</span>
              <span className="text-[#dc2626]">c</span>
              <span className="text-[#1d4ed8]">h</span>
            </div>
            <p className="mt-1 font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-[#5c594e]">
              Satya Chrome · Personal Internet Edition
            </p>
          </div>

          <form onSubmit={handleSearch} className="space-y-3">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search query"
              className="w-full max-w-xl mx-auto block bg-white border-2 border-[#7f9db9] px-3.5 py-2 text-[15px] text-[#171717] shadow-[inset_1px_1px_2px_rgba(0,0,0,0.08)] focus:outline-none focus:border-[#1d4ed8]"
            />
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="submit"
                className="xp-btn px-4 py-1.5 text-[13px] font-bold cursor-pointer"
              >
                Google Search
              </button>
              <button
                type="button"
                onClick={handleFeelingCurious}
                className="xp-btn px-4 py-1.5 text-[13px] font-bold cursor-pointer"
              >
                I&apos;m Feeling Curious
              </button>
            </div>
          </form>

          {curiousIndex !== null && (
            <div className="max-w-lg mx-auto p-3 bg-[#ffffe1] border border-[#aca899] text-[13px] text-[#171717]">
              <strong>Did you know?</strong> {CURIOUS_FACTS[curiousIndex]}
            </div>
          )}

          <p className="text-[12.5px] text-[#5c594e]">
            Built with curiosity. · Powered by ideas. · Designed by Satya.
          </p>
        </section>

        {/* Search Results Section */}
        <section className="max-w-3xl mx-auto space-y-6">
          <div className="text-[12.5px] text-[#5c594e] border-b border-[#e5e2d8] pb-2">
            Search results for <strong className="text-[#171717]">{submittedQuery}</strong> ·
            Visakhapatnam, India
          </div>

          {/* RESULT 01 — ABOUT SATYA */}
          {(activeTab === "google" || activeTab === "about") && (
            <article className="space-y-1">
              <div className="font-mono text-[11px] font-bold text-[#5c594e]">
                RESULT 01 — ABOUT SATYA
              </div>
              <button
                type="button"
                onClick={() => openApp("about")}
                className="text-left text-[19px] font-semibold text-[#1a0dab] hover:underline cursor-pointer"
              >
                Satya Rongali — Independent Product Builder
              </button>
              <div className="font-mono text-[12.5px] text-[#006621]">
                https://portfolio-7fi8.vercel.app/about · GITAM · Computer Science &amp; Engineering
              </div>
              <p className="text-[14px] leading-relaxed text-[#222222]">
                Computer Science student at GITAM exploring AI, software engineering, and
                building real-world products. Built 11 projects, including 4 major
                product-focused projects.
              </p>
            </article>
          )}

          {/* RESULT 02 — FEATURED PROJECTS */}
          {(activeTab === "google" || activeTab === "projects") && (
            <article className="space-y-3 pt-2 border-t border-[#f0ede4]">
              <div className="font-mono text-[11px] font-bold text-[#5c594e]">
                RESULT 02 — FEATURED PROJECTS
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {FEATURED_RESULTS.map((proj) => (
                  <div
                    key={proj.slug}
                    className="p-3.5 bg-[#fbfaf6] border border-[#d5d0be] rounded-[4px] space-y-1.5"
                  >
                    <button
                      type="button"
                      onClick={() => openProjectCaseStudy(proj.slug)}
                      className="text-left text-[16px] font-semibold text-[#1a0dab] hover:underline cursor-pointer"
                    >
                      {proj.title}
                    </button>
                    <div className="font-mono text-[11.5px] text-[#006621] truncate">
                      {proj.url}
                    </div>
                    <p className="text-[13.5px] text-[#222222] leading-snug">
                      {proj.description}
                    </p>
                    <p className="text-[12px] text-[#5c594e]">
                      <strong>Tech:</strong> {proj.tech}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-1 text-[12.5px] font-semibold">
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#1d4ed8] hover:underline"
                      >
                        Live Demo <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                      {proj.repoUrl ? (
                        <a
                          href={proj.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#1d4ed8] hover:underline"
                        >
                          GitHub <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="text-[#5c594e] font-normal italic">
                          {proj.repoNote}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          )}

          {/* RESULT 03 — AGENTIC AI & ENGINEERING */}
          {(activeTab === "google" || activeTab === "ai") && (
            <article className="space-y-1.5 pt-2 border-t border-[#f0ede4]">
              <div className="font-mono text-[11px] font-bold text-[#5c594e]">
                RESULT 03 — AGENTIC AI &amp; ENGINEERING
              </div>
              <button
                type="button"
                onClick={() => openApp("skills")}
                className="text-left text-[19px] font-semibold text-[#1a0dab] hover:underline cursor-pointer"
              >
                AI-Assisted Development &amp; Agentic Workflows — Satya Chrome AI Lab
              </button>
              <div className="font-mono text-[12.5px] text-[#006621]">
                https://portfolio-7fi8.vercel.app/ai-lab
              </div>
              <p className="text-[14px] leading-relaxed text-[#222222]">
                Exploring agentic coding workflows, AI-assisted implementation, debugging
                and code understanding, rapid product prototyping, architecture &amp;
                integration, and iterative testing.
              </p>
            </article>
          )}

          {/* RESULT 04 & 05 — WORKSPACE & CONTACT */}
          {(activeTab === "google" || activeTab === "contact") && (
            <article className="space-y-2 pt-2 border-t border-[#f0ede4]">
              <div className="font-mono text-[11px] font-bold text-[#5c594e]">
                RESULT 04 &amp; 05 — DIGITAL WORKSPACE &amp; CONTACT SATYA
              </div>
              <button
                type="button"
                onClick={() => openApp("contact")}
                className="text-left text-[19px] font-semibold text-[#1a0dab] hover:underline cursor-pointer"
              >
                Connect with Satya Rongali — Email, LinkedIn, GitHub &amp; WhatsApp
              </button>
              <div className="font-mono text-[12.5px] text-[#006621]">
                satyarongali09@gmail.com · Visakhapatnam, India
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1 text-[13.5px] font-semibold text-[#1d4ed8]">
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="hover:underline"
                >
                  Email
                </a>
                <span className="text-[#9ca3af]">·</span>
                <a
                  href={linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  LinkedIn
                </a>
                <span className="text-[#9ca3af]">·</span>
                <a
                  href={PROFILE.contact.githubPrimary}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  GitHub
                </a>
                <span className="text-[#9ca3af]">·</span>
                <a
                  href="https://wa.me/917093915878"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  WhatsApp
                </a>
              </div>
            </article>
          )}
        </section>

        {/* Nostalgic Browser Footer */}
        <footer className="max-w-3xl mx-auto pt-5 border-t border-[#e5e2d8] text-center space-y-1.5 text-[12.5px] text-[#5c594e]">
          <p className="italic">
            &ldquo;You&apos;ve reached the end of the internet. Or perhaps just the
            beginning.&rdquo;
          </p>
          <p>
            Made with curiosity by <strong>Satya Rongali</strong>.
          </p>
        </footer>
      </div>
    </div>
  );
}
