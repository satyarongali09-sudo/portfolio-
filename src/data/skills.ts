export interface SkillProjectEvidence {
  slug: string;
  label: string;
  context: string;
  status: string;
}

export type SkillIconKey =
  | "globe"
  | "code"
  | "palette"
  | "database"
  | "server"
  | "smartphone"
  | "monitor"
  | "brain"
  | "eye"
  | "sparkles"
  | "layers"
  | "shield"
  | "terminal"
  | "cloud";

export interface SkillItem {
  name: string;
  iconKey: SkillIconKey;
  oneLiner: string;
  usedFor: string;
  howApplied: string;
  projects: SkillProjectEvidence[];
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
    title: "Frontend Development",
    subtitle: "Responsive web interfaces, client-side state & structured UI architecture",
    accent: "cobalt",
    skills: [
      {
        name: "Next.js",
        iconKey: "globe",
        oneLiner: "App Router web framework for static, server-rendered & interactive apps.",
        usedFor:
          "Structuring multi-route web applications, static prerendering, metadata, and full-stack product interfaces.",
        howApplied:
          "Built production web apps with App Router routing, case-study dynamic routes, and fast client navigation.",
        projects: [
          {
            slug: "dayslip",
            label: "DaySlip",
            context: "Year-in-squares habit tracker, journaling & receipt archive web app.",
            status: "LIVE",
          },
          {
            slug: "tapmenu",
            label: "TapMenu 2.0",
            context: "QR dining menu and ordering web interface.",
            status: "LIVE",
          },
          {
            slug: "truelabel",
            label: "TrueLabel",
            context: "Packaged food ingredient scanner and comparison web app.",
            status: "LIVE",
          },
        ],
      },
      {
        name: "React",
        iconKey: "code",
        oneLiner: "Component-driven UI library for stateful interactive interfaces.",
        usedFor:
          "Building reusable UI primitives, complex interactive state flows, and responsive layouts.",
        howApplied:
          "Implemented multi-view dashboards, real-time game loops, and interactive desktop-style window managers.",
        projects: [
          {
            slug: "dayslip",
            label: "DaySlip",
            context: "Interactive habit grid, journal editor, and archive views.",
            status: "LIVE",
          },
          {
            slug: "schoolride",
            label: "SchoolRide",
            context: "Parent, driver, and attendant workflow UI prototypes.",
            status: "LOCAL PROTOTYPE",
          },
          {
            slug: "hand-cricket",
            label: "Hand Cricket",
            context: "Real-time webcam game HUD and scoreboard state.",
            status: "LIVE",
          },
        ],
      },
      {
        name: "TypeScript",
        iconKey: "code",
        oneLiner: "Static type system for safer data models and component contracts.",
        usedFor:
          "Enforcing strict data schemas across UI components, state stores, and API payloads.",
        howApplied:
          "Used across flagship web apps to catch state mismatches early and keep multi-file codebases maintainable.",
        projects: [
          {
            slug: "dayslip",
            label: "DaySlip",
            context: "Typed habit entries, sync payloads, and archive records.",
            status: "LIVE",
          },
          {
            slug: "truelabel",
            label: "TrueLabel",
            context: "Typed Open Food Facts product & ingredient parsing.",
            status: "LIVE",
          },
          {
            slug: "moviegoblin",
            label: "MovieGoblin",
            context: "Typed film discovery lists and watchlist state.",
            status: "LIVE",
          },
        ],
      },
      {
        name: "Tailwind CSS",
        iconKey: "palette",
        oneLiner: "Utility-first CSS system for consistent spacing, tokens & responsive layouts.",
        usedFor:
          "Rapidly styling responsive interfaces with predictable design tokens and zero stylesheet bloat.",
        howApplied:
          "Styled editorial layouts, mobile-first views, and custom Windows XP desktop window chrome.",
        projects: [
          {
            slug: "dayslip",
            label: "DaySlip",
            context: "Minimalist editorial layout and print-inspired receipt styling.",
            status: "LIVE",
          },
          {
            slug: "tapmenu",
            label: "TapMenu 2.0",
            context: "Mobile-first table ordering and kitchen display screens.",
            status: "LIVE",
          },
          {
            slug: "truelabel",
            label: "TrueLabel",
            context: "Clean mobile-friendly barcode scan & nutrition breakdown cards.",
            status: "LIVE",
          },
        ],
      },
    ],
  },
  {
    id: "backend",
    title: "Backend & Databases",
    subtitle: "APIs, relational schemas, multi-tenant data & offline-first sync",
    accent: "botanical",
    skills: [
      {
        name: "Supabase",
        iconKey: "database",
        oneLiner: "Postgres-backed platform for auth, relational data & realtime sync.",
        usedFor:
          "Managing authentication, row-level data storage, and live updates for multi-user applications.",
        howApplied:
          "Used for restaurant ordering state, route tracking data, and user watchlists across live and prototype builds.",
        projects: [
          {
            slug: "tapmenu",
            label: "TapMenu 2.0",
            context: "Order flow, table sessions, and menu state persistence.",
            status: "LIVE",
          },
          {
            slug: "schoolride",
            label: "SchoolRide",
            context: "Trip, student handover, and route data synchronization.",
            status: "LOCAL PROTOTYPE",
          },
          {
            slug: "moviegoblin",
            label: "MovieGoblin",
            context: "User accounts and saved film collections.",
            status: "LIVE",
          },
        ],
      },
      {
        name: "PostgreSQL",
        iconKey: "database",
        oneLiner: "Relational database for transactional integrity and structured queries.",
        usedFor:
          "Storing normalized relational records, enforcing constraints, and powering multi-step workflows.",
        howApplied:
          "Modeled relational tables for menus, orders, and billing state in TapMenu 2.0.",
        projects: [
          {
            slug: "tapmenu",
            label: "TapMenu 2.0",
            context: "Relational order, menu item, and billing status schema.",
            status: "LIVE",
          },
        ],
      },
      {
        name: "CockroachDB",
        iconKey: "server",
        oneLiner: "Distributed SQL database for durable cloud-synced user records.",
        usedFor:
          "Persisting cloud backups and synchronizing user data reliably across devices.",
        howApplied:
          "Integrated as the cloud persistence layer for DaySlip's desktop-to-web sync workflow.",
        projects: [
          {
            slug: "dayslip",
            label: "DaySlip",
            context: "Cloud backup and cross-device habit/journal sync.",
            status: "LIVE",
          },
        ],
      },
      {
        name: "SQLite",
        iconKey: "database",
        oneLiner: "Embedded local SQL engine for offline-first desktop and mobile storage.",
        usedFor:
          "Storing data locally on-device so applications keep working reliably without internet access.",
        howApplied:
          "Used for local-first habit storage in DaySlip and offline handover queues in SchoolRide.",
        projects: [
          {
            slug: "dayslip",
            label: "DaySlip",
            context: "Local-first storage for offline desktop habit & journal entries.",
            status: "LIVE",
          },
          {
            slug: "schoolride",
            label: "SchoolRide",
            context: "Offline SQLite queue for student boarding/handover events.",
            status: "LOCAL PROTOTYPE",
          },
        ],
      },
      {
        name: "Node.js",
        iconKey: "server",
        oneLiner: "JavaScript runtime for backend APIs, sync services & tooling.",
        usedFor:
          "Running server endpoints, background sync handlers, and build/test automation.",
        howApplied:
          "Powered API routes and synchronization logic for DaySlip and supporting web services.",
        projects: [
          {
            slug: "dayslip",
            label: "DaySlip",
            context: "Backend API routes and desktop-to-cloud sync endpoints.",
            status: "LIVE",
          },
        ],
      },
    ],
  },
  {
    id: "mobile-desktop",
    title: "Mobile & Desktop Development",
    subtitle: "Cross-platform mobile apps, native Android & desktop clients",
    accent: "coral",
    skills: [
      {
        name: "React Native",
        iconKey: "smartphone",
        oneLiner: "Cross-platform framework for building native mobile workflows.",
        usedFor:
          "Creating mobile interfaces for drivers, attendants, and parents with native device access.",
        howApplied:
          "Built the SchoolRide mobile prototype covering driver route views and attendant check-ins.",
        projects: [
          {
            slug: "schoolride",
            label: "SchoolRide",
            context: "Driver, attendant, and parent mobile app prototype.",
            status: "LOCAL PROTOTYPE",
          },
        ],
      },
      {
        name: "Expo",
        iconKey: "smartphone",
        oneLiner: "Mobile development toolchain for rapid device testing & builds.",
        usedFor:
          "Iterating on React Native screens, location APIs, and local device testing.",
        howApplied:
          "Used to run and test SchoolRide's mobile workflows across local device simulators.",
        projects: [
          {
            slug: "schoolride",
            label: "SchoolRide",
            context: "Rapid iteration and local device testing for mobile workflows.",
            status: "LOCAL PROTOTYPE",
          },
        ],
      },
      {
        name: "Kotlin",
        iconKey: "smartphone",
        oneLiner: "Modern statically typed language for native Android development.",
        usedFor:
          "Building native Android screens and hardware-integrated point-of-sale clients.",
        howApplied:
          "Used in TapMenu 2.0's Android companion/POS workflow.",
        projects: [
          {
            slug: "tapmenu",
            label: "TapMenu 2.0",
            context: "Native Android companion & staff workflow support.",
            status: "IN DEVELOPMENT",
          },
        ],
      },
      {
        name: "Jetpack Compose",
        iconKey: "smartphone",
        oneLiner: "Declarative UI toolkit for native Android interfaces.",
        usedFor:
          "Designing responsive native Android screens with clean state management.",
        howApplied:
          "Applied in TapMenu 2.0's Android interface components.",
        projects: [
          {
            slug: "tapmenu",
            label: "TapMenu 2.0",
            context: "Declarative Android UI screens for restaurant staff.",
            status: "IN DEVELOPMENT",
          },
        ],
      },
      {
        name: "Electron",
        iconKey: "monitor",
        oneLiner: "Desktop application runtime for cross-platform Windows clients.",
        usedFor:
          "Packaging web-based interfaces with local filesystem, SQLite, and OS window access.",
        howApplied:
          "Used to ship desktop companions for DaySlip's local habit archive and TapMenu's POS/KDS terminal.",
        projects: [
          {
            slug: "dayslip",
            label: "DaySlip",
            context: "Native Windows desktop habit & receipt archive client.",
            status: "LIVE",
          },
          {
            slug: "tapmenu",
            label: "TapMenu 2.0",
            context: "Desktop POS and kitchen display client.",
            status: "LIVE",
          },
        ],
      },
    ],
  },
  {
    id: "ai-cv",
    title: "AI & Computer Vision",
    subtitle: "Agent orchestration prototypes, structured outputs & real-time vision",
    accent: "cobalt",
    skills: [
      {
        name: "MediaPipe",
        iconKey: "eye",
        oneLiner: "Real-time hand landmark detection and gesture recognition.",
        usedFor:
          "Tracking 21 3D hand landmarks per frame directly in the browser from a webcam feed.",
        howApplied:
          "Built live finger-counting and gesture classification for webcam Hand Cricket gameplay.",
        projects: [
          {
            slug: "hand-cricket",
            label: "Hand Cricket",
            context: "Webcam-based gesture detection for cricket gameplay.",
            status: "LIVE",
          },
        ],
      },
      {
        name: "LangGraph",
        iconKey: "brain",
        oneLiner: "Stateful, multi-step agent workflows.",
        usedFor:
          "Coordinating cyclic agent nodes, tool calls, and explicit state transitions.",
        howApplied:
          "Explored in AI Engineering Orchestrator for multi-agent coding workflows, task coordination, and controlled execution.",
        projects: [
          {
            slug: "unified-ai-orchestrator",
            label: "AI Engineering Orchestrator",
            context: "Exploring multi-agent coding workflows, task coordination, and controlled execution.",
            status: "LOCAL PROTOTYPE",
          },
        ],
      },
      {
        name: "Pydantic AI",
        iconKey: "brain",
        oneLiner: "Structured AI agent development.",
        usedFor:
          "Enforcing strict output schemas and validation retries on model responses.",
        howApplied:
          "Integrated in AI Engineering Orchestrator to validate structured task outputs.",
        projects: [
          {
            slug: "unified-ai-orchestrator",
            label: "AI Engineering Orchestrator",
            context: "Schema-enforced agent responses in local orchestration prototype.",
            status: "LOCAL PROTOTYPE",
          },
        ],
      },
      {
        name: "LlamaIndex",
        iconKey: "brain",
        oneLiner: "Working with data and AI-powered retrieval.",
        usedFor:
          "Connecting structured and unstructured document sources to agent queries.",
        howApplied:
          "Tested retrieval pipelines inside AI Engineering Orchestrator.",
        projects: [
          {
            slug: "unified-ai-orchestrator",
            label: "AI Engineering Orchestrator",
            context: "Data and AI-powered retrieval module in local orchestration prototype.",
            status: "LOCAL PROTOTYPE",
          },
        ],
      },
      {
        name: "Hugging Face Smolagents",
        iconKey: "brain",
        oneLiner: "Experimenting with tool-using agents.",
        usedFor:
          "Testing minimal code-executing and tool-using agent loops in a controlled local sandbox.",
        howApplied:
          "Evaluated alongside LangGraph in AI Engineering Orchestrator.",
        projects: [
          {
            slug: "unified-ai-orchestrator",
            label: "AI Engineering Orchestrator",
            context: "Tool-using agent experiments in local prototype.",
            status: "LOCAL PROTOTYPE",
          },
        ],
      },
      {
        name: "Google Gemini API",
        iconKey: "brain",
        oneLiner: "Model integration for agent reasoning and multimodal tasks.",
        usedFor:
          "Integrating LLM reasoning and structured tool-calling into agentic prototypes.",
        howApplied:
          "Used for model integration in AI Engineering Orchestrator and Friday Assistant.",
        projects: [
          {
            slug: "unified-ai-orchestrator",
            label: "AI Engineering Orchestrator",
            context: "Model integration for multi-step agent reasoning.",
            status: "LOCAL PROTOTYPE",
          },
          {
            slug: "friday",
            label: "Friday Assistant",
            context: "Local desktop assistant prototype.",
            status: "LOCAL PROTOTYPE",
          },
        ],
      },
      {
        name: "Model Context Protocol (MCP)",
        iconKey: "server",
        oneLiner: "Connecting AI systems with external tools.",
        usedFor:
          "Standardizing how AI agents discover and invoke external tools and data sources.",
        howApplied:
          "Explored in AI Engineering Orchestrator for connecting agent workflows with external tools.",
        projects: [
          {
            slug: "unified-ai-orchestrator",
            label: "AI Engineering Orchestrator",
            context: "Tool-connection protocol experiments for controlled execution.",
            status: "LOCAL PROTOTYPE",
          },
        ],
      },
    ],
  },
  {
    id: "creative",
    title: "Creative Development",
    subtitle: "Expressive motion, scroll choreography & real-time 3D graphics",
    accent: "coral",
    skills: [
      {
        name: "GSAP",
        iconKey: "sparkles",
        oneLiner: "High-precision animation and ScrollTrigger choreography library.",
        usedFor:
          "Orchestrating scroll-linked timelines, staggered reveals, and smooth editorial transitions.",
        howApplied:
          "Built scroll-driven storytelling sequences for the Fight Club tribute page and 3D scroll studies.",
        projects: [
          {
            slug: "fight-club",
            label: "Fight Club Page",
            context: "Scroll-choreographed editorial storytelling & typographic transitions.",
            status: "LIVE",
          },
          {
            slug: "generative-art",
            label: "Generative & 3D",
            context: "Experimental scroll-linked camera and scene pacing.",
            status: "EXPERIMENTAL",
          },
        ],
      },
      {
        name: "Motion",
        iconKey: "sparkles",
        oneLiner: "Declarative React animation library with reduced-motion support.",
        usedFor:
          "Animating window entrances, dialog transitions, and interactive micro-interactions safely.",
        howApplied:
          "Used in editorial transitions and across SATYA.OS's Windows XP window and dialog animations.",
        projects: [
          {
            slug: "fight-club",
            label: "Fight Club Page",
            context: "Fluid component state and layout transitions.",
            status: "LIVE",
          },
        ],
      },
      {
        name: "Three.js",
        iconKey: "layers",
        oneLiner: "JavaScript 3D engine for interactive WebGL scenes and shaders.",
        usedFor:
          "Rendering real-time 3D geometry, lighting, and camera-driven scroll environments.",
        howApplied:
          "Explored procedural 3D scenes and interactive camera paths in experimental creative studies.",
        projects: [
          {
            slug: "generative-art",
            label: "Generative & 3D",
            context: "Interactive 3D scroll scenes and procedural visuals.",
            status: "EXPERIMENTAL",
          },
        ],
      },
      {
        name: "WebGL",
        iconKey: "layers",
        oneLiner: "GPU-accelerated browser graphics API for shaders and particle systems.",
        usedFor:
          "Writing custom visual effects and real-time generative canvas experiments.",
        howApplied:
          "Used as the rendering foundation for generative art and 3D scroll prototypes.",
        projects: [
          {
            slug: "generative-art",
            label: "Generative & 3D",
            context: "Real-time shader and canvas visual experiments.",
            status: "EXPERIMENTAL",
          },
        ],
      },
    ],
  },
  {
    id: "testing-deployment",
    title: "Testing & Deployment",
    subtitle: "Verified automated testing, CI checks, containers & production hosting",
    accent: "ink",
    skills: [
      {
        name: "Playwright",
        iconKey: "shield",
        oneLiner: "End-to-end browser testing for real user flows and UI verification.",
        usedFor:
          "Verifying navigation, forms, responsive viewports, and zero-console-error regressions.",
        howApplied:
          "Used in QA verification workflows to test live interactive web builds across desktop and mobile.",
        projects: [
          {
            slug: "dayslip",
            label: "DaySlip",
            context: "End-to-end UI flow and layout verification.",
            status: "LIVE",
          },
          {
            slug: "truelabel",
            label: "TrueLabel",
            context: "Scanner flow and responsive viewport QA checks.",
            status: "LIVE",
          },
        ],
      },
      {
        name: "Vitest",
        iconKey: "shield",
        oneLiner: "Fast unit and integration test runner for TypeScript codebases.",
        usedFor:
          "Testing pure business logic, data formatters, and state edge cases.",
        howApplied:
          "Applied in TypeScript testing workflows to validate core application utilities.",
        projects: [
          {
            slug: "dayslip",
            label: "DaySlip",
            context: "Unit verification for date-grid and sync helper logic.",
            status: "LIVE",
          },
        ],
      },
      {
        name: "Pytest",
        iconKey: "terminal",
        oneLiner: "Python testing framework for agent workflows and schema checks.",
        usedFor:
          "Validating Python modules, structured outputs, and error-handling paths.",
        howApplied:
          "Used to test local orchestration nodes and schema validation in the AI Orchestrator prototype.",
        projects: [
          {
            slug: "unified-ai-orchestrator",
            label: "AI Orchestrator",
            context: "Automated verification of orchestration nodes and schemas.",
            status: "LOCAL PROTOTYPE",
          },
        ],
      },
      {
        name: "GitHub Actions",
        iconKey: "terminal",
        oneLiner: "Automated CI pipelines for typechecking, linting & build checks.",
        usedFor:
          "Running automated verification on commits before shipping changes.",
        howApplied:
          "Configured typecheck, lint, and build verification workflows across project repositories.",
        projects: [
          {
            slug: "tapmenu",
            label: "TapMenu 2.0",
            context: "Automated build and regression checks.",
            status: "LIVE",
          },
        ],
      },
      {
        name: "Vercel",
        iconKey: "cloud",
        oneLiner: "Production hosting and preview deployment platform for web apps.",
        usedFor:
          "Deploying Next.js builds with automatic HTTPS, previews, and production aliasing.",
        howApplied:
          "Deployed live web builds including DaySlip, TapMenu 2.0, TrueLabel, Hand Cricket, MovieGoblin, and Fight Club Page.",
        projects: [
          {
            slug: "dayslip",
            label: "DaySlip",
            context: "Production web deployment.",
            status: "LIVE",
          },
          {
            slug: "tapmenu",
            label: "TapMenu 2.0",
            context: "Production web deployment.",
            status: "LIVE",
          },
          {
            slug: "truelabel",
            label: "TrueLabel",
            context: "Production web deployment.",
            status: "LIVE",
          },
          {
            slug: "hand-cricket",
            label: "Hand Cricket",
            context: "Production web deployment.",
            status: "LIVE",
          },
        ],
      },
      {
        name: "Docker",
        iconKey: "server",
        oneLiner: "Containerization for reproducible local backend and agent environments.",
        usedFor:
          "Isolating Python/service dependencies so prototypes run consistently.",
        howApplied:
          "Used to containerize local services in the AI Orchestrator prototype.",
        projects: [
          {
            slug: "unified-ai-orchestrator",
            label: "AI Orchestrator",
            context: "Reproducible local container setup for agent services.",
            status: "LOCAL PROTOTYPE",
          },
        ],
      },
    ],
  },
];
