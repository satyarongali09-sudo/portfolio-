import type { AppId } from "@/components/desktop/types";

export type RecycleBinIconKind = "css" | "json" | "txt" | "tsx" | "md";

export interface RecycleBinItem {
  id: string;
  name: string;
  type: string;
  originalLocation: string;
  dateDeleted: string;
  sizeBytes: number;
  iconKind: RecycleBinIconKind;
  description: string;
  previewNote?: string;
  restoreTargetApp?: AppId;
}

export const RECYCLE_BIN_STORAGE_KEY = "satya_os_recycle_bin_v1";

export const INITIAL_RECYCLE_BIN_ITEMS: RecycleBinItem[] = [
  {
    id: "rb-purple-gradient",
    name: "generic-purple-ai-gradient.css",
    type: "CSS Stylesheet",
    originalLocation: "C:\\Users\\Satya\\Portfolio\\Styles",
    dateDeleted: "2026-12-26 19:15",
    sizeBytes: 4096,
    iconKind: "css",
    description:
      "Retired generic template gradient stylesheet replaced by Windows XP Luna tokens and editorial paper tones.",
    previewNote:
      "Archived CSS experiment: replaced neon purple/pink hero gradients with authentic XP Luna chrome.",
    restoreTargetApp: "experiments",
  },
  {
    id: "rb-skill-bars",
    name: "fake-skill-percentage-bars.json",
    type: "JSON Configuration",
    originalLocation: "C:\\Users\\Satya\\Portfolio\\Skills",
    dateDeleted: "2026-12-26 20:05",
    sizeBytes: 2048,
    iconKind: "json",
    description:
      "Retired UI draft that used arbitrary percentage bars instead of real project-backed skills evidence.",
    restoreTargetApp: "skills",
  },
  {
    id: "rb-scrapbook-draft",
    name: "scrapbook-collage-draft.tsx",
    type: "TypeScript JSX Component",
    originalLocation: "C:\\Users\\Satya\\Portfolio\\About",
    dateDeleted: "2026-12-27 14:22",
    sizeBytes: 14336,
    iconKind: "tsx",
    description:
      "Previous multi-photo scrapbook collage layout for About Me, replaced by the single-portrait XP folder explorer.",
    restoreTargetApp: "about",
  },
  {
    id: "rb-autoplay-audio",
    name: "autoplay-welcome-audio.txt",
    type: "Text Document",
    originalLocation: "C:\\Users\\Satya\\Portfolio\\Welcome",
    dateDeleted: "2026-12-27 18:10",
    sizeBytes: 3072,
    iconKind: "txt",
    description:
      "Notes from an early welcome audio experiment. Removed so interface sounds stay optional and muted by default.",
    restoreTargetApp: "welcome",
  },
  {
    id: "rb-glass-card",
    name: "glassmorphism-hero-card.tsx",
    type: "TypeScript JSX Component",
    originalLocation: "C:\\Users\\Satya\\Portfolio\\Experiments",
    dateDeleted: "2026-12-28 11:30",
    sizeBytes: 9216,
    iconKind: "tsx",
    description:
      "Unused frosted-glass card prototype archived in favor of classic Windows XP bevels and structured typography.",
    restoreTargetApp: "experiments",
  },
  {
    id: "rb-arch-notes",
    name: "old-portfolio-notes-v1.md",
    type: "Markdown Document",
    originalLocation: "C:\\Users\\Satya\\Portfolio\\Docs",
    dateDeleted: "2026-12-29 16:45",
    sizeBytes: 6144,
    iconKind: "md",
    description:
      "Early planning notes from the first SATYA.OS layout iteration before introducing the Desktop & Case Study structure.",
    restoreTargetApp: "projects",
  },
];

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = Math.round(bytes / 1024);
  return `${kb} KB`;
}

export function loadRecycleBinItems(): RecycleBinItem[] {
  if (typeof window === "undefined") return INITIAL_RECYCLE_BIN_ITEMS;
  try {
    const raw = window.localStorage.getItem(RECYCLE_BIN_STORAGE_KEY);
    if (raw === null) return INITIAL_RECYCLE_BIN_ITEMS;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return INITIAL_RECYCLE_BIN_ITEMS;
    const valid = parsed.filter(
      (item): item is RecycleBinItem =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as RecycleBinItem).id === "string" &&
        typeof (item as RecycleBinItem).name === "string" &&
        typeof (item as RecycleBinItem).type === "string" &&
        typeof (item as RecycleBinItem).originalLocation === "string" &&
        typeof (item as RecycleBinItem).dateDeleted === "string" &&
        typeof (item as RecycleBinItem).sizeBytes === "number" &&
        typeof (item as RecycleBinItem).description === "string"
    );
    return valid;
  } catch {
    return INITIAL_RECYCLE_BIN_ITEMS;
  }
}

export function saveRecycleBinItems(items: RecycleBinItem[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(RECYCLE_BIN_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota / privacy-mode errors safely
  }
}
