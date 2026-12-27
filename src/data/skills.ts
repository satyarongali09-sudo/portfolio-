export interface SkillItem {
  name: string;
  projects: { slug: string; label: string }[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: "cobalt" | "botanical" | "coral" | "ink";
  skills: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    title: "FRONTEND",
    subtitle: "Interfaces, editorial layouts, motion & real-time graphics",
    accent: "cobalt",
    skills: [
      {
        name: "Next.js",
        projects: [
          { slug: "dayslip", label: "DaySlip" },
          { slug: "tapmenu", label: "TapMenu 2.0" },
          { slug: "moviegoblin", label: "MovieGoblin" },
        ],
      },
      {
        name: "React",
        projects: [
          { slug: "dayslip", label: "DaySlip" },
          { slug: "hand-cricket", label: "Hand Cricket" },
          { slug: "mcu-timeline", label: "MCU Timeline" },
        ],
      },
      {
        name: "TypeScript",
        projects: [
          { slug: "dayslip", label: "DaySlip" },
          { slug: "moviegoblin", label: "MovieGoblin" },
        ],
      },
      {
        name: "Tailwind CSS",
        projects: [
          { slug: "dayslip", label: "DaySlip" },
          { slug: "fight-club", label: "Fight Club Page" },
          { slug: "mcu-timeline", label: "MCU Timeline" },
        ],
      },
      {
        name: "GSAP",
        projects: [
          { slug: "fight-club", label: "Fight Club Page" },
          { slug: "generative-art", label: "Generative & 3D" },
        ],
      },
      {
        name: "Motion",
        projects: [{ slug: "fight-club", label: "Fight Club Page" }],
      },
      {
        name: "Three.js",
        projects: [{ slug: "generative-art", label: "Generative & 3D" }],
      },
      {
        name: "WebGL",
        projects: [{ slug: "generative-art", label: "Generative & 3D" }],
      },
    ],
  },
  {
    id: "backend",
    title: "BACKEND",
    subtitle: "APIs, multi-tenant data stores & offline-first synchronization",
    accent: "botanical",
    skills: [
      { name: "Node.js", projects: [{ slug: "dayslip", label: "DaySlip" }] },
      { name: "Express", projects: [{ slug: "hand-cricket", label: "Hand Cricket" }] },
      {
        name: "PostgreSQL",
        projects: [{ slug: "tapmenu", label: "TapMenu 2.0" }],
      },
      {
        name: "Supabase",
        projects: [
          { slug: "tapmenu", label: "TapMenu 2.0" },
          { slug: "schoolride", label: "SchoolRide" },
          { slug: "moviegoblin", label: "MovieGoblin" },
        ],
      },
      {
        name: "CockroachDB",
        projects: [{ slug: "dayslip", label: "DaySlip" }],
      },
      {
        name: "SQLite",
        projects: [
          { slug: "dayslip", label: "DaySlip" },
          { slug: "schoolride", label: "SchoolRide" },
          { slug: "unified-ai-orchestrator", label: "AI Orchestrator" },
        ],
      },
    ],
  },
  {
    id: "mobile-desktop",
    title: "MOBILE AND DESKTOP",
    subtitle: "Native Android, cross-platform mobile & Windows desktop clients",
    accent: "coral",
    skills: [
      {
        name: "React Native",
        projects: [{ slug: "schoolride", label: "SchoolRide" }],
      },
      {
        name: "Expo",
        projects: [{ slug: "schoolride", label: "SchoolRide" }],
      },
      {
        name: "Kotlin",
        projects: [{ slug: "tapmenu", label: "TapMenu 2.0" }],
      },
      {
        name: "Jetpack Compose",
        projects: [{ slug: "tapmenu", label: "TapMenu 2.0" }],
      },
      {
        name: "Electron",
        projects: [
          { slug: "tapmenu", label: "TapMenu 2.0" },
          { slug: "friday", label: "Friday Assistant" },
        ],
      },
    ],
  },
  {
    id: "ai-cv",
    title: "AI AND COMPUTER VISION",
    subtitle: "Agent orchestration, structured outputs, vision & on-device OCR",
    accent: "cobalt",
    skills: [
      {
        name: "LangGraph",
        projects: [{ slug: "unified-ai-orchestrator", label: "AI Orchestrator" }],
      },
      {
        name: "Pydantic AI",
        projects: [{ slug: "unified-ai-orchestrator", label: "AI Orchestrator" }],
      },
      {
        name: "LlamaIndex",
        projects: [{ slug: "unified-ai-orchestrator", label: "AI Orchestrator" }],
      },
      {
        name: "Smolagents",
        projects: [{ slug: "unified-ai-orchestrator", label: "AI Orchestrator" }],
      },
      {
        name: "Gemini API",
        projects: [{ slug: "friday", label: "Friday Assistant" }],
      },
      {
        name: "MediaPipe",
        projects: [{ slug: "hand-cricket", label: "Hand Cricket" }],
      },
      {
        name: "Tesseract",
        projects: [{ slug: "friday", label: "Friday Assistant" }],
      },
    ],
  },
  {
    id: "testing-deployment",
    title: "TESTING AND DEPLOYMENT",
    subtitle: "Verification suites, CI automation, containers & hosting",
    accent: "ink",
    skills: [
      { name: "Playwright", projects: [] },
      { name: "Vitest", projects: [] },
      {
        name: "Pytest",
        projects: [{ slug: "unified-ai-orchestrator", label: "AI Orchestrator" }],
      },
      { name: "GitHub Actions", projects: [] },
      {
        name: "Vercel",
        projects: [
          { slug: "dayslip", label: "DaySlip" },
          { slug: "tapmenu", label: "TapMenu 2.0" },
          { slug: "truelabel", label: "TrueLabel" },
          { slug: "hand-cricket", label: "Hand Cricket" },
          { slug: "moviegoblin", label: "MovieGoblin" },
          { slug: "fight-club", label: "Fight Club Page" },
        ],
      },
      {
        name: "Docker",
        projects: [{ slug: "unified-ai-orchestrator", label: "AI Orchestrator" }],
      },
    ],
  },
];
