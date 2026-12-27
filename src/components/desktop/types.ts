import type { ComponentType } from "react";
import {
  User,
  FolderOpen,
  Monitor,
  Wrench,
  Sparkles,
  BookOpen,
  FileText,
  Mail,
  Trash2,
  Terminal,
  Home,
  Layers,
} from "lucide-react";

export type AppId =
  | "welcome"
  | "about"
  | "projects"
  | "case-study"
  | "computer"
  | "skills"
  | "experiments"
  | "build-log"
  | "resume"
  | "contact"
  | "recycle-bin"
  | "terminal";

export interface WindowState {
  id: string;
  appId: AppId;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  minWidth: number;
  minHeight: number;
  zIndex: number;
  minimized: boolean;
  maximized: boolean;
  projectSlug?: string;
}

export interface DesktopShortcut {
  appId: AppId;
  label: string;
  description: string;
  accent: "cobalt" | "coral" | "botanical" | "ink";
  icon: ComponentType<{ className?: string }>;
  defaultSize: { width: number; height: number; minWidth: number; minHeight: number };
}

export const APP_REGISTRY: Record<AppId, DesktopShortcut> = {
  welcome: {
    appId: "welcome",
    label: "Welcome",
    description: "SATYA.OS introduction & quick links",
    accent: "cobalt",
    icon: Home,
    defaultSize: { width: 820, height: 540, minWidth: 520, minHeight: 400 },
  },
  about: {
    appId: "about",
    label: "About Me",
    description: "Scrapbook bio, photos & education",
    accent: "coral",
    icon: User,
    defaultSize: { width: 820, height: 560, minWidth: 520, minHeight: 400 },
  },
  projects: {
    appId: "projects",
    label: "My Projects",
    description: "All 11 flagship, secondary & creative builds",
    accent: "cobalt",
    icon: FolderOpen,
    defaultSize: { width: 880, height: 580, minWidth: 560, minHeight: 420 },
  },
  "case-study": {
    appId: "case-study",
    label: "Case Study",
    description: "Structured engineering project breakdown",
    accent: "cobalt",
    icon: Layers,
    defaultSize: { width: 920, height: 610, minWidth: 580, minHeight: 440 },
  },
  computer: {
    appId: "computer",
    label: "My Computer",
    description: "System overview & workspace drives",
    accent: "botanical",
    icon: Monitor,
    defaultSize: { width: 700, height: 470, minWidth: 460, minHeight: 340 },
  },
  skills: {
    appId: "skills",
    label: "Skills",
    description: "Practical toolbox mapped to real projects",
    accent: "botanical",
    icon: Wrench,
    defaultSize: { width: 800, height: 540, minWidth: 520, minHeight: 400 },
  },
  experiments: {
    appId: "experiments",
    label: "Experiments",
    description: "Interactive generative art & 3D lab",
    accent: "coral",
    icon: Sparkles,
    defaultSize: { width: 840, height: 560, minWidth: 520, minHeight: 400 },
  },
  "build-log": {
    appId: "build-log",
    label: "Build Log",
    description: "Chronological engineering journal",
    accent: "ink",
    icon: BookOpen,
    defaultSize: { width: 780, height: 520, minWidth: 500, minHeight: 380 },
  },
  resume: {
    appId: "resume",
    label: "Resume",
    description: "Summary & replaceable PDF viewer",
    accent: "cobalt",
    icon: FileText,
    defaultSize: { width: 760, height: 540, minWidth: 480, minHeight: 380 },
  },
  contact: {
    appId: "contact",
    label: "Contact",
    description: "Email, GitHub & availability",
    accent: "coral",
    icon: Mail,
    defaultSize: { width: 660, height: 470, minWidth: 440, minHeight: 340 },
  },
  "recycle-bin": {
    appId: "recycle-bin",
    label: "Recycle Bin",
    description: "Discarded AI slop & clichés",
    accent: "ink",
    icon: Trash2,
    defaultSize: { width: 580, height: 410, minWidth: 420, minHeight: 320 },
  },
  terminal: {
    appId: "terminal",
    label: "Terminal",
    description: "Safe portfolio command shell",
    accent: "botanical",
    icon: Terminal,
    defaultSize: { width: 700, height: 450, minWidth: 460, minHeight: 320 },
  },
};

export const DESKTOP_SHORTCUTS: AppId[] = [
  "about",
  "projects",
  "computer",
  "skills",
  "experiments",
  "build-log",
  "resume",
  "contact",
  "recycle-bin",
  "terminal",
];
