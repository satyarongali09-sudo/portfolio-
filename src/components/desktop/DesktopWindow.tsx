"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Minus, Square, Copy, X } from "lucide-react";
import { APP_REGISTRY, type WindowState } from "./types";
import { useWindowManager } from "./WindowManagerContext";

export function DesktopWindow({
  win,
  isActive,
  children,
}: {
  win: WindowState;
  isActive: boolean;
  children: React.ReactNode;
}) {
  const {
    closeWindow,
    minimizeWindow,
    toggleMaximizeWindow,
    focusWindow,
    moveWindow,
    resizeWindow,
    arrangeCascade,
    onEnterRecruiterMode,
  } = useWindowManager();
  const prefersReduced = useReducedMotion();
  const dragState = useRef<{
    startX: number;
    startY: number;
    winX: number;
    winY: number;
  } | null>(null);
  const resizeState = useRef<{
    startX: number;
    startY: number;
    width: number;
    height: number;
  } | null>(null);

  const Icon = APP_REGISTRY[win.appId].icon;

  const onTitlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    focusWindow(win.id);
    if (win.maximized) return;
    dragState.current = {
      startX: e.clientX,
      startY: e.clientY,
      winX: win.x,
      winY: win.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onTitlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current) return;
    const dx = e.clientX - dragState.current.startX;
    const dy = e.clientY - dragState.current.startY;
    moveWindow(win.id, dragState.current.winX + dx, dragState.current.winY + dy);
  };

  const onTitlePointerUp = () => {
    dragState.current = null;
  };

  const onResizePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    focusWindow(win.id);
    resizeState.current = {
      startX: e.clientX,
      startY: e.clientY,
      width: win.width,
      height: win.height,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onResizePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!resizeState.current) return;
    const dx = e.clientX - resizeState.current.startX;
    const dy = e.clientY - resizeState.current.startY;
    resizeWindow(
      win.id,
      resizeState.current.width + dx,
      resizeState.current.height + dy
    );
  };

  const onResizePointerUp = () => {
    resizeState.current = null;
  };

  const style: React.CSSProperties = win.maximized
    ? {
        position: "fixed",
        left: 0,
        top: 0,
        width: "100vw",
        height: "calc(100vh - 36px)",
        zIndex: win.zIndex,
      }
    : {
        position: "fixed",
        left: win.x,
        top: win.y,
        width: win.width,
        height: win.height,
        zIndex: win.zIndex,
      };

  return (
    <motion.section
      role="dialog"
      aria-label={win.title}
      style={style}
      initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={prefersReduced ? undefined : { opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.14, ease: "easeOut" }}
      onMouseDown={() => {
        if (!isActive) focusWindow(win.id);
      }}
      className={`xp-window flex flex-col overflow-hidden ${
        isActive ? "xp-window-active" : ""
      } ${win.maximized ? "!rounded-none" : ""}`}
    >
      {/* Authentic Glossy Luna Title Bar */}
      <div
        className={`flex items-center justify-between gap-2 px-2 h-[30px] shrink-0 cursor-grab active:cursor-grabbing ${
          isActive ? "xp-titlebar" : "xp-titlebar-inactive"
        } ${win.maximized ? "!rounded-none" : ""}`}
        onPointerDown={onTitlePointerDown}
        onPointerMove={onTitlePointerMove}
        onPointerUp={onTitlePointerUp}
        onDoubleClick={() => toggleMaximizeWindow(win.id)}
      >
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="w-4 h-4 rounded-[2px] bg-white/15 flex items-center justify-center shrink-0">
            <Icon className="w-3.5 h-3.5 text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.45)]" />
          </span>
          <span className="font-sans font-bold text-[12px] tracking-[0.01em] truncate">
            {win.title}
          </span>
        </div>

        <div className="flex items-center gap-[3px] shrink-0">
          <button
            type="button"
            aria-label={`Minimize ${win.title}`}
            onClick={() => minimizeWindow(win.id)}
            className="xp-win-ctrl cursor-pointer"
          >
            <Minus className="w-3 h-3" strokeWidth={3} />
          </button>
          <button
            type="button"
            aria-label={win.maximized ? `Restore ${win.title}` : `Maximize ${win.title}`}
            onClick={() => toggleMaximizeWindow(win.id)}
            className="xp-win-ctrl cursor-pointer"
          >
            {win.maximized ? (
              <Copy className="w-2.5 h-2.5" strokeWidth={2.5} />
            ) : (
              <Square className="w-2.5 h-2.5" strokeWidth={2.5} />
            )}
          </button>
          <button
            type="button"
            aria-label={`Close ${win.title}`}
            onClick={() => closeWindow(win.id)}
            className="xp-win-ctrl xp-win-close cursor-pointer"
          >
            <X className="w-3.5 h-3.5" strokeWidth={3} />
          </button>
        </div>
      </div>

      {/* Beveled XP Window Body */}
      <div
        className={`flex-1 min-h-0 flex flex-col overflow-hidden ${
          isActive ? "xp-window-frame" : "xp-window-frame-inactive"
        }`}
      >
        <div className="xp-menubar flex items-center justify-between px-1.5 py-0.5 shrink-0 select-none">
          <div className="flex items-center gap-0.5">
            <button
              type="button"
              onClick={() => closeWindow(win.id)}
              className="xp-menubar-item"
              title="Close window"
            >
              File
            </button>
            <button
              type="button"
              onClick={() => toggleMaximizeWindow(win.id)}
              className="xp-menubar-item"
              title="Maximize / restore window"
            >
              View
            </button>
            <button
              type="button"
              onClick={arrangeCascade}
              className="xp-menubar-item"
              title="Cascade open windows"
            >
              Window
            </button>
            <button
              type="button"
              onClick={onEnterRecruiterMode}
              className="xp-menubar-item"
              title="Switch to Recruiter Mode"
            >
              Recruiter
            </button>
          </div>
          <span className="hidden sm:inline text-[10px] text-[#666] pr-1.5 font-mono">
            SATYA.OS
          </span>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden bg-paper os-scroll">
          {children}
        </div>

        <div className="xp-statusbar px-2.5 py-1 flex items-center justify-between text-[11px] shrink-0 select-none">
          <span className="truncate">{APP_REGISTRY[win.appId].description}</span>
          <span className="hidden sm:inline text-[#555] shrink-0 ml-2">
            My Computer
          </span>
        </div>
      </div>

      {!win.maximized && (
        <div
          aria-hidden="true"
          onPointerDown={onResizePointerDown}
          onPointerMove={onResizePointerMove}
          onPointerUp={onResizePointerUp}
          className="absolute right-[3px] bottom-[3px] w-4 h-4 cursor-nwse-resize z-20"
          style={{
            background:
              "linear-gradient(135deg, transparent 45%, rgba(90,90,90,0.45) 45%, rgba(90,90,90,0.45) 55%, transparent 55%, transparent 72%, rgba(90,90,90,0.55) 72%, rgba(90,90,90,0.55) 82%, transparent 82%)",
          }}
        />
      )}
    </motion.section>
  );
}
