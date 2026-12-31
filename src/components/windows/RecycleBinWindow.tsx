"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  FileCode2,
  FileJson,
  FileText,
  Folder,
  FolderOpen,
  HardDrive,
  Info,
  LayoutGrid,
  List,
  Monitor,
  Network,
  RotateCcw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import {
  formatBytes,
  type RecycleBinIconKind,
  type RecycleBinItem,
} from "@/data/recycleBin";
import { useWindowManager } from "../desktop/WindowManagerContext";

type ViewMode = "details" | "icons";
type SortField = "name" | "originalLocation" | "dateDeleted" | "type" | "sizeBytes";
type SortDir = "asc" | "desc";
type MenuKey = "file" | "edit" | "view" | "favorites" | "tools" | "help";

function FileTypeIcon({
  kind,
  size = "sm",
}: {
  kind: RecycleBinIconKind;
  size?: "sm" | "lg";
}) {
  const cls = size === "lg" ? "w-9 h-9" : "w-4 h-4 shrink-0";
  switch (kind) {
    case "css":
    case "tsx":
      return <FileCode2 className={`${cls} text-[#0054e3]`} aria-hidden="true" />;
    case "json":
      return <FileJson className={`${cls} text-[#b45309]`} aria-hidden="true" />;
    case "md":
    case "txt":
    default:
      return <FileText className={`${cls} text-[#374151]`} aria-hidden="true" />;
  }
}

