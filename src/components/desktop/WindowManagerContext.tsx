"use client";

import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { APP_REGISTRY, type AppId, type WindowState } from "./types";
import { getProjectBySlug } from "@/data/projects";
import {
  INITIAL_RECYCLE_BIN_ITEMS,
  loadRecycleBinItems,
  saveRecycleBinItems,
  type RecycleBinItem,
} from "@/data/recycleBin";
import { playOsSound } from "@/lib/sound";

interface WindowManagerContextValue {
  windows: WindowState[];
  activeWindowId: string | null;
  selectedShortcut: AppId | null;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  selectShortcut: (appId: AppId | null) => void;
  openApp: (appId: AppId, opts?: { projectSlug?: string; title?: string }) => void;
  openProjectCaseStudy: (slug: string) => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  toggleMaximizeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  moveWindow: (id: string, x: number, y: number) => void;
  resizeWindow: (id: string, width: number, height: number) => void;
  cycleWindows: () => string | null;
  minimizeAll: () => void;
  arrangeCascade: () => void;
  onEnterRecruiterMode: () => void;
  recycleBinItems: RecycleBinItem[];
  recycleBinPropsOpen: boolean;
  setRecycleBinPropsOpen: (open: boolean) => void;
  restoreRecycleBinItems: (ids: string[]) => RecycleBinItem[];
  deleteRecycleBinItems: (ids: string[]) => void;
  emptyRecycleBin: () => void;
  resetRecycleBinDemo: () => void;
}

const WindowManagerContext = createContext<WindowManagerContextValue | null>(null);

function computeInitialWindow(initialApp: AppId = "welcome"): WindowState {
  const container =
    typeof document !== "undefined"
      ? document.querySelector<HTMLElement>(".crt-screen-inner")
      : null;
  const cw = container?.clientWidth || (typeof window !== "undefined" ? window.innerWidth : 1280);
  const ch = container?.clientHeight || (typeof window !== "undefined" ? window.innerHeight : 800);
  const app = APP_REGISTRY[initialApp];
  const spec = app.defaultSize;
  const width = Math.min(spec.width, Math.max(520, cw - 240));
  const height = Math.min(spec.height, Math.max(420, ch - 72));
  const x = Math.max(220, Math.min(cw - width - 20, Math.round((cw - width) / 2 + 64)));
  const y = Math.max(16, Math.min(ch - height - 48, Math.round((ch - 38 - height) / 2)));
  return {
    id: `win-${initialApp}`,
    appId: initialApp,
    title: `SATYA.OS — ${app.label}`,
    x,
    y,
    width,
    height,
    minWidth: spec.minWidth,
    minHeight: spec.minHeight,
    zIndex: 10,
    minimized: false,
    maximized: false,
  };
}

