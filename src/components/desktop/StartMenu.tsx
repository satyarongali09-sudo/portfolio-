"use client";

import { motion, useReducedMotion } from "motion/react";
import { Briefcase, ExternalLink, Github, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { APP_REGISTRY, type AppId } from "./types";
import { useWindowManager } from "./WindowManagerContext";

const LEFT_APPS: AppId[] = [
  "welcome",
  "projects",
  "about",
  "skills",
  "experiments",
  "terminal",
];

const RIGHT_APPS: AppId[] = [
  "computer",
  "build-log",
  "resume",
  "contact",
  "recycle-bin",
];

export function StartMenu({ onClose }: { onClose: () => void }) {
  const { openApp, onEnterRecruiterMode } = useWindowManager();
  const prefersReduced = useReducedMotion();

  const launch = (appId: AppId) => {
    openApp(appId);
    onClose();
  };

  return (
    <motion.div
      role="menu"
      aria-label="SATYA.OS Start Menu"
      onClick={(e) => e.stopPropagation()}
      initial={prefersReduced ? false : { opacity: 0, y: 12, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={prefersReduced ? undefined : { opacity: 0, y: 8, scale: 0.96 }}
      transition={{ duration: 0.16, ease: "easeOut" }}
      style={{ transformOrigin: "bottom left" }}
      className="fixed bottom-[48px] left-1 z-[9500] w-[390px] max-w-[95vw] xp-window overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 xp-titlebar !rounded-t-[6px]">
        <div className="w-11 h-11 border-2 border-paper overflow-hidden bg-cream shrink-0">
          <img
            src={PROFILE.photos.mainPortrait}
            alt={PROFILE.photos.mainPortraitAlt}
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div className="min-w-0">
          <div className="font-display font-bold text-base leading-tight">
            {PROFILE.name} — SATYA.OS
          </div>
          <div className="font-mono text-[11px] text-cream/90 truncate">
            {PROFILE.positioning}
          </div>
        </div>
      </div>

      {/* Two columns */}
      <div className="grid grid-cols-2 border-t border-ink/20">
        {/* Left: Primary apps */}
        <div className="bg-paper p-2 flex flex-col gap-0.5 border-r border-ink/15">
          {LEFT_APPS.map((appId) => {
            const spec = APP_REGISTRY[appId];
            const Icon = spec.icon;
            return (
              <button
                key={appId}
                type="button"
                role="menuitem"
                onClick={() => launch(appId)}
                className="flex items-center gap-2.5 px-2.5 py-2 rounded-[4px] hover:bg-cobalt hover:text-paper text-left transition-colors cursor-pointer group"
              >
                <Icon className="w-4 h-4 shrink-0 text-cobalt group-hover:text-paper" />
                <div className="min-w-0">
                  <div className="font-display font-semibold text-xs leading-tight">
                    {spec.label}
                  </div>
                  <div className="text-[10px] text-muted group-hover:text-cream truncate">
                    {spec.description}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: System & external */}
        <div className="bg-cream p-2 flex flex-col gap-0.5">
          {RIGHT_APPS.map((appId) => {
            const spec = APP_REGISTRY[appId];
            const Icon = spec.icon;
            return (
              <button
                key={appId}
                type="button"
                role="menuitem"
                onClick={() => launch(appId)}
                className="flex items-center gap-2.5 px-2.5 py-2 rounded-[4px] hover:bg-botanical hover:text-paper text-left transition-colors cursor-pointer group"
              >
                <Icon className="w-4 h-4 shrink-0 text-botanical group-hover:text-paper" />
                <span className="font-display font-semibold text-xs">
                  {spec.label}
                </span>
              </button>
            );
          })}

          <div className="my-1.5 h-px bg-ink/15" />

          <a
            href={PROFILE.contact.githubPrimary}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-[4px] hover:bg-ink hover:text-paper text-xs font-mono transition-colors"
          >
            <span className="flex items-center gap-2">
              <Github className="w-3.5 h-3.5" /> GitHub
            </span>
            <ExternalLink className="w-3 h-3 opacity-60" />
          </a>
          <a
            href={`mailto:${PROFILE.contact.email}`}
            onClick={onClose}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-[4px] hover:bg-ink hover:text-paper text-xs font-mono transition-colors"
          >
            <Mail className="w-3.5 h-3.5" /> Email Satya
          </a>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-3 py-2 bg-cobalt-dark border-t-2 border-ink">
        <span className="font-mono text-[10px] text-cream/85">
          B.Tech CSE · {PROFILE.education.expectedGraduation}
        </span>
        <button
          type="button"
          onClick={() => {
            onClose();
            onEnterRecruiterMode();
          }}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-coral text-paper font-display font-bold text-[11px] border border-ink cursor-pointer tactile"
        >
          <Briefcase className="w-3 h-3" />
          Recruiter Mode
        </button>
      </div>
    </motion.div>
  );
}
