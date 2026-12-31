import { PROJECTS, type Project } from "./projects";

export type LabCategoryId =
  | "fullstack"
  | "agentic-ai"
  | "mobile-desktop"
  | "creative"
  | "vision"
  | "experiments";

export interface LabCategorySpec {
  id: LabCategoryId;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  whyExplore: string;
  whatImplemented: string;
  challenges: string;
  accent: "cobalt" | "indigo" | "botanical" | "coral" | "amber" | "ink";
  featured?: boolean;
  slugs: string[];
}

export const LAB_CATEGORIES: LabCategorySpec[] = [
  {
    id: "fullstack",
    number: "01",
    title: "FULL-STACK PRODUCTS",
    subtitle: "From an idea to a working product.",
    description:
      "Building complete applications that connect thoughtful interfaces, backend systems, databases, APIs and real-world workflows.",
    whyExplore:
      "Turning a concept into something usable requires understanding how UI state, APIs, authentication, and databases depend on each other.",
    whatImplemented:
      "QR ordering and billing workflows, habit-tracking sync engines, semantic movie discovery, and food ingredient scanning.",
    challenges:
      "Maintaining multi-tenant authorization boundaries, offline-to-cloud data synchronization, and consistent state across screens.",
    accent: "cobalt",
    slugs: ["tapmenu", "dayslip", "moviegoblin", "truelabel"],
  },
  {
    id: "agentic-ai",
    number: "02",
    title: "AGENTIC AI & INTELLIGENT SYSTEMS",
    subtitle: "Beyond prompts. Exploring systems that can act.",
    description:
      "I'm particularly interested in how AI agents can reason through tasks, use tools, coordinate workflows and execute multi-step operations.",
    whyExplore:
      "Moving beyond single-turn chat prompts toward structured, verifiable, tool-using workflows that can plan, execute, and check results.",
    whatImplemented:
      "Local multi-agent orchestration prototypes using graph-based routing, schema-enforced outputs, retrieval pipelines, and sandboxed desktop assistants.",
    challenges:
      "Keeping agent execution deterministic, validating structured outputs against schemas, and isolating tool execution safely.",
    accent: "indigo",
    featured: true,
    slugs: ["unified-ai-orchestrator", "friday"],
  },
  {
    id: "mobile-desktop",
    number: "03",
    title: "MOBILE & DESKTOP APPLICATIONS",
    subtitle: "Software that goes beyond the browser.",
    description:
      "Exploring how software can work across mobile devices, Windows desktops and different environments.",
    whyExplore:
      "Real-world workflows often happen on phones in transit or in native desktop tools where offline reliability matters.",
    whatImplemented:
      "Cross-platform mobile transit prototypes, Android restaurant POS companions, and Electron/SQLite Windows desktop clients.",
    challenges:
      "Handling intermittent connectivity with local SQLite queues and syncing desktop state cleanly with cloud databases.",
    accent: "botanical",
    slugs: ["schoolride", "tapmenu", "dayslip", "friday"],
  },
  {
    id: "creative",
    number: "04",
    title: "CREATIVE DEVELOPMENT & INTERACTIVE EXPERIENCES",
    subtitle: "Code can be creative too.",
    description:
      "Experimenting with animation, 3D environments, visual storytelling, interactive websites and unconventional user experiences.",
    whyExplore:
      "Software is more memorable when typography, motion choreography, and spatial visuals reinforce the story.",
    whatImplemented:
      "Scroll-choreographed editorial experiences, WebGL/Three.js 3D visual studies, and interactive timeline explorers.",
    challenges:
      "Balancing expressive animation and 3D rendering with smooth frame pacing and reduced-motion accessibility.",
    accent: "coral",
    slugs: ["fight-club", "generative-art", "mcu-timeline"],
  },
  {
    id: "vision",
    number: "05",
    title: "COMPUTER VISION & INTERACTIVE SYSTEMS",
    subtitle: "Making software interact with the real world.",
    description:
      "Exploring camera-based interaction, computer vision, real-time input and systems that respond to human actions.",
    whyExplore:
      "Cameras and vision models turn physical gestures and packaging labels into immediate, natural software inputs.",
    whatImplemented:
      "Real-time browser webcam hand-landmark recognition for Hand Cricket and camera barcode scanning for TrueLabel.",
    challenges:
      "Keeping frame-by-frame gesture detection responsive in the browser and handling varied real-world lighting and packaging.",
    accent: "amber",
    slugs: ["hand-cricket", "truelabel"],
  },
  {
    id: "experiments",
    number: "06",
    title: "EXPERIMENTS & PRODUCT IDEAS",
    subtitle: "Some ideas are worth exploring.",
    description:
      "Smaller experiments, prototypes and concepts that help me learn new technologies, test ideas and discover interesting possibilities.",
    whyExplore:
      "Focused prototypes let me test unfamiliar frameworks and interaction ideas quickly before committing to full products.",
    whatImplemented:
      "Local agent orchestration tests, OCR desktop utilities, generative 3D studies, and timeline visualizations.",
    challenges:
      "Scoping experiments tightly enough to learn real lessons while keeping prototype status honest.",
    accent: "ink",
    slugs: ["unified-ai-orchestrator", "friday", "generative-art", "mcu-timeline"],
  },
];

export function getLabProjects(slugs: string[]): Project[] {
  return slugs
    .map((slug) => PROJECTS.find((p) => p.slug === slug))
    .filter((p): p is Project => Boolean(p));
}

export interface TechMapNode {
  tech: string;
  projects: Project[];
}

export function buildVerifiedTechMap(): TechMapNode[] {
  const map = new Map<string, Project[]>();
  for (const project of PROJECTS) {
    for (const tech of project.technologies) {
      const existing = map.get(tech) ?? [];
      if (!existing.some((p) => p.slug === project.slug)) {
        existing.push(project);
      }
      map.set(tech, existing);
    }
  }
  return Array.from(map.entries())
    .map(([tech, projects]) => ({ tech, projects }))
    .sort((a, b) => b.projects.length - a.projects.length || a.tech.localeCompare(b.tech));
}

export function getProjectCategories(slug: string): LabCategorySpec[] {
  return LAB_CATEGORIES.filter((cat) => cat.slugs.includes(slug));
}
