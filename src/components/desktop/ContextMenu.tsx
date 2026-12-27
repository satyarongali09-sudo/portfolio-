"use client";

import { useEffect } from "react";
import { Briefcase, FolderOpen, Layers, Minimize2, Search, Terminal } from "lucide-react";
import { useWindowManager } from "./WindowManagerContext";

export function ContextMenu({
  x,
  y,
  onClose,
  onOpenPalette,
}: {
  x: number;
  y: number;
  onClose: () => void;
  onOpenPalette: () => void;
}) {
  const { openApp, arrangeCascade, minimizeAll, onEnterRecruiterMode } =
    useWindowManager();

  useEffect(() => {
    const close = () => onClose();
    window.addEventListener("click", close);
    return () => window.removeEventListener("click", close);
  }, [onClose]);

  const left = typeof window !== "undefined" ? Math.min(x, window.innerWidth - 220) : x;
  const top = typeof window !== "undefined" ? Math.min(y, window.innerHeight - 250) : y;

  return (
    <div
      role="menu"
      aria-label="Desktop context menu"
      style={{ left, top }}
      onClick={(e) => e.stopPropagation()}
      className="fixed z-[9600] w-52 bg-paper border-2 border-ink shadow-[4px_4px_0_rgba(23,23,23,0.3)] py-1 text-xs font-display"
    >
      <button
        type="button"
        onClick={() => {
          openApp("projects");
          onClose();
        }}
        className="w-full flex items-center gap-2.5 px-3 py-2 hover:bg-cobalt hover:text-paper text-left cursor-pointer"
      >
        <FolderOpen className="w-3.5 h-3.5" /> Open My Projects
      </button>
      <button
        type="button"
        onClick={() => {
          openApp("terminal");
          onClose();
        }}
        className="w-full flex items-center gap-2.5 px-3 py-2 hover:bg-cobalt hover:text-paper text-left cursor-pointer"
      >
        <Terminal className="w-3.5 h-3.5" /> Open Terminal
      </button>
      <button
        type="button"
        onClick={() => {
          onOpenPalette();
          onClose();
        }}
        className="w-full flex items-center gap-2.5 px-3 py-2 hover:bg-cobalt hover:text-paper text-left cursor-pointer"
      >
        <Search className="w-3.5 h-3.5" /> Command Palette (Ctrl+K)
      </button>

      <div className="my-1 h-px bg-ink/15" />

      <button
        type="button"
        onClick={() => {
          arrangeCascade();
          onClose();
        }}
        className="w-full flex items-center gap-2.5 px-3 py-2 hover:bg-cream text-left cursor-pointer"
      >
        <Layers className="w-3.5 h-3.5" /> Cascade Windows
      </button>
      <button
        type="button"
        onClick={() => {
          minimizeAll();
          onClose();
        }}
        className="w-full flex items-center gap-2.5 px-3 py-2 hover:bg-cream text-left cursor-pointer"
      >
        <Minimize2 className="w-3.5 h-3.5" /> Minimize All
      </button>

      <div className="my-1 h-px bg-ink/15" />

      <button
        type="button"
        onClick={() => {
          onEnterRecruiterMode();
          onClose();
        }}
        className="w-full flex items-center gap-2.5 px-3 py-2 text-coral font-bold hover:bg-coral hover:text-paper text-left cursor-pointer"
      >
        <Briefcase className="w-3.5 h-3.5" /> Switch to Recruiter Mode
      </button>
    </div>
  );
}
