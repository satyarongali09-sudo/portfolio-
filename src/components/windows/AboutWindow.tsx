"use client";

import { useState } from "react";
import {
  ArrowRight,
  Compass,
  Folder,
  FolderOpen,
  Github,
  GraduationCap,
  Hammer,
  Linkedin,
  Mail,
  Sparkles,
  User,
} from "lucide-react";
import { ABOUT_CONTENT } from "@/data/about";
import { PROFILE } from "@/data/profile";
import { useWindowManager } from "../desktop/WindowManagerContext";

type AboutFolderId =
  | "overview"
  | "story"
  | "how-i-build"
  | "interests"
  | "direction";

const FOLDERS: {
  id: AboutFolderId;
  label: string;
  folderName: string;
  icon: typeof User;
}[] = [
  { id: "overview", label: "About Me", folderName: "Overview", icon: User },
  { id: "story", label: "My Story", folderName: "My Story", icon: Folder },
  { id: "how-i-build", label: "How I Build", folderName: "How I Build", icon: Hammer },
  { id: "interests", label: "Interests", folderName: "Interests", icon: Sparkles },
  { id: "direction", label: "Where I'm Heading", folderName: "Future Direction", icon: Compass },
];

export function AboutWindow() {
  const { openApp } = useWindowManager();
  const [activeFolder, setActiveFolder] = useState<AboutFolderId>("overview");

  const currentIndex = FOLDERS.findIndex((f) => f.id === activeFolder);
  const nextFolder = FOLDERS[(currentIndex + 1) % FOLDERS.length];
  const activeMeta = FOLDERS[currentIndex];

  const linkedinHref =
    PROFILE.contact.linkedinConfigured && PROFILE.contact.linkedinUrl
      ? PROFILE.contact.linkedinUrl
      : undefined;

  return (
    <div className="min-h-full bg-[#f5f3ea] text-[#171717] flex flex-col">
      {/* XP Folder Address Bar */}
      <div className="bg-[#ece9d8] border-b border-[#aca899] px-3.5 py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[13px] font-sans">
          <FolderOpen className="w-4 h-4 text-[#d19a22] shrink-0" aria-hidden="true" />
          <span className="text-[#5c594e]">Address:</span>
          <span className="bg-white border border-[#7f9db9] px-2.5 py-0.5 font-mono text-[12px] text-[#171717]">
            C:\Users\Satya\About Me\{activeMeta.folderName}
          </span>
        </div>
        <span className="font-mono text-[12px] text-[#5c594e]">
          {ABOUT_CONTENT.identity.university}
        </span>
      </div>

      {/* Main Explorer Split: Left Folder Tree + Right Content Pane */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-[215px_1fr] min-h-0">
        {/* Left XP Folder Sidebar */}
        <aside
          aria-label="About Me folders"
          className="bg-[#eae6d7] border-b md:border-b-0 md:border-r border-[#aca899] p-3 flex md:flex-col gap-1.5 overflow-x-auto"
        >
          <div className="hidden md:block px-2 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-[#5c594e]">
            Personal Folders
          </div>
          {FOLDERS.map((folder) => {
            const Icon = folder.id === activeFolder ? FolderOpen : folder.icon;
            const isActive = folder.id === activeFolder;
            return (
              <button
                key={folder.id}
                type="button"
                onClick={() => setActiveFolder(folder.id)}
                className={`shrink-0 md:w-full flex items-center gap-2 px-2.5 py-2 rounded-[4px] text-left text-[13px] font-sans font-semibold transition-colors duration-100 cursor-pointer ${
                  isActive
                    ? "bg-[#316ac5] text-white shadow-xs"
                    : "text-[#171717] hover:bg-white/75"
                }`}
              >
                <Icon
                  className={`w-3.5 h-3.5 shrink-0 ${
                    isActive ? "text-[#ffd479]" : "text-[#0054e3]"
                  }`}
                  aria-hidden="true"
                />
                <span className="truncate">{folder.label}</span>
              </button>
            );
          })}

          {/* Contact Shortcuts in Sidebar */}
          <div className="hidden md:block mt-auto pt-4 border-t border-[#ccc7b5] space-y-1.5">
            <div className="px-2 text-[10px] font-mono font-bold uppercase tracking-wider text-[#5c594e]">
              Connect With Me
            </div>
            <a
              href={PROFILE.contact.githubPrimary}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-2 py-1.5 rounded-[3px] text-xs font-sans text-[#171717] hover:bg-white/80 hover:text-[#0054e3]"
            >
              <Github className="w-3.5 h-3.5 text-[#0054e3]" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            {linkedinHref ? (
              <a
                href={linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-2 py-1.5 rounded-[3px] text-xs font-sans text-[#171717] hover:bg-white/80 hover:text-[#0054e3]"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#0054e3]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => openApp("contact")}
                className="w-full text-left flex items-center gap-2 px-2 py-1.5 rounded-[3px] text-xs font-sans text-[#171717] hover:bg-white/80 hover:text-[#0054e3] cursor-pointer"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#0054e3]" aria-hidden="true" />
                <span>LinkedIn</span>
              </button>
            )}
            <a
              href={`mailto:${PROFILE.contact.email}`}
              className="flex items-center gap-2 px-2 py-1.5 rounded-[3px] text-xs font-sans text-[#171717] hover:bg-white/80 hover:text-[#0054e3]"
            >
              <Mail className="w-3.5 h-3.5 text-[#0054e3]" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </aside>

        {/* Right Folder Content Area */}
        <div className="bg-white p-5 sm:p-7 flex flex-col justify-between gap-6">
          {activeFolder === "overview" && (
            <div className="space-y-6">
              {/* Identity + Single Main Photograph */}
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_200px] gap-6 items-start">
                <div className="space-y-3.5">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-[3px] bg-[#eef4ff] border border-[#b7ccf5] font-mono text-[11px] font-semibold text-[#193d94]">
                    <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>GITAM · Computer Science</span>
                  </div>

                  <div>
                    <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#171717]">
                      {ABOUT_CONTENT.identity.name}
                    </h2>
                    <p className="mt-1 font-mono text-xs sm:text-[12.5px] font-semibold text-[#0054e3]">
                      {ABOUT_CONTENT.identity.roleLine}
                    </p>
                  </div>

                  <div className="space-y-2.5 text-[14.5px] leading-[1.65] text-[#2b2a27]">
                    {ABOUT_CONTENT.identity.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>

                {/* Single Existing Main Profile Photograph */}
                <div className="mx-auto lg:mx-0 w-[180px] sm:w-[200px] shrink-0">
                  <div className="p-1.5 bg-[#f5f3ea] border border-[#aca899] rounded-[6px] shadow-sm">
                    <img
                      src={PROFILE.photos.mainPortrait}
                      alt={PROFILE.photos.mainPortraitAlt}
                      className="w-full aspect-[3/4] object-cover object-top rounded-[3px]"
                    />
                    <div className="pt-1.5 px-1 flex items-center justify-between font-mono text-[10px] text-[#5c594e]">
                      <span>Satya</span>
                      <span>CSE &apos;29</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Personality Card */}
              <section className="p-4 sm:p-5 bg-[#f8f6ef] border border-[#d5d0be] rounded-[6px] space-y-2.5">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#193d94]">
                  A Little About My Personality
                </h3>
                <p className="font-display text-base font-bold text-[#171717]">
                  {ABOUT_CONTENT.personality.tagline}
                </p>
                <div className="space-y-2 text-sm leading-[1.65] text-[#2b2a27]">
                  {ABOUT_CONTENT.personality.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>

              {/* Connect With Me */}
              <section className="space-y-2.5">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#5c594e]">
                  Connect With Me
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <a
                    href={PROFILE.contact.githubPrimary}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-[#f8f6ef] hover:bg-[#eef4ff] border border-[#ccc7b5] hover:border-[#0054e3] rounded-[5px] transition-colors duration-150 space-y-1"
                  >
                    <div className="flex items-center gap-1.5 font-display font-bold text-xs text-[#171717]">
                      <Github className="w-3.5 h-3.5 text-[#0054e3]" aria-hidden="true" />
                      <span>GitHub</span>
                    </div>
                    <p className="text-[11px] text-[#5c594e]">
                      Explore my code and development work.
                    </p>
                  </a>

                  {linkedinHref ? (
                    <a
                      href={linkedinHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-[#f8f6ef] hover:bg-[#eef4ff] border border-[#ccc7b5] hover:border-[#0054e3] rounded-[5px] transition-colors duration-150 space-y-1"
                    >
                      <div className="flex items-center gap-1.5 font-display font-bold text-xs text-[#171717]">
                        <Linkedin className="w-3.5 h-3.5 text-[#0054e3]" aria-hidden="true" />
                        <span>LinkedIn</span>
                      </div>
                      <p className="text-[11px] text-[#5c594e]">
                        Connect professionally.
                      </p>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openApp("contact")}
                      className="text-left p-3 bg-[#f8f6ef] hover:bg-[#eef4ff] border border-[#ccc7b5] hover:border-[#0054e3] rounded-[5px] transition-colors duration-150 space-y-1 cursor-pointer"
                    >
                      <div className="flex items-center gap-1.5 font-display font-bold text-xs text-[#171717]">
                        <Linkedin className="w-3.5 h-3.5 text-[#0054e3]" aria-hidden="true" />
                        <span>LinkedIn</span>
                      </div>
                      <p className="text-[11px] text-[#5c594e]">
                        Connect professionally.
                      </p>
                    </button>
                  )}

                  <a
                    href={`mailto:${PROFILE.contact.email}`}
                    className="p-3 bg-[#f8f6ef] hover:bg-[#eef4ff] border border-[#ccc7b5] hover:border-[#0054e3] rounded-[5px] transition-colors duration-150 space-y-1"
                  >
                    <div className="flex items-center gap-1.5 font-display font-bold text-xs text-[#171717]">
                      <Mail className="w-3.5 h-3.5 text-[#0054e3]" aria-hidden="true" />
                      <span>Email</span>
                    </div>
                    <p className="text-[11px] text-[#5c594e]">
                      Reach out for opportunities and collaboration.
                    </p>
                  </a>
                </div>
              </section>
            </div>
          )}

          {activeFolder === "story" && (
            <div className="space-y-4">
              <div className="border-b border-[#e2dfd2] pb-3">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0054e3]">
                  My Story
                </p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em]">
                  {ABOUT_CONTENT.story.heading}
                </h2>
              </div>

              <div className="space-y-3.5 text-[14.5px] leading-[1.7] text-[#2b2a27] max-w-[62ch]">
                {ABOUT_CONTENT.story.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          )}

          {activeFolder === "how-i-build" && (
            <div className="space-y-5">
              <div className="border-b border-[#e2dfd2] pb-3">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0054e3]">
                  How I Build
                </p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em]">
                  {ABOUT_CONTENT.howIBuild.heading}
                </h2>
                <p className="mt-1.5 text-sm text-[#4a473d]">
                  {ABOUT_CONTENT.howIBuild.intro}
                </p>
              </div>

              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ABOUT_CONTENT.howIBuild.steps.map((step, index) => (
                  <li
                    key={step}
                    className="p-3 bg-[#f8f6ef] border border-[#d5d0be] rounded-[5px] flex items-start gap-2.5 text-xs sm:text-[13px] leading-snug text-[#171717]"
                  >
                    <span className="font-mono text-[11px] font-bold text-[#0054e3] bg-[#eef4ff] border border-[#b7ccf5] px-1.5 py-0.5 rounded-[3px] shrink-0">
                      0{index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <div className="p-4 bg-[#eef4ff] border border-[#b7ccf5] rounded-[6px] space-y-1.5 text-xs sm:text-[13px] leading-relaxed text-[#193d94]">
                {ABOUT_CONTENT.howIBuild.closing.map((line) => (
                  <p key={line} className="font-medium">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          )}

          {activeFolder === "interests" && (
            <div className="space-y-4">
              <div className="border-b border-[#e2dfd2] pb-3">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0054e3]">
                  What Interests Me
                </p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em]">
                  Beyond Programming Alone
                </h2>
                <p className="mt-1.5 text-sm text-[#4a473d]">
                  {ABOUT_CONTENT.interests.intro}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ABOUT_CONTENT.interests.items.map((item) => (
                  <article
                    key={item.id}
                    className="p-4 bg-[#f8f6ef] border border-[#d5d0be] rounded-[6px] space-y-1.5"
                  >
                    <h3 className="font-display font-bold text-sm text-[#171717]">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#4a473d]">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          )}

          {activeFolder === "direction" && (
            <div className="space-y-4">
              <div className="border-b border-[#e2dfd2] pb-3">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0054e3]">
                  Where I&apos;m Heading
                </p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em]">
                  {ABOUT_CONTENT.direction.heading}
                </h2>
              </div>

              <div className="space-y-3.5 text-[14.5px] leading-[1.7] text-[#2b2a27] max-w-[62ch]">
                {ABOUT_CONTENT.direction.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          )}

          {/* Folder Footer Navigation */}
          <div className="pt-4 border-t border-[#e2dfd2] flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => openApp("projects")}
              className="xp-btn px-3 py-1.5 font-mono text-xs font-semibold cursor-pointer"
            >
              Browse 11 Projects
            </button>

            <button
              type="button"
              onClick={() => setActiveFolder(nextFolder.id)}
              className="xp-btn-primary inline-flex items-center gap-1.5 px-3.5 py-1.5 font-mono text-xs font-bold cursor-pointer"
            >
              <span>Next: {nextFolder.label}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