export function WindowManagerProvider({
  children,
  onEnterRecruiterMode,
  initialApp = "welcome",
}: {
  children: React.ReactNode;
  onEnterRecruiterMode: () => void;
  initialApp?: AppId;
}) {
  const [windows, setWindows] = useState<WindowState[]>(() => [computeInitialWindow(initialApp)]);
  const [activeWindowId, setActiveWindowId] = useState<string | null>(`win-${initialApp}`);
  const [selectedShortcut, setSelectedShortcut] = useState<AppId | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [recycleBinItems, setRecycleBinItems] = useState<RecycleBinItem[]>(() =>
    loadRecycleBinItems()
  );
  const [recycleBinPropsOpen, setRecycleBinPropsOpen] = useState(false);
  const zCounter = useRef(11);
  const cascadeIndex = useRef(1);

  const restoreRecycleBinItems = useCallback(
    (ids: string[]) => {
      const idSet = new Set(ids);
      const restored = recycleBinItems.filter((item) => idSet.has(item.id));
      const remaining = recycleBinItems.filter((item) => !idSet.has(item.id));
      setRecycleBinItems(remaining);
      saveRecycleBinItems(remaining);
      return restored;
    },
    [recycleBinItems]
  );

  const deleteRecycleBinItems = useCallback((ids: string[]) => {
    const idSet = new Set(ids);
    setRecycleBinItems((prev) => {
      const next = prev.filter((item) => !idSet.has(item.id));
      saveRecycleBinItems(next);
      return next;
    });
  }, []);

  const emptyRecycleBin = useCallback(() => {
    setRecycleBinItems([]);
    saveRecycleBinItems([]);
  }, []);

  const resetRecycleBinDemo = useCallback(() => {
    setRecycleBinItems(INITIAL_RECYCLE_BIN_ITEMS);
    saveRecycleBinItems(INITIAL_RECYCLE_BIN_ITEMS);
  }, []);

  const nextZ = useCallback(() => {
    zCounter.current += 1;
    return zCounter.current;
  }, []);

  const focusWindow = useCallback(
    (id: string) => {
      const z = nextZ();
      setWindows((prev) =>
        prev.map((w) => (w.id === id ? { ...w, zIndex: z, minimized: false } : w))
      );
      setActiveWindowId(id);
    },
    [nextZ]
  );

  const openApp = useCallback(
    (appId: AppId, opts?: { projectSlug?: string; title?: string }) => {
      const spec = APP_REGISTRY[appId];
      const windowId =
        appId === "case-study" && opts?.projectSlug
          ? `win-case-${opts.projectSlug}`
          : `win-${appId}`;

      setWindows((prev) => {
        const existing = prev.find((w) => w.id === windowId);
        const z = nextZ();
        if (existing) {
          return prev.map((w) =>
            w.id === windowId ? { ...w, minimized: false, zIndex: z } : w
          );
        }

        const container =
          typeof document !== "undefined"
            ? document.querySelector<HTMLElement>(".crt-screen-inner")
            : null;
        const vw = container?.clientWidth || (typeof window !== "undefined" ? window.innerWidth : 1440);
        const vh = container?.clientHeight || (typeof window !== "undefined" ? window.innerHeight : 900);
        const width = Math.min(spec.defaultSize.width, Math.max(520, vw - 240));
        const height = Math.min(spec.defaultSize.height, Math.max(420, vh - 72));
        const offset = (cascadeIndex.current % 6) * 26;
        cascadeIndex.current += 1;
        const x = Math.min(
          Math.max(220, Math.round((vw - width) / 2 + 24 + offset)),
          Math.max(20, vw - width - 20)
        );
        const y = Math.min(
          Math.max(16, Math.round((vh - 38 - height) / 2 - 12 + offset)),
          Math.max(16, vh - 38 - height - 14)
        );

        const defaultTitle =
          appId === "welcome" ? "SATYA.OS — Welcome" : spec.label;

        return [
          ...prev,
          {
            id: windowId,
            appId,
            title: opts?.title ?? defaultTitle,
            x,
            y,
            width,
            height,
            minWidth: spec.defaultSize.minWidth,
            minHeight: spec.defaultSize.minHeight,
            zIndex: z,
            minimized: false,
            maximized: false,
            projectSlug: opts?.projectSlug,
          },
        ];
      });
      setActiveWindowId(windowId);
      playOsSound("open", soundEnabled);
    },
    [nextZ, soundEnabled]
  );

  const openProjectCaseStudy = useCallback(
    (slug: string) => {
      const project = getProjectBySlug(slug);
      openApp("case-study", {
        projectSlug: slug,
        title: project ? `Case Study — ${project.title}` : "Case Study",
      });
    },
    [openApp]
  );

  const closeWindow = useCallback(
    (id: string) => {
      setWindows((prev) => {
        const remaining = prev.filter((w) => w.id !== id);
        setActiveWindowId((curr) => {
          if (curr !== id) return curr;
          const visible = remaining.filter((w) => !w.minimized);
          if (visible.length === 0) return null;
          return visible.reduce((a, b) => (a.zIndex > b.zIndex ? a : b)).id;
        });
        return remaining;
      });
      playOsSound("close", soundEnabled);
    },
    [soundEnabled]
  );

  const minimizeWindow = useCallback((id: string) => {
    setWindows((prev) => {
      const next = prev.map((w) => (w.id === id ? { ...w, minimized: true } : w));
      setActiveWindowId((curr) => {
        if (curr !== id) return curr;
        const visible = next.filter((w) => !w.minimized);
        if (visible.length === 0) return null;
        return visible.reduce((a, b) => (a.zIndex > b.zIndex ? a : b)).id;
      });
      return next;
    });
  }, []);

  const toggleMaximizeWindow = useCallback(
    (id: string) => {
      const z = nextZ();
      setWindows((prev) =>
        prev.map((w) =>
          w.id === id ? { ...w, maximized: !w.maximized, minimized: false, zIndex: z } : w
        )
      );
      setActiveWindowId(id);
    },
    [nextZ]
  );

  const moveWindow = useCallback((id: string, x: number, y: number) => {
    const vh = typeof window !== "undefined" ? window.innerHeight : 900;
    const vw = typeof window !== "undefined" ? window.innerWidth : 1440;
    const clampedX = Math.max(-220, Math.min(vw - 120, x));
    const clampedY = Math.max(0, Math.min(vh - 88, y));
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, x: clampedX, y: clampedY } : w))
    );
  }, []);

  const resizeWindow = useCallback((id: string, width: number, height: number) => {
    setWindows((prev) =>
      prev.map((w) => {
        if (w.id !== id) return w;
        const vw = typeof window !== "undefined" ? window.innerWidth : 1440;
        const vh = typeof window !== "undefined" ? window.innerHeight : 900;
        return {
          ...w,
          width: Math.max(w.minWidth, Math.min(vw - 24, width)),
          height: Math.max(w.minHeight, Math.min(vh - 64, height)),
        };
      })
    );
  }, []);

  const cycleWindows = useCallback(() => {
    let nextId: string | null = null;
    setWindows((prev) => {
      if (prev.length === 0) return prev;
      const sorted = [...prev].sort((a, b) => a.id.localeCompare(b.id));
      const idx = sorted.findIndex((w) => w.id === activeWindowId);
      const target = sorted[(idx + 1) % sorted.length];
      nextId = target.id;
      const z = nextZ();
      return prev.map((w) =>
        w.id === target.id ? { ...w, minimized: false, zIndex: z } : w
      );
    });
    if (nextId) {
      setActiveWindowId(nextId);
    }
    return nextId;
  }, [activeWindowId, nextZ]);

  const minimizeAll = useCallback(() => {
    setWindows((prev) => prev.map((w) => ({ ...w, minimized: true })));
    setActiveWindowId(null);
  }, []);

  const arrangeCascade = useCallback(() => {
    const vw = typeof window !== "undefined" ? window.innerWidth : 1440;
    const vh = typeof window !== "undefined" ? window.innerHeight : 900;
    setWindows((prev) =>
      prev.map((w, i) => {
        const z = nextZ();
        const width = Math.min(w.width, vw - 180);
        const height = Math.min(w.height, vh - 110);
        return {
          ...w,
          x: Math.min(132 + i * 32, Math.max(16, vw - width - 24)),
          y: Math.min(24 + i * 28, Math.max(16, vh - 48 - height - 16)),
          width,
          height,
          minimized: false,
          maximized: false,
          zIndex: z,
        };
      })
    );
  }, [nextZ]);

  const value = useMemo<WindowManagerContextValue>(
    () => ({
      windows,
      activeWindowId,
      selectedShortcut,
      soundEnabled,
      setSoundEnabled,
      selectShortcut: setSelectedShortcut,
      openApp,
      openProjectCaseStudy,
      closeWindow,
      minimizeWindow,
      toggleMaximizeWindow,
      focusWindow,
      moveWindow,
      resizeWindow,
      cycleWindows,
      minimizeAll,
      arrangeCascade,
      onEnterRecruiterMode,
      recycleBinItems,
      recycleBinPropsOpen,
      setRecycleBinPropsOpen,
      restoreRecycleBinItems,
      deleteRecycleBinItems,
      emptyRecycleBin,
      resetRecycleBinDemo,
    }),
    [
      windows,
      activeWindowId,
      selectedShortcut,
      soundEnabled,
      openApp,
      openProjectCaseStudy,
      closeWindow,
      minimizeWindow,
      toggleMaximizeWindow,
      focusWindow,
      moveWindow,
      resizeWindow,
      cycleWindows,
      minimizeAll,
      arrangeCascade,
      onEnterRecruiterMode,
      recycleBinItems,
      recycleBinPropsOpen,
      restoreRecycleBinItems,
      deleteRecycleBinItems,
      emptyRecycleBin,
      resetRecycleBinDemo,
    ]
  );

  return (
    <WindowManagerContext.Provider value={value}>
      {children}
    </WindowManagerContext.Provider>
  );
}

export function useWindowManager() {
  const ctx = useContext(WindowManagerContext);
  if (!ctx) {
    throw new Error("useWindowManager must be used inside WindowManagerProvider");
  }
  return ctx;
}
