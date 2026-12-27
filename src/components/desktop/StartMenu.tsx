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

const ICON_COLOR: Record<string, string> = {
  cobalt: "text-[#1463c6]",
  coral: "text-[#d4462c]",
  botanical: "text-[#2d882e]",
  ink: "text-[#333333]",
};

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
      initial={prefersReduced ? false : { opacity: 0, y: 10, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={prefersReduced ? undefined : { opacity: 0, y: 8, scale: 0.97 }}
      transition={{ duration: 0.14, ease: "easeOut" }}
      style={{ transformOrigin: "bottom left" }}
      className="fixed bottom-[36px] left-0 z-[9500] w-[390px] max-w-[95vw] rounded-t-[8px] overflow-hidden shadow-[3px_0_16px_rgba(0,0,0,0.48),0_0_0_1px_#0054e3]"
    >
      <div
        className="flex items-center gap-3 px-3 py-2.5 border-t border-[#5eb4ff]"
        style={{
          background:
            "linear-gradient(180deg, #1a6dd1 0%, #1463c6 35%, #0f56b3 72%, #0a4a9e 100%)",
        }}
      >
        <div className="w-[46px] h-[46px] rounded-[5px] border-2 border-white/85 overflow-hidden bg-[#ece9d8] shadow-[1px_1px_4px_rgba(0,0,0,0.35)] shrink-0">
          <img
            src={PROFILE.photos.mainPortrait}
            alt={PROFILE.photos.mainPortraitAlt}
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div className="min-w-0 text-white">
          <div className="font-sans font-bold text-[15px] leading-tight drop-shadow-[1px_1px_2px_rgba(0,0,0,0.45)]">
            {PROFILE.name}
          </div>
          <div className="text-[11px] text-white/85 truncate">
            {PROFILE.positioning}
          </div>
        </div>
      </div>

      <div className="h-[2px] bg-gradient-to-r from-[#ff9933] via-[#ffbd69] to-[#1a6dd1]" />

      <div className="grid grid-cols-[1.15fr_0.95fr] bg-white">
        <div className="bg-white p-1.5 flex flex-col gap-0.5 border-r border-[#95bdee]">
          {LEFT_APPS.map((appId) => {
            const spec = APP_REGISTRY[appId];
            const Icon = spec.icon;
            return (
              <button
                key={appId}
                type="button"
                role="menuitem"
                onClick={() => launch(appId)}
                className="flex items-center gap-2.5 px-2.5 py-2 rounded-[3px] hover:bg-[#316ac5] hover:text-white text-left transition-colors cursor-pointer group"
              >
                <span className="w-7 h-7 rounded-[4px] bg-[#f4f6fa] group-hover:bg-white/20 border border-[#d6dce6] group-hover:border-white/30 flex items-center justify-center shrink-0">
                  <Icon className={`w-4 h-4 ${ICON_COLOR[spec.accent]} group-hover:text-white`} />
                </span>
                <div className="min-w-0">
                  <div className="font-sans font-bold text-[12px] leading-tight">
                    {spec.label}
                  </div>
                  <div className="text-[10px] text-[#666] group-hover:text-white/85 truncate">
                    {spec.description}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div
          className="p-1.5 flex flex-col gap-0.5 text-[#0a246a]"
          style={{
            background: "linear-gradient(180deg, #d3e5fa 0%, #c5dcf7 100%)",
          }}
        >
          {RIGHT_APPS.map((appId) => {
            const spec = APP_REGISTRY[appId];
            const Icon = spec.icon;
            return (
              <button
                key={appId}
                type="button"
                role="menuitem"
                onClick={() => launch(appId)}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-[3px] hover:bg-[#316ac5] hover:text-white text-left transition-colors cursor-pointer font-bold text-[11px]"
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{spec.label}</span>
              </button>
            );
          })}

          <div className="my-1.5 h-px bg-[#95bdee] mx-2" />

          <a
            href={PROFILE.contact.githubPrimary}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-[3px] hover:bg-[#316ac5] hover:text-white text-[11px] font-medium transition-colors"
          >
            <span className="flex items-center gap-2">
              <Github className="w-3.5 h-3.5" /> Primary GitHub
            </span>
            <ExternalLink className="w-3 h-3 opacity-70" />
          </a>
          <a
            href={PROFILE.contact.githubSecondary}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-[3px] hover:bg-[#316ac5] hover:text-white text-[11px] font-medium transition-colors"
          >
            <span className="flex items-center gap-2">
              <Github className="w-3.5 h-3.5" /> Secondary GitHub
            </span>
            <ExternalLink className="w-3 h-3 opacity-70" />
          </a>
          <a
            href={`mailto:${PROFILE.contact.email}`}
            onClick={onClose}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-[3px] hover:bg-[#316ac5] hover:text-white text-[11px] font-medium transition-colors"
          >
            <Mail className="w-3.5 h-3.5" /> Email Satya
          </a>
        </div>
      </div>

      <div
        className="flex items-center justify-between px-3 py-2 border-t border-[#1c56a3]"
        style={{
          background: "linear-gradient(180deg, #4282d6 0%, #2a63b8 50%, #1d4e9b 100%)",
        }}
      >
        <span className="text-[11px] text-white/90 font-medium">
          B.Tech CSE · {PROFILE.education.expectedGraduation}
        </span>
        <button
          type="button"
          onClick={() => {
            onClose();
            onEnterRecruiterMode();
          }}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[3px] bg-[#e86b2b] hover:bg-[#f27c3d] text-white font-bold text-[11px] border border-white/60 shadow-sm cursor-pointer tactile"
        >
          <Briefcase className="w-3 h-3" />
          Recruiter Mode
        </button>
      </div>
    </motion.div>
  );
}