export function RecycleBinWindow() {
  const {
    recycleBinItems,
    recycleBinPropsOpen,
    setRecycleBinPropsOpen,
    restoreRecycleBinItems,
    deleteRecycleBinItems,
    emptyRecycleBin,
    resetRecycleBinDemo,
    openApp,
    minimizeAll,
    closeWindow,
  } = useWindowManager();
  const prefersReducedMotion = useReducedMotion();

  const [viewMode, setViewMode] = useState<ViewMode>("details");
  const [sortField, setSortField] = useState<SortField>("name");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [showTaskPane, setShowTaskPane] = useState(true);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [lastAnchorId, setLastAnchorId] = useState<string | null>(null);
  const [cutIds, setCutIds] = useState<string[]>([]);
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [itemCtxMenu, setItemCtxMenu] = useState<{
    x: number;
    y: number;
    item: RecycleBinItem;
  } | null>(null);
  const [previewItem, setPreviewItem] = useState<RecycleBinItem | null>(null);
  const [confirmState, setConfirmState] = useState<
    | { kind: "empty" }
    | { kind: "delete"; ids: string[] }
    | null
  >(null);
  const [helpOpen, setHelpOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(null), 2600);
  };

  const filteredAndSorted = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = q
      ? recycleBinItems.filter(
          (item) =>
            item.name.toLowerCase().includes(q) ||
            item.type.toLowerCase().includes(q) ||
            item.originalLocation.toLowerCase().includes(q)
        )
      : recycleBinItems;

    return [...filtered].sort((a, b) => {
      let cmp = 0;
      if (sortField === "sizeBytes") {
        cmp = a.sizeBytes - b.sizeBytes;
      } else {
        cmp = a[sortField].localeCompare(b[sortField]);
      }
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [recycleBinItems, searchQuery, sortDir, sortField]);

  const activeSelectedIds = useMemo(
    () =>
      selectedIds.filter((id) =>
        recycleBinItems.some((item) => item.id === id)
      ),
    [recycleBinItems, selectedIds]
  );

  const selectedItems = useMemo(
    () => recycleBinItems.filter((item) => activeSelectedIds.includes(item.id)),
    [activeSelectedIds, recycleBinItems]
  );

  const totalSizeBytes = useMemo(
    () => recycleBinItems.reduce((acc, item) => acc + item.sizeBytes, 0),
    [recycleBinItems]
  );

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  };

  const handleSelectItem = (
    item: RecycleBinItem,
    e: React.MouseEvent | React.KeyboardEvent
  ) => {
    e.stopPropagation();
    setItemCtxMenu(null);
    setOpenMenu(null);

    if (e.shiftKey && lastAnchorId) {
      const idxA = filteredAndSorted.findIndex((i) => i.id === lastAnchorId);
      const idxB = filteredAndSorted.findIndex((i) => i.id === item.id);
      if (idxA !== -1 && idxB !== -1) {
        const [start, end] = idxA < idxB ? [idxA, idxB] : [idxB, idxA];
        setSelectedIds(filteredAndSorted.slice(start, end + 1).map((i) => i.id));
        return;
      }
    }

    if (e.ctrlKey || e.metaKey) {
      setSelectedIds((prev) =>
        prev.includes(item.id)
          ? prev.filter((id) => id !== item.id)
          : [...prev, item.id]
      );
      setLastAnchorId(item.id);
      return;
    }

    setSelectedIds([item.id]);
    setLastAnchorId(item.id);
  };

  const handleRestore = (ids: string[]) => {
    if (ids.length === 0) return;
    const restored = restoreRecycleBinItems(ids);
    setSelectedIds([]);
    setCutIds([]);
    if (restored.length === 1) {
      showToast(
        `Restored "${restored[0].name}" to ${restored[0].originalLocation}`
      );
    } else if (restored.length > 1) {
      showToast(`Restored ${restored.length} items to their original locations`);
    }
  };

  const handleConfirmAction = () => {
    if (!confirmState) return;
    if (confirmState.kind === "empty") {
      emptyRecycleBin();
      setSelectedIds([]);
      setCutIds([]);
      showToast("Recycle Bin emptied.");
    } else {
      deleteRecycleBinItems(confirmState.ids);
      setSelectedIds([]);
      setCutIds([]);
      showToast(
        confirmState.ids.length === 1
          ? "Item permanently deleted."
          : `${confirmState.ids.length} items permanently deleted.`
      );
    }
    setConfirmState(null);
  };

  useEffect(() => {
    const onWindowClick = () => {
      setOpenMenu(null);
      setItemCtxMenu(null);
    };
    window.addEventListener("click", onWindowClick);
    return () => window.removeEventListener("click", onWindowClick);
  }, []);

  const handleContainerKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).tagName === "INPUT") return;

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "a") {
      e.preventDefault();
      setSelectedIds(filteredAndSorted.map((i) => i.id));
      return;
    }

    if (e.key === "Escape") {
      if (confirmState) {
        setConfirmState(null);
      } else if (previewItem) {
        setPreviewItem(null);
      } else if (recycleBinPropsOpen) {
        setRecycleBinPropsOpen(false);
      } else if (helpOpen) {
        setHelpOpen(false);
      } else {
        setSelectedIds([]);
        setOpenMenu(null);
        setItemCtxMenu(null);
      }
      return;
    }

    if (e.key === "Delete" && activeSelectedIds.length > 0) {
      e.preventDefault();
      setConfirmState({ kind: "delete", ids: activeSelectedIds });
    }
  };

  const singleSelected = selectedItems.length === 1 ? selectedItems[0] : null;

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onKeyDown={handleContainerKeyDown}
      onClick={() => {
        setOpenMenu(null);
        setItemCtxMenu(null);
      }}
      className="relative min-h-full bg-[#ece9d8] text-[#171717] flex flex-col font-sans select-none focus:outline-none"
    >
      {/* B. Classic XP Menu Bar */}
      <div
        role="menubar"
        aria-label="Recycle Bin menu bar"
        className="relative z-30 flex items-center gap-1 px-2 py-1 bg-[#ece9d8] border-b border-[#aca899] text-[13px]"
      >
        {(
          [
            { key: "file", label: "File" },
            { key: "edit", label: "Edit" },
            { key: "view", label: "View" },
            { key: "favorites", label: "Favorites" },
            { key: "tools", label: "Tools" },
            { key: "help", label: "Help" },
          ] as { key: MenuKey; label: string }[]
        ).map((m) => (
          <div key={m.key} className="relative">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setOpenMenu((prev) => (prev === m.key ? null : m.key));
              }}
              className={`px-2.5 py-0.5 rounded-[2px] cursor-pointer ${
                openMenu === m.key
                  ? "bg-[#316ac5] text-white"
                  : "hover:bg-[#316ac5] hover:text-white"
              }`}
            >
              {m.label}
            </button>

            {openMenu === m.key && (
              <div
                role="menu"
                onClick={(e) => e.stopPropagation()}
                className="absolute left-0 top-full mt-0.5 w-52 bg-[#ece9d8] border border-[#aca899] shadow-[2px_3px_8px_rgba(0,0,0,0.3)] py-1 text-[12.5px] z-50"
              >
                {m.key === "file" && (
                  <>
                    <button
                      type="button"
                      disabled={activeSelectedIds.length === 0}
                      onClick={() => {
                        handleRestore(activeSelectedIds);
                        setOpenMenu(null);
                      }}
                      className="w-full px-3 py-1.5 text-left hover:bg-[#316ac5] hover:text-white disabled:opacity-45 disabled:hover:bg-transparent disabled:hover:text-[#171717] cursor-pointer"
                    >
                      Restore Selected
                    </button>
                    <button
                      type="button"
                      disabled={recycleBinItems.length === 0}
                      onClick={() => {
                        setConfirmState({ kind: "empty" });
                        setOpenMenu(null);
                      }}
                      className="w-full px-3 py-1.5 text-left hover:bg-[#316ac5] hover:text-white disabled:opacity-45 disabled:hover:bg-transparent disabled:hover:text-[#171717] cursor-pointer"
                    >
                      Empty Recycle Bin
                    </button>
                    <div className="my-1 h-px bg-[#aca899] mx-1" />
                    <button
                      type="button"
                      onClick={() => {
                        setRecycleBinPropsOpen(true);
                        setOpenMenu(null);
                      }}
                      className="w-full px-3 py-1.5 text-left hover:bg-[#316ac5] hover:text-white cursor-pointer"
                    >
                      Properties
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        closeWindow("win-recycle-bin");
                        setOpenMenu(null);
                      }}
                      className="w-full px-3 py-1.5 text-left hover:bg-[#316ac5] hover:text-white cursor-pointer"
                    >
                      Close
                    </button>
                  </>
                )}

                {m.key === "edit" && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedIds(filteredAndSorted.map((i) => i.id));
                        setOpenMenu(null);
                      }}
                      className="w-full px-3 py-1.5 text-left hover:bg-[#316ac5] hover:text-white cursor-pointer"
                    >
                      Select All (Ctrl+A)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const set = new Set(activeSelectedIds);
                        setSelectedIds(
                          filteredAndSorted
                            .filter((i) => !set.has(i.id))
                            .map((i) => i.id)
                        );
                        setOpenMenu(null);
                      }}
                      className="w-full px-3 py-1.5 text-left hover:bg-[#316ac5] hover:text-white cursor-pointer"
                    >
                      Invert Selection
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedIds([]);
                        setOpenMenu(null);
                      }}
                      className="w-full px-3 py-1.5 text-left hover:bg-[#316ac5] hover:text-white cursor-pointer"
                    >
                      Clear Selection (Esc)
                    </button>
                  </>
                )}

                {m.key === "view" && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setViewMode("details");
                        setOpenMenu(null);
                      }}
                      className="w-full px-3 py-1.5 text-left hover:bg-[#316ac5] hover:text-white cursor-pointer"
                    >
                      {viewMode === "details" ? "✓ " : "   "}Details View
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setViewMode("icons");
                        setOpenMenu(null);
                      }}
                      className="w-full px-3 py-1.5 text-left hover:bg-[#316ac5] hover:text-white cursor-pointer"
                    >
                      {viewMode === "icons" ? "✓ " : "   "}Icons View
                    </button>
                    <div className="my-1 h-px bg-[#aca899] mx-1" />
                    <button
                      type="button"
                      onClick={() => {
                        setShowTaskPane((v) => !v);
                        setOpenMenu(null);
                      }}
                      className="w-full px-3 py-1.5 text-left hover:bg-[#316ac5] hover:text-white cursor-pointer"
                    >
                      {showTaskPane ? "✓ " : "   "}Explorer Task Pane
                    </button>
                  </>
                )}

                {m.key === "favorites" && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        openApp("projects");
                        setOpenMenu(null);
                      }}
                      className="w-full px-3 py-1.5 text-left hover:bg-[#316ac5] hover:text-white cursor-pointer"
                    >
                      My Projects
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        openApp("about");
                        setOpenMenu(null);
                      }}
                      className="w-full px-3 py-1.5 text-left hover:bg-[#316ac5] hover:text-white cursor-pointer"
                    >
                      About Me
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        openApp("computer");
                        setOpenMenu(null);
                      }}
                      className="w-full px-3 py-1.5 text-left hover:bg-[#316ac5] hover:text-white cursor-pointer"
                    >
                      My Computer
                    </button>
                  </>
                )}

                {m.key === "tools" && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        resetRecycleBinDemo();
                        setSelectedIds([]);
                        showToast("Restored default portfolio archive items.");
                        setOpenMenu(null);
                      }}
                      className="w-full px-3 py-1.5 text-left hover:bg-[#316ac5] hover:text-white cursor-pointer"
                    >
                      Reset Demo Items
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRecycleBinPropsOpen(true);
                        setOpenMenu(null);
                      }}
                      className="w-full px-3 py-1.5 text-left hover:bg-[#316ac5] hover:text-white cursor-pointer"
                    >
                      Recycle Bin Properties
                    </button>
                  </>
                )}

                {m.key === "help" && (
                  <button
                    type="button"
                    onClick={() => {
                      setHelpOpen(true);
                      setOpenMenu(null);
                    }}
                    className="w-full px-3 py-1.5 text-left hover:bg-[#316ac5] hover:text-white cursor-pointer"
                  >
                    About Simulated Recycle Bin
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* C. Classic XP Toolbar */}
      <div className="flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 bg-[#ece9d8] border-b border-[#aca899] text-[12.5px]">
        <button
          type="button"
          onClick={() => {
            setSearchQuery("");
            setShowSearch(false);
          }}
          title="Back"
          className="xp-btn inline-flex items-center gap-1 px-2 py-1 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-[#3c8c3c]" aria-hidden="true" />
          <span>Back</span>
        </button>
        <button
          type="button"
          disabled
          title="Forward"
          className="xp-btn inline-flex items-center gap-1 px-2 py-1 opacity-50 cursor-not-allowed"
        >
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => minimizeAll()}
          title="Up to Desktop"
          className="xp-btn inline-flex items-center gap-1 px-2 py-1 cursor-pointer"
        >
          <ArrowUp className="w-3.5 h-3.5 text-[#0054e3]" aria-hidden="true" />
          <span>Up</span>
        </button>

        <div className="w-px h-5 bg-[#aca899] mx-0.5" />

        <button
          type="button"
          onClick={() => setShowSearch((v) => !v)}
          className={`xp-btn inline-flex items-center gap-1.5 px-2.5 py-1 cursor-pointer ${
            showSearch ? "!bg-[#d6e4f7] !border-[#316ac5]" : ""
          }`}
        >
          <Search className="w-3.5 h-3.5 text-[#0054e3]" aria-hidden="true" />
          <span>Search</span>
        </button>
        <button
          type="button"
          onClick={() => setShowTaskPane((v) => !v)}
          className={`xp-btn inline-flex items-center gap-1.5 px-2.5 py-1 cursor-pointer ${
            showTaskPane ? "!bg-[#d6e4f7] !border-[#316ac5]" : ""
          }`}
        >
          <FolderOpen className="w-3.5 h-3.5 text-[#d19a22]" aria-hidden="true" />
          <span>Folders</span>
        </button>
        <button
          type="button"
          onClick={() =>
            setViewMode((prev) => (prev === "details" ? "icons" : "details"))
          }
          className="xp-btn inline-flex items-center gap-1.5 px-2.5 py-1 cursor-pointer"
        >
          {viewMode === "details" ? (
            <List className="w-3.5 h-3.5 text-[#0054e3]" aria-hidden="true" />
          ) : (
            <LayoutGrid className="w-3.5 h-3.5 text-[#0054e3]" aria-hidden="true" />
          )}
          <span>Views ({viewMode === "details" ? "Details" : "Icons"})</span>
        </button>
      </div>

      {/* D. Address Bar */}
      <div className="flex flex-wrap items-center gap-2 px-3 py-1.5 bg-[#ece9d8] border-b border-[#aca899] text-[12.5px]">
        <span className="text-[#5c594e]">Address</span>
        <div className="flex-1 min-w-[180px] flex items-center gap-2 bg-white border border-[#7f9db9] px-2.5 py-1">
          <img
            src="/images/icons/recycle-bin.png"
            alt=""
            className="w-4 h-4 object-contain [image-rendering:pixelated]"
          />
          <span className="font-sans text-[#171717]">Recycle Bin</span>
        </div>
        {showSearch && (
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter deleted items..."
            aria-label="Filter Recycle Bin items"
            className="w-48 bg-white border border-[#7f9db9] px-2.5 py-1 text-[12.5px] focus:outline-2 focus:outline-[#0054e3]"
          />
        )}
      </div>

      {/* Main Explorer Area: Left Task Pane + Right Content */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-[235px_1fr] min-h-0">
        {/* E. Left XP Task Pane */}
        {showTaskPane && (
          <aside
            aria-label="Recycle Bin tasks"
            className="p-3 space-y-3 border-b md:border-b-0 md:border-r border-[#93b0e2]"
            style={{
              background:
                "linear-gradient(180deg, #7ba2e7 0%, #6385d6 100%)",
            }}
          >
            {/* RECYCLE BIN TASKS */}
            <section className="rounded-t-[5px] overflow-hidden border border-white/60 bg-[#d6dff7]">
              <div className="px-3 py-1.5 text-[12px] font-bold text-[#0a246a] bg-gradient-to-r from-white to-[#c6d5f7]">
                Recycle Bin Tasks
              </div>
              <div className="p-2.5 space-y-1.5 text-[12.5px]">
                <button
                  type="button"
                  disabled={recycleBinItems.length === 0}
                  onClick={() => setConfirmState({ kind: "empty" })}
                  className="w-full flex items-center gap-2 text-left text-[#0a246a] hover:underline disabled:opacity-45 disabled:no-underline cursor-pointer disabled:cursor-not-allowed"
                >
                  <Trash2 className="w-3.5 h-3.5 shrink-0 text-[#c43820]" aria-hidden="true" />
                  <span>Empty the Recycle Bin</span>
                </button>
                <button
                  type="button"
                  disabled={recycleBinItems.length === 0}
                  onClick={() =>
                    handleRestore(
                      activeSelectedIds.length > 0
                        ? activeSelectedIds
                        : recycleBinItems.map((i) => i.id)
                    )
                  }
                  className="w-full flex items-center gap-2 text-left text-[#0a246a] hover:underline disabled:opacity-45 disabled:no-underline cursor-pointer disabled:cursor-not-allowed"
                >
                  <RotateCcw className="w-3.5 h-3.5 shrink-0 text-[#15803d]" aria-hidden="true" />
                  <span>
                    {activeSelectedIds.length > 0
                      ? `Restore selected (${activeSelectedIds.length})`
                      : "Restore all items"}
                  </span>
                </button>
                {activeSelectedIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      setConfirmState({ kind: "delete", ids: activeSelectedIds })
                    }
                    className="w-full flex items-center gap-2 text-left text-[#991b1b] hover:underline cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Delete selected ({activeSelectedIds.length})</span>
                  </button>
                )}
              </div>
            </section>

            {/* OTHER PLACES */}
            <section className="rounded-t-[5px] overflow-hidden border border-white/60 bg-[#d6dff7]">
              <div className="px-3 py-1.5 text-[12px] font-bold text-[#0a246a] bg-gradient-to-r from-white to-[#c6d5f7]">
                Other Places
              </div>
              <div className="p-2.5 space-y-1.5 text-[12.5px] text-[#0a246a]">
                <button
                  type="button"
                  onClick={() => minimizeAll()}
                  className="w-full flex items-center gap-2 text-left hover:underline cursor-pointer"
                >
                  <Monitor className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Desktop</span>
                </button>
                <button
                  type="button"
                  onClick={() => openApp("projects")}
                  className="w-full flex items-center gap-2 text-left hover:underline cursor-pointer"
                >
                  <Folder className="w-3.5 h-3.5 shrink-0 text-[#d19a22]" aria-hidden="true" />
                  <span>My Documents</span>
                </button>
                <button
                  type="button"
                  onClick={() => openApp("computer")}
                  className="w-full flex items-center gap-2 text-left hover:underline cursor-pointer"
                >
                  <HardDrive className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>My Computer</span>
                </button>
                <button
                  type="button"
                  onClick={() => openApp("contact")}
                  className="w-full flex items-center gap-2 text-left hover:underline cursor-pointer"
                >
                  <Network className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Network Places</span>
                </button>
              </div>
            </section>

            {/* DETAILS */}
            <section className="rounded-t-[5px] overflow-hidden border border-white/60 bg-[#d6dff7]">
              <div className="px-3 py-1.5 text-[12px] font-bold text-[#0a246a] bg-gradient-to-r from-white to-[#c6d5f7]">
                Details
              </div>
              <div className="p-2.5 text-[12px] text-[#1f2937] space-y-1">
                {singleSelected ? (
                  <>
                    <div className="font-bold text-[#0a246a] break-all">
                      {singleSelected.name}
                    </div>
                    <div>
                      <span className="font-semibold">Type:</span> {singleSelected.type}
                    </div>
                    <div className="break-all">
                      <span className="font-semibold">Original location:</span>{" "}
                      {singleSelected.originalLocation}
                    </div>
                    <div>
                      <span className="font-semibold">Date deleted:</span>{" "}
                      {singleSelected.dateDeleted}
                    </div>
                    <div>
                      <span className="font-semibold">Size:</span>{" "}
                      {formatBytes(singleSelected.sizeBytes)}
                    </div>
                  </>
                ) : selectedItems.length > 1 ? (
                  <div className="space-y-1">
                    <div className="font-bold text-[#0a246a]">
                      {selectedItems.length} items selected
                    </div>
                    <div>
                      Total size:{" "}
                      {formatBytes(
                        selectedItems.reduce((s, i) => s + i.sizeBytes, 0)
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <div className="font-bold text-[#0a246a]">Recycle Bin</div>
                    <div>{recycleBinItems.length} objects</div>
                    <div>Total size: {formatBytes(totalSizeBytes)}</div>
                  </div>
                )}
              </div>
            </section>
          </aside>
        )}

        {/* F. Main Content Area */}
        <div
          onClick={() => setSelectedIds([])}
          className={`bg-white flex-1 overflow-auto min-h-[280px] ${
            !showTaskPane ? "md:col-span-2" : ""
          }`}
        >
          {filteredAndSorted.length === 0 ? (
            <div className="h-full min-h-[240px] flex flex-col items-center justify-center p-6 text-center text-[#5c594e] space-y-2">
              <p className="text-[14px] font-semibold text-[#171717]">
                {recycleBinItems.length === 0
                  ? "This folder is empty."
                  : "No items match your filter."}
              </p>
              <p className="text-[12.5px] max-w-sm">
                {recycleBinItems.length === 0
                  ? "Simulated deleted portfolio items have been cleared. You can restore the demo items anytime from Tools → Reset Demo Items or Properties."
                  : "Clear the Search box to view all Recycle Bin items."}
              </p>
            </div>
          ) : viewMode === "details" ? (
            <table className="w-full text-left border-collapse text-[13px]">
              <thead className="sticky top-0 bg-[#ece9d8] border-b border-[#aca899] text-[#171717] z-10">
                <tr>
                  {(
                    [
                      { field: "name", label: "Name" },
                      { field: "originalLocation", label: "Original Location" },
                      { field: "dateDeleted", label: "Date Deleted" },
                      { field: "type", label: "Type" },
                      { field: "sizeBytes", label: "Size" },
                    ] as { field: SortField; label: string }[]
                  ).map((col) => (
                    <th key={col.field} className="border-r border-[#d4d0c8] last:border-r-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleSort(col.field);
                        }}
                        className="w-full px-3 py-1.5 flex items-center justify-between gap-1 font-semibold hover:bg-[#e0dcd0] cursor-pointer"
                      >
                        <span>{col.label}</span>
                        {sortField === col.field &&
                          (sortDir === "asc" ? (
                            <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                          ))}
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredAndSorted.map((item) => {
                  const isSelected = activeSelectedIds.includes(item.id);
                  const isCut = cutIds.includes(item.id);
                  return (
                    <tr
                      key={item.id}
                      onClick={(e) => handleSelectItem(item, e)}
                      onDoubleClick={(e) => {
                        e.stopPropagation();
                        setPreviewItem(item);
                      }}
                      onContextMenu={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        if (!activeSelectedIds.includes(item.id)) {
                          setSelectedIds([item.id]);
                        }
                        setItemCtxMenu({ x: e.clientX, y: e.clientY, item });
                      }}
                      className={`border-b border-[#f0ede4] cursor-pointer ${
                        isSelected
                          ? "bg-[#316ac5] text-white"
                          : "hover:bg-[#eef4ff]"
                      } ${isCut ? "opacity-55" : ""}`}
                    >
                      <td className="px-3 py-2 font-medium">
                        <span className="flex items-center gap-2">
                          <FileTypeIcon kind={item.iconKind} />
                          <span className="truncate">{item.name}</span>
                        </span>
                      </td>
                      <td className="px-3 py-2 truncate max-w-[210px]">
                        {item.originalLocation}
                      </td>
                      <td className="px-3 py-2 whitespace-nowrap">
                        {item.dateDeleted}
                      </td>
                      <td className="px-3 py-2 whitespace-nowrap">{item.type}</td>
                      <td className="px-3 py-2 whitespace-nowrap font-mono">
                        {formatBytes(item.sizeBytes)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <div className="p-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {filteredAndSorted.map((item) => {
                const isSelected = activeSelectedIds.includes(item.id);
                const isCut = cutIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={(e) => handleSelectItem(item, e)}
                    onDoubleClick={(e) => {
                      e.stopPropagation();
                      setPreviewItem(item);
                    }}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      if (!activeSelectedIds.includes(item.id)) {
                        setSelectedIds([item.id]);
                      }
                      setItemCtxMenu({ x: e.clientX, y: e.clientY, item });
                    }}
                    className={`p-2.5 rounded-[4px] flex flex-col items-center gap-1.5 text-center cursor-pointer ${
                      isSelected
                        ? "bg-[#316ac5] text-white"
                        : "hover:bg-[#eef4ff] text-[#171717]"
                    } ${isCut ? "opacity-55" : ""}`}
                  >
                    <FileTypeIcon kind={item.iconKind} size="lg" />
                    <span className="text-[12.5px] leading-tight break-all">
                      {item.name}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Toast Notification */}
      {toastMsg && (
        <div
          role="status"
          className="px-3.5 py-1.5 bg-[#ffffe1] border-t border-[#aca899] text-[12.5px] text-[#171717] flex items-center gap-2"
        >
          <Info className="w-4 h-4 text-[#0054e3] shrink-0" aria-hidden="true" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Status Bar */}
      <footer className="xp-statusbar px-3 py-1.5 flex items-center justify-between gap-2">
        <span>
          {recycleBinItems.length} {recycleBinItems.length === 1 ? "object" : "objects"}
          {activeSelectedIds.length > 0
            ? ` (${activeSelectedIds.length} selected)`
            : ""}
        </span>
        <span>{formatBytes(totalSizeBytes)} · My Computer</span>
      </footer>

      {/* Item Right-Click Context Menu */}
      {itemCtxMenu && (
        <div
          role="menu"
          aria-label="Recycle Bin item menu"
          style={{
            left:
              typeof window !== "undefined"
                ? Math.min(itemCtxMenu.x, window.innerWidth - 180)
                : itemCtxMenu.x,
            top:
              typeof window !== "undefined"
                ? Math.min(itemCtxMenu.y, window.innerHeight - 160)
                : itemCtxMenu.y,
          }}
          onClick={(e) => e.stopPropagation()}
          className="fixed z-[9860] w-44 bg-[#ece9d8] border border-[#aca899] shadow-[2px_3px_6px_rgba(0,0,0,0.35),inset_1px_1px_0_#ffffff] py-1 text-[12.5px] text-black"
        >
          <button
            type="button"
            onClick={() => {
              handleRestore(
                activeSelectedIds.length > 0
                  ? activeSelectedIds
                  : [itemCtxMenu.item.id]
              );
              setItemCtxMenu(null);
            }}
            className="w-full px-3 py-1.5 font-bold hover:bg-[#316ac5] hover:text-white text-left cursor-pointer"
          >
            Restore
          </button>
          <button
            type="button"
            onClick={() => {
              const ids =
                activeSelectedIds.length > 0
                  ? activeSelectedIds
                  : [itemCtxMenu.item.id];
              setCutIds(ids);
              showToast(`Marked ${ids.length} item(s) for move.`);
              setItemCtxMenu(null);
            }}
            className="w-full px-3 py-1.5 hover:bg-[#316ac5] hover:text-white text-left cursor-pointer"
          >
            Cut
          </button>
          <button
            type="button"
            onClick={() => {
              const ids =
                activeSelectedIds.length > 0
                  ? activeSelectedIds
                  : [itemCtxMenu.item.id];
              setConfirmState({ kind: "delete", ids });
              setItemCtxMenu(null);
            }}
            className="w-full px-3 py-1.5 hover:bg-[#316ac5] hover:text-white text-left cursor-pointer"
          >
            Delete
          </button>
          <div className="my-1 h-px bg-[#aca899] mx-1" />
          <button
            type="button"
            onClick={() => {
              setPreviewItem(itemCtxMenu.item);
              setItemCtxMenu(null);
            }}
            className="w-full px-3 py-1.5 hover:bg-[#316ac5] hover:text-white text-left cursor-pointer"
          >
            Properties
          </button>
        </div>
      )}

      {/* Confirmation Dialog (Empty / Permanent Delete) */}
      <AnimatePresence>
        {confirmState && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.12 }}
            className="fixed inset-0 z-[9870] bg-[#0a1833]/50 flex items-center justify-center p-4"
            onClick={() => setConfirmState(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Confirm action"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="xp-window w-full max-w-[400px] overflow-hidden"
            >
              <div className="xp-titlebar flex items-center justify-between px-3 py-2">
                <span className="text-[13px] font-bold">
                  {confirmState.kind === "empty"
                    ? "Confirm File Delete"
                    : "Confirm Multiple File Delete"}
                </span>
                <button
                  type="button"
                  onClick={() => setConfirmState(null)}
                  aria-label="Close confirmation"
                  className="w-5 h-5 rounded-[3px] bg-gradient-to-b from-[#f38068] to-[#c7331a] border border-white/60 text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
              <div className="p-4 bg-[#ece9d8] space-y-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle
                    className="w-7 h-7 text-[#d97706] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-[13.5px] leading-relaxed text-[#171717]">
                    {confirmState.kind === "empty"
                      ? `Are you sure you want to permanently remove all ${recycleBinItems.length} simulated items from the Recycle Bin?`
                      : `Are you sure you want to permanently delete ${confirmState.ids.length} selected item(s) from the Recycle Bin?`}
                  </p>
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={handleConfirmAction}
                    className="xp-btn-primary px-4 py-1.5 text-[12.5px] font-bold cursor-pointer"
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmState(null)}
                    className="xp-btn px-4 py-1.5 text-[12.5px] font-semibold cursor-pointer"
                  >
                    No
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Item File Information / Preview Dialog */}
      <AnimatePresence>
        {previewItem && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.12 }}
            className="fixed inset-0 z-[9870] bg-[#0a1833]/50 flex items-center justify-center p-4"
            onClick={() => setPreviewItem(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${previewItem.name} Properties`}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="xp-window w-full max-w-[440px] overflow-hidden"
            >
              <div className="xp-titlebar flex items-center justify-between px-3 py-2">
                <span className="text-[13px] font-bold truncate">
                  {previewItem.name} Properties
                </span>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  aria-label="Close file properties"
                  className="w-5 h-5 rounded-[3px] bg-gradient-to-b from-[#f38068] to-[#c7331a] border border-white/60 text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
              <div className="p-4 bg-[#ece9d8] space-y-3.5 text-[13px]">
                <div className="flex items-center gap-3 pb-2.5 border-b border-[#ccc7b5]">
                  <FileTypeIcon kind={previewItem.iconKind} size="lg" />
                  <div className="min-w-0">
                    <div className="font-bold text-[14.5px] break-all">
                      {previewItem.name}
                    </div>
                    <div className="text-[#5c594e]">{previewItem.type}</div>
                  </div>
                </div>

                <div className="xp-welcome-inset p-3 space-y-1.5">
                  <div>
                    <strong>Original location:</strong>{" "}
                    <span className="break-all">{previewItem.originalLocation}</span>
                  </div>
                  <div>
                    <strong>Date deleted:</strong> {previewItem.dateDeleted}
                  </div>
                  <div>
                    <strong>Size:</strong> {formatBytes(previewItem.sizeBytes)}
                  </div>
                  <p className="pt-1 text-[#2b2a27]">{previewItem.description}</p>
                  {previewItem.previewNote && (
                    <p className="pt-1 font-mono text-[12px] text-[#0054e3]">
                      {previewItem.previewNote}
                    </p>
                  )}
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      handleRestore([previewItem.id]);
                      setPreviewItem(null);
                    }}
                    className="xp-btn-primary px-3.5 py-1.5 text-[12.5px] font-bold cursor-pointer"
                  >
                    Restore
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewItem(null)}
                    className="xp-btn px-3.5 py-1.5 text-[12.5px] font-semibold cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Recycle Bin Properties Dialog */}
      <AnimatePresence>
        {recycleBinPropsOpen && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.12 }}
            className="fixed inset-0 z-[9870] bg-[#0a1833]/50 flex items-center justify-center p-4"
            onClick={() => setRecycleBinPropsOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Recycle Bin Properties"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="xp-window w-full max-w-[430px] overflow-hidden"
            >
              <div className="xp-titlebar flex items-center justify-between px-3 py-2">
                <span className="text-[13px] font-bold">
                  Recycle Bin Properties
                </span>
                <button
                  type="button"
                  onClick={() => setRecycleBinPropsOpen(false)}
                  aria-label="Close Recycle Bin properties"
                  className="w-5 h-5 rounded-[3px] bg-gradient-to-b from-[#f38068] to-[#c7331a] border border-white/60 text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
              <div className="p-4 bg-[#ece9d8] space-y-3.5 text-[13px]">
                <div className="flex items-center gap-3 pb-2.5 border-b border-[#ccc7b5]">
                  <img
                    src="/images/icons/recycle-bin.png"
                    alt=""
                    className="w-10 h-10 object-contain [image-rendering:pixelated]"
                  />
                  <div>
                    <div className="font-bold text-[15px]">Recycle Bin</div>
                    <div className="text-[#5c594e]">SATYA.OS Simulated Storage</div>
                  </div>
                </div>

                <div className="xp-welcome-inset p-3.5 space-y-2">
                  <div>
                    <strong>Items in bin:</strong> {recycleBinItems.length}
                  </div>
                  <div>
                    <strong>Total size:</strong> {formatBytes(totalSizeBytes)}
                  </div>
                  <p className="text-[12.5px] leading-relaxed text-[#2b2a27] pt-1">
                    This is a simulated Windows XP portfolio environment stored
                    locally in your browser (localStorage). It never reads,
                    recovers, or deletes files on your real computer.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      resetRecycleBinDemo();
                      showToast("Demo Recycle Bin items restored.");
                    }}
                    className="xp-btn px-3 py-1.5 text-[12px] font-semibold cursor-pointer"
                  >
                    Reset Demo Items
                  </button>
                  <button
                    type="button"
                    onClick={() => setRecycleBinPropsOpen(false)}
                    className="xp-btn-primary px-4 py-1.5 text-[12.5px] font-bold cursor-pointer"
                  >
                    OK
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Help Dialog */}
      <AnimatePresence>
        {helpOpen && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.12 }}
            className="fixed inset-0 z-[9870] bg-[#0a1833]/50 flex items-center justify-center p-4"
            onClick={() => setHelpOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="About Simulated Recycle Bin"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="xp-window w-full max-w-[380px] overflow-hidden"
            >
              <div className="xp-titlebar flex items-center justify-between px-3 py-2">
                <span className="text-[13px] font-bold">Help — Recycle Bin</span>
                <button
                  type="button"
                  onClick={() => setHelpOpen(false)}
                  aria-label="Close help"
                  className="w-5 h-5 rounded-[3px] bg-gradient-to-b from-[#f38068] to-[#c7331a] border border-white/60 text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
              <div className="p-4 bg-[#ece9d8] space-y-3 text-[13px]">
                <p>
                  Use <strong>Ctrl+Click</strong> or <strong>Shift+Click</strong> to
                  select multiple items, <strong>Ctrl+A</strong> to select all,{" "}
                  <strong>Delete</strong> to remove selected items, and{" "}
                  <strong>Double-Click</strong> to inspect item details.
                </p>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setHelpOpen(false)}
                    className="xp-btn-primary px-4 py-1.5 text-[12.5px] font-bold cursor-pointer"
                  >
                    OK
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
