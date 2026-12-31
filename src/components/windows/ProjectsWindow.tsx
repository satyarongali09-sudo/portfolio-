"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Folder,
  FolderOpen,
  Github,
  HardDrive,
  Image as ImageIcon,
  Info,
  LayoutGrid,
  List,
  Monitor,
  Network,
  Search,
  TableProperties,
  X,
} from "lucide-react";
import { PROJECTS, type Project } from "@/data/projects";
import {
  getExplorerMeta,
  getFolderForProject,
  getProjectsInFolder,
  PROJECT_FOLDERS,
  type ProjectFolderId,
} from "@/data/projectFolders";
import { StatusBadge } from "../shared/StatusBadge";
import { useWindowManager } from "../desktop/WindowManagerContext";

type ViewMode = "details" | "icons" | "list" | "thumbnails";
type SortField = "name" | "type" | "dateModified" | "sizeBytes" | "status";
type SortDir = "asc" | "desc";
type MenuKey = "file" | "edit" | "view" | "favorites" | "tools" | "help";

export function ProjectsWindow() {
  const { openApp, openProjectCaseStudy, minimizeAll, closeWindow } =
    useWindowManager();
  const prefersReducedMotion = useReducedMotion();

  // Section 11: Make Featured Projects the first folder visitors encounter
  const [history, setHistory] = useState<ProjectFolderId[]>(["featured"]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const currentFolder = history[historyIndex];

  const [viewMode, setViewMode] = useState<ViewMode>("details");
  const [sortField, setSortField] = useState<SortField>("name");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [showSidebar, setShowSidebar] = useState(true);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);
  const [lastAnchorSlug, setLastAnchorSlug] = useState<string | null>(null);
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [ctxMenu, setCtxMenu] = useState<{
    x: number;
    y: number;
    project: Project;
  } | null>(null);
  const [propsProject, setPropsProject] = useState<Project | null>(null);
  const [helpOpen, setHelpOpen] = useState(false);

  const navigateTo = (folderId: ProjectFolderId) => {
    if (folderId === currentFolder) return;
    const nextHistory = [...history.slice(0, historyIndex + 1), folderId];
    setHistory(nextHistory);
    setHistoryIndex(nextHistory.length - 1);
    setSelectedSlugs([]);
    setLastAnchorSlug(null);
  };

  const canGoBack = historyIndex > 0;
  const canGoForward = historyIndex < history.length - 1;
  const canGoUp = currentFolder !== "root";

  const currentFolderSpec = PROJECT_FOLDERS.find((f) => f.id === currentFolder);
  const addressPath =
    currentFolder === "root"
      ? "C:\\Users\\Satya\\Projects"
      : `C:\\Users\\Satya\\Projects\\${currentFolderSpec?.name ?? ""}`;

  const visibleProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const base = q
      ? PROJECTS.filter((p) => {
          const folderName = getFolderForProject(p.slug).name.toLowerCase();
          return (
            p.title.toLowerCase().includes(q) ||
            p.shortTitle.toLowerCase().includes(q) ||
            p.summary.toLowerCase().includes(q) ||
            p.tagline.toLowerCase().includes(q) ||
            folderName.includes(q) ||
            p.technologies.some((t) => t.toLowerCase().includes(q)) ||
            p.features.some((f) => f.toLowerCase().includes(q))
          );
        })
      : currentFolder === "root"
        ? []
        : getProjectsInFolder(currentFolder);

    if (currentFolder === "featured" && !q && sortField === "name" && sortDir === "asc") {
      // Preserve explicit priority order: TapMenu, SchoolRide, DaySlip, TrueLabel
      return base;
    }

    return [...base].sort((a, b) => {
      const metaA = getExplorerMeta(a.slug);
      const metaB = getExplorerMeta(b.slug);
      let cmp = 0;
      switch (sortField) {
        case "type":
          cmp = metaA.typeLabel.localeCompare(metaB.typeLabel);
          break;
        case "dateModified":
          cmp = metaA.dateModified.localeCompare(metaB.dateModified);
          break;
        case "sizeBytes":
          cmp = metaA.sizeBytes - metaB.sizeBytes;
          break;
        case "status":
          cmp = (a.statuses[0] ?? "").localeCompare(b.statuses[0] ?? "");
          break;
        case "name":
        default:
          cmp = a.shortTitle.localeCompare(b.shortTitle);
          break;
      }
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [currentFolder, searchQuery, sortDir, sortField]);

  const selectedProjects = useMemo(
    () => PROJECTS.filter((p) => selectedSlugs.includes(p.slug)),
    [selectedSlugs]
  );

  const primarySelected =
    selectedProjects.length === 1 ? selectedProjects[0] : null;

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  };

  const handleSelectProject = (
    project: Project,
    e: React.MouseEvent | React.KeyboardEvent
  ) => {
    e.stopPropagation();
    setCtxMenu(null);
    setOpenMenu(null);

    if (e.shiftKey && lastAnchorSlug) {
      const idxA = visibleProjects.findIndex((p) => p.slug === lastAnchorSlug);
      const idxB = visibleProjects.findIndex((p) => p.slug === project.slug);
      if (idxA !== -1 && idxB !== -1) {
        const [start, end] = idxA < idxB ? [idxA, idxB] : [idxB, idxA];
        setSelectedSlugs(visibleProjects.slice(start, end + 1).map((p) => p.slug));
        return;
      }
    }

    if (e.ctrlKey || e.metaKey) {
      setSelectedSlugs((prev) =>
        prev.includes(project.slug)
          ? prev.filter((s) => s !== project.slug)
          : [...prev, project.slug]
      );
      setLastAnchorSlug(project.slug);
      return;
    }

    setSelectedSlugs([project.slug]);
    setLastAnchorSlug(project.slug);
  };

  useEffect(() => {
    const closeMenus = () => {
      setOpenMenu(null);
      setCtxMenu(null);
    };
    window.addEventListener("click", closeMenus);
    return () => window.removeEventListener("click", closeMenus);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).tagName === "INPUT") return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "a") {
      e.preventDefault();
      setSelectedSlugs(visibleProjects.map((p) => p.slug));
      return;
    }
    if (e.key === "Escape") {
      if (propsProject) {
        setPropsProject(null);
      } else if (helpOpen) {
        setHelpOpen(false);
      } else {
        setSelectedSlugs([]);
        setOpenMenu(null);
        setCtxMenu(null);
      }
      return;
    }
    if (e.key === "Enter" && primarySelected) {
      e.preventDefault();
      openProjectCaseStudy(primarySelected.slug);
    }
  };

  const viewModeLabels: { id: ViewMode; label: string }[] = [
    { id: "details", label: "Details" },
    { id: "icons", label: "Icons" },
    { id: "list", label: "List" },
    { id: "thumbnails", label: "Thumbnails" },
  ];

  const cycleViewMode = () => {
    const idx = viewModeLabels.findIndex((v) => v.id === viewMode);
    setViewMode(viewModeLabels[(idx + 1) % viewModeLabels.length].id);
  };

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onClick={() => {
        setOpenMenu(null);
        setCtxMenu(null);
      }}
      className="relative min-h-full bg-[#ece9d8] text-[#171717] flex flex-col font-sans select-none focus:outline-none"
    >
      {/* MENU BAR */}
      <div
        role="menubar"
        aria-label="Projects Explorer menu bar"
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
                className="absolute left-0 top-full mt-0.5 w-56 bg-[#ece9d8] border border-[#aca899] shadow-[2px_3px_8px_rgba(0,0,0,0.3)] py-1 text-[12.5px] z-50"
              >
                {m.key === "file" && (
                  <>
                    <button
                      type="button"
                      disabled={!primarySelected}
                      onClick={() => {
                        if (primarySelected) {
                          openProjectCaseStudy(primarySelected.slug);
                        }
                        setOpenMenu(null);
                      }}
                      className="w-full px-3 py-1.5 text-left hover:bg-[#316ac5] hover:text-white disabled:opacity-45 cursor-pointer"
                    >
                      Open Project Details
                    </button>
                    <button
                      type="button"
                      disabled={!primarySelected}
                      onClick={() => {
                        if (primarySelected) {
                          setPropsProject(primarySelected);
                        }
                        setOpenMenu(null);
                      }}
                      className="w-full px-3 py-1.5 text-left hover:bg-[#316ac5] hover:text-white disabled:opacity-45 cursor-pointer"
                    >
                      Properties
                    </button>
                    <div className="my-1 h-px bg-[#aca899] mx-1" />
                    <button
                      type="button"
                      onClick={() => {
                        closeWindow("win-projects");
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
                        setSelectedSlugs(visibleProjects.map((p) => p.slug));
                        setOpenMenu(null);
                      }}
                      className="w-full px-3 py-1.5 text-left hover:bg-[#316ac5] hover:text-white cursor-pointer"
                    >
                      Select All (Ctrl+A)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedSlugs([]);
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
                    {viewModeLabels.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => {
                          setViewMode(v.id);
                          setOpenMenu(null);
                        }}
                        className="w-full px-3 py-1.5 text-left hover:bg-[#316ac5] hover:text-white cursor-pointer"
                      >
                        {viewMode === v.id ? "✓ " : "   "}
                        {v.label}
                      </button>
                    ))}
                    <div className="my-1 h-px bg-[#aca899] mx-1" />
                    <button
                      type="button"
                      onClick={() => {
                        setShowSidebar((v) => !v);
                        setOpenMenu(null);
                      }}
                      className="w-full px-3 py-1.5 text-left hover:bg-[#316ac5] hover:text-white cursor-pointer"
                    >
                      {showSidebar ? "✓ " : "   "}Explorer Sidebar
                    </button>
                  </>
                )}

                {m.key === "favorites" && (
                  <>
                    {PROJECT_FOLDERS.map((folder) => (
                      <button
                        key={folder.id}
                        type="button"
                        onClick={() => {
                          setSearchQuery("");
                          navigateTo(folder.id);
                          setOpenMenu(null);
                        }}
                        className="w-full px-3 py-1.5 text-left hover:bg-[#316ac5] hover:text-white cursor-pointer"
                      >
                        {folder.name}
                      </button>
                    ))}
                  </>
                )}

                {m.key === "tools" && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        openApp("terminal");
                        setOpenMenu(null);
                      }}
                      className="w-full px-3 py-1.5 text-left hover:bg-[#316ac5] hover:text-white cursor-pointer"
                    >
                      Open Terminal (Project CLI)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowSearch(true);
                        setOpenMenu(null);
                      }}
                      className="w-full px-3 py-1.5 text-left hover:bg-[#316ac5] hover:text-white cursor-pointer"
                    >
                      Search Projects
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
                    About Projects Explorer
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* TOOLBAR */}
      <div className="flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 bg-[#ece9d8] border-b border-[#aca899] text-[12.5px]">
        <button
          type="button"
          disabled={!canGoBack}
          onClick={() => {
            if (canGoBack) {
              setHistoryIndex((i) => i - 1);
              setSelectedSlugs([]);
            }
          }}
          className="xp-btn inline-flex items-center gap-1 px-2 py-1 disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-[#3c8c3c]" aria-hidden="true" />
          <span>Back</span>
        </button>
        <button
          type="button"
          disabled={!canGoForward}
          onClick={() => {
            if (canGoForward) {
              setHistoryIndex((i) => i + 1);
              setSelectedSlugs([]);
            }
          }}
          aria-label="Forward"
          className="xp-btn inline-flex items-center gap-1 px-2 py-1 disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
        >
          <ArrowRight className="w-3.5 h-3.5 text-[#3c8c3c]" aria-hidden="true" />
        </button>
        <button
          type="button"
          disabled={!canGoUp}
          onClick={() => {
            setSearchQuery("");
            navigateTo("root");
          }}
          className="xp-btn inline-flex items-center gap-1 px-2 py-1 disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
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
          onClick={() => setShowSidebar((v) => !v)}
          className={`xp-btn inline-flex items-center gap-1.5 px-2.5 py-1 cursor-pointer ${
            showSidebar ? "!bg-[#d6e4f7] !border-[#316ac5]" : ""
          }`}
        >
          <FolderOpen className="w-3.5 h-3.5 text-[#d19a22]" aria-hidden="true" />
          <span>Folders</span>
        </button>

        <button
          type="button"
          onClick={cycleViewMode}
          className="xp-btn inline-flex items-center gap-1.5 px-2.5 py-1 cursor-pointer"
        >
          {viewMode === "details" && (
            <TableProperties className="w-3.5 h-3.5 text-[#0054e3]" aria-hidden="true" />
          )}
          {viewMode === "icons" && (
            <LayoutGrid className="w-3.5 h-3.5 text-[#0054e3]" aria-hidden="true" />
          )}
          {viewMode === "list" && (
            <List className="w-3.5 h-3.5 text-[#0054e3]" aria-hidden="true" />
          )}
          {viewMode === "thumbnails" && (
            <ImageIcon className="w-3.5 h-3.5 text-[#0054e3]" aria-hidden="true" />
          )}
          <span>
            Views ({viewMode.charAt(0).toUpperCase() + viewMode.slice(1)})
          </span>
        </button>
      </div>

      {/* ADDRESS BAR */}
      <div className="flex flex-wrap items-center gap-2 px-3 py-1.5 bg-[#ece9d8] border-b border-[#aca899] text-[12.5px]">
        <span className="text-[#5c594e]">Address</span>
        <div className="flex-1 min-w-[200px] flex items-center gap-2 bg-white border border-[#7f9db9] px-2.5 py-1 font-mono text-[12.5px]">
          <FolderOpen className="w-4 h-4 text-[#d19a22] shrink-0" aria-hidden="true" />
          <span className="truncate">{addressPath}</span>
        </div>
        {showSearch && (
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search name, tech, features..."
            aria-label="Search projects"
            className="w-60 bg-white border border-[#7f9db9] px-2.5 py-1 text-[12.5px] focus:outline-2 focus:outline-[#0054e3]"
          />
        )}
      </div>

      {/* MAIN EXPLORER SPLIT */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-[245px_1fr] min-h-0">
        {/* LEFT SIDEBAR */}
        {showSidebar && (
          <aside
            aria-label="Projects Explorer sidebar"
            className="p-3 space-y-3 border-b md:border-b-0 md:border-r border-[#93b0e2]"
            style={{
              background: "linear-gradient(180deg, #7ba2e7 0%, #6385d6 100%)",
            }}
          >
            {/* PROJECT TASKS */}
            <section className="rounded-t-[5px] overflow-hidden border border-white/60 bg-[#d6dff7]">
              <div className="px-3 py-1.5 text-[12px] font-bold text-[#0a246a] bg-gradient-to-r from-white to-[#c6d5f7]">
                Project Tasks
              </div>
              <div className="p-2.5 space-y-1.5 text-[12.5px]">
                <button
                  type="button"
                  disabled={!primarySelected}
                  onClick={() => {
                    if (primarySelected) openProjectCaseStudy(primarySelected.slug);
                  }}
                  className="w-full flex items-center gap-2 text-left text-[#0a246a] hover:underline disabled:opacity-45 disabled:no-underline cursor-pointer disabled:cursor-not-allowed"
                >
                  <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>View project details</span>
                </button>

                {primarySelected?.liveUrl ? (
                  <a
                    href={primarySelected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center gap-2 text-left text-[#0a246a] hover:underline"
                  >
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Open project demo</span>
                  </a>
                ) : (
                  <span className="w-full flex items-center gap-2 text-left text-[#0a246a] opacity-45">
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Open project demo</span>
                  </span>
                )}

                {primarySelected?.repoUrl ? (
                  <a
                    href={primarySelected.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center gap-2 text-left text-[#0a246a] hover:underline"
                  >
                    <Github className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Visit GitHub repository</span>
                  </a>
                ) : (
                  <span className="w-full flex items-center gap-2 text-left text-[#0a246a] opacity-45">
                    <Github className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Visit GitHub repository</span>
                  </span>
                )}
              </div>
            </section>

            {/* DIRECTORY FOLDERS */}
            <section className="rounded-t-[5px] overflow-hidden border border-white/60 bg-[#d6dff7]">
              <div className="px-3 py-1.5 text-[12px] font-bold text-[#0a246a] bg-gradient-to-r from-white to-[#c6d5f7]">
                Project Folders
              </div>
              <div className="p-2 space-y-1 text-[12.5px]">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    navigateTo("root");
                  }}
                  className={`w-full flex items-center gap-2 px-2 py-1 rounded-[3px] text-left cursor-pointer ${
                    currentFolder === "root" && !searchQuery
                      ? "bg-[#316ac5] text-white font-semibold"
                      : "text-[#0a246a] hover:bg-white/60"
                  }`}
                >
                  <Folder className="w-3.5 h-3.5 shrink-0 text-[#d19a22]" aria-hidden="true" />
                  <span>All Folders (4)</span>
                </button>
                {PROJECT_FOLDERS.map((folder) => {
                  const active = currentFolder === folder.id && !searchQuery;
                  return (
                    <button
                      key={folder.id}
                      type="button"
                      onClick={() => {
                        setSearchQuery("");
                        navigateTo(folder.id);
                      }}
                      className={`w-full flex items-center justify-between gap-1.5 px-2 py-1 rounded-[3px] text-left cursor-pointer ${
                        active
                          ? "bg-[#316ac5] text-white font-semibold"
                          : "text-[#0a246a] hover:bg-white/60"
                      }`}
                    >
                      <span className="flex items-center gap-1.5 min-w-0">
                        <FolderOpen
                          className="w-3.5 h-3.5 shrink-0 text-[#d19a22]"
                          aria-hidden="true"
                        />
                        <span className="truncate">{folder.name}</span>
                      </span>
                      <span className="font-mono text-[11px] opacity-80">
                        {folder.slugs.length}
                      </span>
                    </button>
                  );
                })}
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
                  onClick={() => navigateTo("root")}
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

            {/* PROJECT INFORMATION */}
            <section className="rounded-t-[5px] overflow-hidden border border-white/60 bg-[#d6dff7]">
              <div className="px-3 py-1.5 text-[12px] font-bold text-[#0a246a] bg-gradient-to-r from-white to-[#c6d5f7]">
                Project Information
              </div>
              <div className="p-2.5 text-[12px] text-[#1f2937] space-y-1">
                <div>
                  <strong>Total projects:</strong> {PROJECTS.length}
                </div>
                <div>
                  <strong>Major projects:</strong> 4
                </div>
                <div>
                  <strong>Categories:</strong> {PROJECT_FOLDERS.length}
                </div>
                <div className="pt-1 border-t border-[#b4c4eb]">
                  <strong>Selected:</strong>{" "}
                  {primarySelected
                    ? primarySelected.shortTitle
                    : selectedProjects.length > 1
                      ? `${selectedProjects.length} projects`
                      : "None"}
                </div>
              </div>
            </section>
          </aside>
        )}

        {/* RIGHT CONTENT AREA */}
        <div
          onClick={() => setSelectedSlugs([])}
          className={`bg-white flex-1 overflow-auto min-h-[300px] ${
            !showSidebar ? "md:col-span-2" : ""
          }`}
        >
          {/* Root Directory View (4 Category Folders) */}
          {currentFolder === "root" && !searchQuery.trim() ? (
            <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {PROJECT_FOLDERS.map((folder) => (
                <button
                  key={folder.id}
                  type="button"
                  onDoubleClick={() => navigateTo(folder.id)}
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateTo(folder.id);
                  }}
                  className="p-4 bg-[#fbfaf6] hover:bg-[#eef4ff] border border-[#ccc7b5] hover:border-[#316ac5] rounded-[4px] flex items-start gap-3.5 text-left cursor-pointer"
                >
                  <FolderOpen
                    className="w-9 h-9 text-[#d19a22] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <div className="font-display font-bold text-[15px] text-[#171717]">
                      {folder.name}
                    </div>
                    <p className="text-[12.5px] text-[#4a473d] mt-0.5 leading-snug">
                      {folder.description}
                    </p>
                    <span className="inline-block mt-1.5 font-mono text-[11px] font-semibold text-[#0054e3]">
                      {folder.slugs.length}{" "}
                      {folder.slugs.length === 1 ? "project" : "projects"} →
                    </span>
                  </div>
                </button>
              ))}
            </div>
          ) : visibleProjects.length === 0 ? (
            <div className="h-full min-h-[260px] flex flex-col items-center justify-center p-6 text-center space-y-2 text-[#5c594e]">
              <p className="text-[15px] font-semibold text-[#171717]">
                No projects match &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="text-[13px]">
                Try searching for a technology (Next.js, MediaPipe, LangGraph), category,
                or project name.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="xp-btn px-3 py-1.5 text-[12px] font-semibold cursor-pointer"
              >
                Clear Search
              </button>
            </div>
          ) : viewMode === "details" ? (
            <table className="w-full text-left border-collapse text-[13px]">
              <thead className="sticky top-0 bg-[#ece9d8] border-b border-[#aca899] text-[#171717] z-10">
                <tr>
                  {(
                    [
                      { field: "name", label: "Name" },
                      { field: "type", label: "Type" },
                      { field: "dateModified", label: "Date Modified" },
                      { field: "sizeBytes", label: "Size" },
                      { field: "status", label: "Status" },
                    ] as { field: SortField; label: string }[]
                  ).map((col) => (
                    <th
                      key={col.field}
                      className="border-r border-[#d4d0c8] last:border-r-0"
                    >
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
                {visibleProjects.map((project) => {
                  const meta = getExplorerMeta(project.slug);
                  const isSelected = selectedSlugs.includes(project.slug);
                  return (
                    <tr
                      key={project.slug}
                      onClick={(e) => handleSelectProject(project, e)}
                      onDoubleClick={(e) => {
                        e.stopPropagation();
                        openProjectCaseStudy(project.slug);
                      }}
                      onContextMenu={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        if (!selectedSlugs.includes(project.slug)) {
                          setSelectedSlugs([project.slug]);
                        }
                        setCtxMenu({ x: e.clientX, y: e.clientY, project });
                      }}
                      className={`border-b border-[#f0ede4] cursor-pointer ${
                        isSelected
                          ? "bg-[#316ac5] text-white"
                          : "hover:bg-[#eef4ff]"
                      }`}
                    >
                      <td className="px-3 py-2.5 font-semibold">
                        <span className="flex items-center gap-2">
                          <Folder
                            className={`w-4 h-4 shrink-0 ${
                              isSelected ? "text-[#ffd479]" : "text-[#d19a22]"
                            }`}
                            aria-hidden="true"
                          />
                          <span>{project.shortTitle}</span>
                        </span>
                      </td>
                      <td className="px-3 py-2.5 whitespace-nowrap">
                        {meta.typeLabel}
                      </td>
                      <td className="px-3 py-2.5 whitespace-nowrap font-mono text-[12px]">
                        {meta.dateModified}
                      </td>
                      <td className="px-3 py-2.5 whitespace-nowrap font-mono text-[12px]">
                        {meta.sizeLabel}
                      </td>
                      <td className="px-3 py-2.5 whitespace-nowrap">
                        <span
                          className={`px-2 py-0.5 rounded-[2px] font-mono text-[11px] font-bold ${
                            isSelected
                              ? "bg-white/20 text-white"
                              : "bg-[#eef4ff] text-[#193d94] border border-[#b7ccf5]"
                          }`}
                        >
                          {project.statuses[0]}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : viewMode === "icons" ? (
            <div className="p-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
              {visibleProjects.map((project) => {
                const isSelected = selectedSlugs.includes(project.slug);
                return (
                  <button
                    key={project.slug}
                    type="button"
                    onClick={(e) => handleSelectProject(project, e)}
                    onDoubleClick={(e) => {
                      e.stopPropagation();
                      openProjectCaseStudy(project.slug);
                    }}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setSelectedSlugs([project.slug]);
                      setCtxMenu({ x: e.clientX, y: e.clientY, project });
                    }}
                    className={`p-3 rounded-[4px] flex flex-col items-center gap-2 text-center cursor-pointer ${
                      isSelected
                        ? "bg-[#316ac5] text-white"
                        : "hover:bg-[#eef4ff] text-[#171717]"
                    }`}
                  >
                    <FolderOpen
                      className={`w-10 h-10 ${
                        isSelected ? "text-[#ffd479]" : "text-[#d19a22]"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="text-[13px] font-semibold leading-tight">
                      {project.shortTitle}
                    </span>
                    <span
                      className={`font-mono text-[10.5px] ${
                        isSelected ? "text-white/85" : "text-[#5c594e]"
                      }`}
                    >
                      {project.statuses[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : viewMode === "list" ? (
            <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {visibleProjects.map((project) => {
                const isSelected = selectedSlugs.includes(project.slug);
                return (
                  <button
                    key={project.slug}
                    type="button"
                    onClick={(e) => handleSelectProject(project, e)}
                    onDoubleClick={(e) => {
                      e.stopPropagation();
                      openProjectCaseStudy(project.slug);
                    }}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setSelectedSlugs([project.slug]);
                      setCtxMenu({ x: e.clientX, y: e.clientY, project });
                    }}
                    className={`px-3 py-2 rounded-[3px] flex items-center justify-between gap-2 text-left text-[13px] cursor-pointer ${
                      isSelected
                        ? "bg-[#316ac5] text-white"
                        : "hover:bg-[#eef4ff] text-[#171717]"
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <Folder
                        className={`w-4 h-4 shrink-0 ${
                          isSelected ? "text-[#ffd479]" : "text-[#d19a22]"
                        }`}
                        aria-hidden="true"
                      />
                      <span className="font-semibold truncate">
                        {project.shortTitle}
                      </span>
                    </span>
                    <span className="font-mono text-[11px] opacity-80 shrink-0">
                      {project.statuses[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {visibleProjects.map((project) => {
                const isSelected = selectedSlugs.includes(project.slug);
                return (
                  <button
                    key={project.slug}
                    type="button"
                    onClick={(e) => handleSelectProject(project, e)}
                    onDoubleClick={(e) => {
                      e.stopPropagation();
                      openProjectCaseStudy(project.slug);
                    }}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setSelectedSlugs([project.slug]);
                      setCtxMenu({ x: e.clientX, y: e.clientY, project });
                    }}
                    className={`p-2.5 rounded-[4px] border text-left cursor-pointer space-y-2 ${
                      isSelected
                        ? "bg-[#316ac5] text-white border-[#0a246a]"
                        : "bg-[#fbfaf6] hover:bg-[#eef4ff] border-[#ccc7b5]"
                    }`}
                  >
                    <div className="aspect-[16/9] bg-white border border-[#aca899] overflow-hidden">
                      <img
                        src={project.coverImage}
                        alt={project.shortTitle}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-bold text-[14px] truncate">
                        {project.shortTitle}
                      </span>
                      <span className="font-mono text-[10.5px] opacity-85 shrink-0">
                        {project.statuses[0]}
                      </span>
                    </div>
                    <p
                      className={`text-[12px] line-clamp-2 ${
                        isSelected ? "text-white/90" : "text-[#4a473d]"
                      }`}
                    >
                      {project.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* STATUS BAR */}
      <footer className="xp-statusbar px-3 py-1.5 flex items-center justify-between gap-2">
        <span>
          {currentFolder === "root" && !searchQuery
            ? `${PROJECT_FOLDERS.length} folders · ${PROJECTS.length} total projects`
            : `${visibleProjects.length} ${
                visibleProjects.length === 1 ? "object" : "objects"
              }${
                selectedProjects.length > 0
                  ? ` (${selectedProjects.length} selected)`
                  : ""
              }`}
        </span>
        <span>Double-click a project to view details · My Computer</span>
      </footer>

      {/* RIGHT-CLICK PROJECT CONTEXT MENU */}
      {ctxMenu && (
        <div
          role="menu"
          aria-label="Project context menu"
          style={{
            left:
              typeof window !== "undefined"
                ? Math.min(ctxMenu.x, window.innerWidth - 200)
                : ctxMenu.x,
            top:
              typeof window !== "undefined"
                ? Math.min(ctxMenu.y, window.innerHeight - 210)
                : ctxMenu.y,
          }}
          onClick={(e) => e.stopPropagation()}
          className="fixed z-[9860] w-48 bg-[#ece9d8] border border-[#aca899] shadow-[2px_3px_6px_rgba(0,0,0,0.35),inset_1px_1px_0_#ffffff] py-1 text-[12.5px] text-black"
        >
          <button
            type="button"
            onClick={() => {
              openProjectCaseStudy(ctxMenu.project.slug);
              setCtxMenu(null);
            }}
            className="w-full px-3 py-1.5 font-bold hover:bg-[#316ac5] hover:text-white text-left cursor-pointer"
          >
            Open
          </button>
          <a
            href={`/projects/${ctxMenu.project.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setCtxMenu(null)}
            className="block w-full px-3 py-1.5 hover:bg-[#316ac5] hover:text-white text-left"
          >
            Open in New Window
          </a>
          <button
            type="button"
            onClick={() => {
              openProjectCaseStudy(ctxMenu.project.slug);
              setCtxMenu(null);
            }}
            className="w-full px-3 py-1.5 hover:bg-[#316ac5] hover:text-white text-left cursor-pointer"
          >
            View Details
          </button>
          {ctxMenu.project.liveUrl && (
            <a
              href={ctxMenu.project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setCtxMenu(null)}
              className="block w-full px-3 py-1.5 hover:bg-[#316ac5] hover:text-white text-left"
            >
              Open Live Demo
            </a>
          )}
          {ctxMenu.project.repoUrl && (
            <a
              href={ctxMenu.project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setCtxMenu(null)}
              className="block w-full px-3 py-1.5 hover:bg-[#316ac5] hover:text-white text-left"
            >
              Visit GitHub
            </a>
          )}
          <div className="my-1 h-px bg-[#aca899] mx-1" />
          <button
            type="button"
            onClick={() => {
              setPropsProject(ctxMenu.project);
              setCtxMenu(null);
            }}
            className="w-full px-3 py-1.5 hover:bg-[#316ac5] hover:text-white text-left cursor-pointer"
          >
            Properties
          </button>
        </div>
      )}

      {/* PROJECT PROPERTIES DIALOG */}
      <AnimatePresence>
        {propsProject && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.12 }}
            className="fixed inset-0 z-[9870] bg-[#0a1833]/50 flex items-center justify-center p-4"
            onClick={() => setPropsProject(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${propsProject.shortTitle} Properties`}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="xp-window w-full max-w-[450px] overflow-hidden"
            >
              <div className="xp-titlebar flex items-center justify-between px-3 py-2">
                <span className="text-[13px] font-bold truncate">
                  {propsProject.shortTitle} Properties
                </span>
                <button
                  type="button"
                  onClick={() => setPropsProject(null)}
                  aria-label="Close project properties"
                  className="w-5 h-5 rounded-[3px] bg-gradient-to-b from-[#f38068] to-[#c7331a] border border-white/60 text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
              <div className="p-4 bg-[#ece9d8] space-y-3.5 text-[13px]">
                <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-[#ccc7b5]">
                  <div>
                    <div className="font-display font-bold text-[16px]">
                      {propsProject.title}
                    </div>
                    <div className="text-[#5c594e]">
                      {getFolderForProject(propsProject.slug).name}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1 justify-end">
                    {propsProject.statuses.map((s) => (
                      <StatusBadge key={s} status={s} />
                    ))}
                  </div>
                </div>

                <div className="xp-welcome-inset p-3.5 space-y-1.5">
                  <div>
                    <strong>Technologies:</strong> {propsProject.technologies.length}{" "}
                    ({propsProject.technologies.slice(0, 5).join(", ")}
                    {propsProject.technologies.length > 5 ? "..." : ""})
                  </div>
                  <div>
                    <strong>Available media:</strong>{" "}
                    {propsProject.screenshots.length} screenshot(s)
                    {propsProject.demoVideoUrl ? " · Demo video available" : ""}
                  </div>
                  <div>
                    <strong>Repository:</strong>{" "}
                    {propsProject.repoUrl
                      ? "Public on GitHub"
                      : propsProject.repoPrivate
                        ? "Private repository"
                        : "Local prototype"}
                  </div>
                  <div>
                    <strong>Live deployment:</strong>{" "}
                    {propsProject.liveUrl ? "Available" : "Local prototype only"}
                  </div>
                  <p className="pt-1 text-[#2b2a27] leading-relaxed">
                    {propsProject.summary}
                  </p>
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      openProjectCaseStudy(propsProject.slug);
                      setPropsProject(null);
                    }}
                    className="xp-btn-primary px-3.5 py-1.5 text-[12.5px] font-bold cursor-pointer"
                  >
                    Open Details
                  </button>
                  <button
                    type="button"
                    onClick={() => setPropsProject(null)}
                    className="xp-btn px-3.5 py-1.5 text-[12.5px] font-semibold cursor-pointer"
                  >
                    OK
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HELP DIALOG */}
      <AnimatePresence>
        {helpOpen && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            className="fixed inset-0 z-[9870] bg-[#0a1833]/50 flex items-center justify-center p-4"
            onClick={() => setHelpOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="About Projects Explorer"
              onClick={(e) => e.stopPropagation()}
              className="xp-window w-full max-w-[390px] overflow-hidden"
            >
              <div className="xp-titlebar flex items-center justify-between px-3 py-2">
                <span className="text-[13px] font-bold">
                  Help — Projects Explorer
                </span>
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
                  Double-click any project to open its full engineering case study,
                  right-click for quick actions &amp; Properties, or use{" "}
                  <strong>Views</strong> to switch between Details, Icons, List, and
                  Thumbnails.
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
