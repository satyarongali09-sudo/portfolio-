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
      className="fixed z-[9600] w-52 bg-[#ece9d8] border border-[#aca899] shadow-[2px_3px_6px_rgba(0,0,0,0.35),inset_1px_1px_0_#ffffff] py-1 text-[11px] font-sans text-black"
    >
      <button
        type="button"
        onClick={() => {
          openApp("projects");
          onClose();
        }}
        className="w-full flex items-center gap-2.5 px-3 py-1.5 hover:bg-[#316ac5] hover:text-white text-left cursor-pointer"
      >
        <FolderOpen className="w-3.5 h-3.5" /> Open My Projects
      </button>
      <button
        type="button"
        onClick={() => {
          openApp("terminal");
          onClose();
        }}
        className="w-full flex items-center gap-2.5 px-3 py-1.5 hover:bg-[#316ac5] hover:text-white text-left cursor-pointer"
      >
        <Terminal className="w-3.5 h-3.5" /> Command Prompt
      </button>
      <button
        type="button"
        onClick={() => {
          onOpenPalette();
          onClose();
        }}
        className="w-full flex items-center gap-2.5 px-3 py-1.5 hover:bg-[#316ac5] hover:text-white text-left cursor-pointer"
      >
        <Search className="w-3.5 h-3.5" /> Command Palette (Ctrl+K)
      </button>

      <div className="my-1 h-px bg-[#aca899] mx-1 shadow-[0_1px_0_#ffffff]" />

      <button
        type="button"
        onClick={() => {
          arrangeCascade();
          onClose();
        }}
        className="w-full flex items-center gap-2.5 px-3 py-1.5 hover:bg-[#316ac5] hover:text-white text-left cursor-pointer"
      >
        <Layers className="w-3.5 h-3.5" /> Cascade Windows
      </button>
      <button
        type="button"
        onClick={() => {
          minimizeAll();
          onClose();
        }}
        className="w-full flex items-center gap-2.5 px-3 py-1.5 hover:bg-[#316ac5] hover:text-white text-left cursor-pointer"
      >
        <Minimize2 className="w-3.5 h-3.5" /> Show Desktop
      </button>

      <div className="my-1 h-px bg-[#aca899] mx-1 shadow-[0_1px_0_#ffffff]" />

      <button
        type="button"
        onClick={() => {
          onEnterRecruiterMode();
          onClose();
        }}
        className="w-full flex items-center gap-2.5 px-3 py-1.5 font-bold text-[#c43820] hover:bg-[#316ac5] hover:text-white text-left cursor-pointer"
      >
        <Briefcase className="w-3.5 h-3.5" /> Switch to Recruiter Mode
      </button>
    </div>
  );
}
