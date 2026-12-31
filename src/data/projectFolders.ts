import { PROJECTS, type Project } from "./projects";

export type ProjectFolderId = "root" | "featured" | "ai" | "web" | "creative";

export interface ProjectFolderSpec {
  id: Exclude<ProjectFolderId, "root">;
  name: string;
  description: string;
  slugs: string[];
}

export const PROJECT_FOLDERS: ProjectFolderSpec[] = [
  {
    id: "featured",
    name: "Featured Projects",
    description: "Four major product-focused builds prioritized by scope and depth.",
    slugs: ["tapmenu", "schoolride", "dayslip", "truelabel"],
  },
  {
    id: "ai",
    name: "AI & Intelligent Systems",
    description: "Agentic orchestration prototypes, desktop assistants, and computer vision.",
    slugs: ["unified-ai-orchestrator", "friday", "hand-cricket"],
  },
  {
    id: "web",
    name: "Web Applications",
    description: "Interactive full-stack web products and semantic discovery apps.",
    slugs: ["moviegoblin"],
  },
  {
    id: "creative",
    name: "Creative Experiments",
    description: "Motion-choreographed storytelling, WebGL 3D studies, and interactive timelines.",
    slugs: ["fight-club", "generative-art", "mcu-timeline"],
  },
];

export interface ExplorerMetadata {
  typeLabel: string;
  dateModified: string;
  sizeBytes: number;
  sizeLabel: string;
}

const EXPLORER_META: Record<string, ExplorerMetadata> = {
  tapmenu: {
    typeLabel: "Product Platform",
    dateModified: "2026-12-27",
    sizeBytes: 428 * 1024,
    sizeLabel: "428 KB",
  },
  schoolride: {
    typeLabel: "Mobile & GIS Prototype",
    dateModified: "2026-12-25",
    sizeBytes: 364 * 1024,
    sizeLabel: "364 KB",
  },
  dayslip: {
    typeLabel: "Web + Desktop App",
    dateModified: "2026-12-27",
    sizeBytes: 392 * 1024,
    sizeLabel: "392 KB",
  },
  truelabel: {
    typeLabel: "Web Application",
    dateModified: "2026-12-24",
    sizeBytes: 215 * 1024,
    sizeLabel: "215 KB",
  },
  "unified-ai-orchestrator": {
    typeLabel: "Agentic AI Prototype",
    dateModified: "2026-12-22",
    sizeBytes: 284 * 1024,
    sizeLabel: "284 KB",
  },
  friday: {
    typeLabel: "Desktop Assistant",
    dateModified: "2026-12-18",
    sizeBytes: 196 * 1024,
    sizeLabel: "196 KB",
  },
  "hand-cricket": {
    typeLabel: "Computer Vision Game",
    dateModified: "2026-12-20",
    sizeBytes: 148 * 1024,
    sizeLabel: "148 KB",
  },
  moviegoblin: {
    typeLabel: "Web Application",
    dateModified: "2026-12-21",
    sizeBytes: 182 * 1024,
    sizeLabel: "182 KB",
  },
  "fight-club": {
    typeLabel: "Creative Web Page",
    dateModified: "2026-12-15",
    sizeBytes: 164 * 1024,
    sizeLabel: "164 KB",
  },
  "generative-art": {
    typeLabel: "3D / WebGL Study",
    dateModified: "2026-12-12",
    sizeBytes: 210 * 1024,
    sizeLabel: "210 KB",
  },
  "mcu-timeline": {
    typeLabel: "Interactive Timeline",
    dateModified: "2026-12-10",
    sizeBytes: 124 * 1024,
    sizeLabel: "124 KB",
  },
};

export function getExplorerMeta(slug: string): ExplorerMetadata {
  return (
    EXPLORER_META[slug] ?? {
      typeLabel: "Project Folder",
      dateModified: "2026-12-20",
      sizeBytes: 128 * 1024,
      sizeLabel: "128 KB",
    }
  );
}

export function getFolderForProject(slug: string): ProjectFolderSpec {
  return (
    PROJECT_FOLDERS.find((f) => f.slugs.includes(slug)) ?? PROJECT_FOLDERS[0]
  );
}

export function getProjectsInFolder(folderId: ProjectFolderId): Project[] {
  if (folderId === "root") return PROJECTS;
  const spec = PROJECT_FOLDERS.find((f) => f.id === folderId);
  if (!spec) return [];
  return spec.slugs
    .map((slug) => PROJECTS.find((p) => p.slug === slug))
    .filter((p): p is Project => Boolean(p));
}
