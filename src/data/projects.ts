export type ProjectStatus =
  | "LIVE"
  | "LOCAL PROTOTYPE"
  | "IN DEVELOPMENT"
  | "PRIVATE REPOSITORY"
  | "EXPERIMENTAL";

export type ProjectTier = "flagship" | "secondary" | "creative";

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  layer: "client" | "core" | "data" | "external";
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
  isPlaceholder?: boolean;
}

export interface Project {
  slug: string;
  title: string;
  shortTitle: string;
  tier: ProjectTier;
  tagline: string;
  summary: string;
  statuses: ProjectStatus[];
  technologies: string[];
  features: string[];
  liveUrl?: string;
  repoUrl?: string;
  repoPrivate?: boolean;
  notice?: {
    tone: "warning" | "info";
    title: string;
    body: string;
  };
  coverImage: string;
  screenshots: ProjectScreenshot[];
  demoVideoUrl?: string;
  demoVideoLabel: string;
  caseStudy: {
    overview: string;
    problem: string;
    motivation: string;
    architectureSummary: string;
    architectureNodes: ArchitectureNode[];
    architectureEdges: ArchitectureEdge[];
    engineeringChallenges: string[];
    testingAndVerification: string;
    lessonsLearned: string[];
  };
}

export const PROJECTS: Project[] = [
  {
    slug: "dayslip",
    title: "DAYSLIP",
    shortTitle: "DaySlip",
    tier: "flagship",
    tagline: "Your year in squares. Your progress in print.",
    summary:
      "A productivity ecosystem combining a web application and native Windows desktop experience for habit tracking, yearly visualization, daily journaling, and receipt archives.",
    statuses: ["LIVE"],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "SQLite",
      "CockroachDB",
    ],
    features: [
      "Habit tracking with yearly visual square matrix",
      "Daily journal entries paired with printable receipt archives",
      "Floating desktop windows with Windows desktop integration",
      "Offline-first SQLite synchronization to cloud storage",
      "Conflict handling across web and desktop edits",
    ],
    liveUrl: "https://dayslips.vercel.app",
    repoUrl: "https://github.com/satyarongali07/dayslips",
    coverImage: "/images/projects/dayslip/hero.svg",
    screenshots: [
      {
        src: "/images/projects/dayslip/hero.svg",
        alt: "DaySlip yearly squares and daily receipt archive placeholder mockup",
        caption: "Web workspace & thermal receipt archive (replace with live screenshot)",
        isPlaceholder: true,
      },
      {
        src: "/images/projects/dayslip/desktop-sync.svg",
        alt: "DaySlip Windows floating widget and offline sync flow placeholder mockup",
        caption: "Floating Windows widget & offline SQLite sync flow (placeholder)",
        isPlaceholder: true,
      },
    ],
    demoVideoLabel: "Record a 45–60s walkthrough showing habit squares, receipt print view, and floating window sync.",
    caseStudy: {
      overview:
        "DaySlip turns daily habits and short journal reflections into a tactile yearly grid and printable receipt archive across a Next.js web application and a native Windows desktop companion.",
      problem:
        "Most habit trackers feel like forgettable dashboards hidden inside browser tabs. When users work offline or jump between desktop and browser, progress logs either feel disconnected or lose updates.",
      motivation:
        "Built to make daily consistency visually immediate and physically memorable—combining a clean web matrix, always-accessible floating desktop windows, and an archive inspired by thermal receipts.",
      architectureSummary:
        "The web interface is built with Next.js, React, TypeScript, and Tailwind CSS. On the desktop side, SQLite persists logs locally for immediate offline interaction, synchronizing changes with CockroachDB using explicit conflict-handling rules.",
      architectureNodes: [
        { id: "web", label: "Next.js Web App", sublabel: "React + TypeScript", layer: "client" },
        { id: "win", label: "Windows Desktop", sublabel: "Floating windows", layer: "client" },
        { id: "sync", label: "Sync & Conflict Layer", sublabel: "Offline delta queue", layer: "core" },
        { id: "sqlite", label: "SQLite Local", sublabel: "Offline storage", layer: "data" },
        { id: "crdb", label: "CockroachDB", sublabel: "Cloud archive", layer: "data" },
      ],
      architectureEdges: [
        { from: "web", to: "sync", label: "mutations" },
        { from: "win", to: "sqlite", label: "local write" },
        { from: "sqlite", to: "sync", label: "reconnect" },
        { from: "sync", to: "crdb", label: "persist" },
      ],
      engineeringChallenges: [
        "Keeping floating desktop windows unobtrusive while preserving quick daily check-ins.",
        "Handling edits made offline on desktop and concurrently on the web app without silent overwrites.",
        "Translating a dense 365-day visualization into crisp printable receipt layouts.",
      ],
      testingAndVerification:
        "Live deployment is published at dayslips.vercel.app with public source available on GitHub. Specific automated test metrics are not listed here until verified test reports are added.",
      lessonsLearned: [
        "Designing for offline-first from the start makes sync edge cases explicit rather than accidental.",
        "Print-inspired metaphors create stronger emotional attachment to daily progress than generic charts.",
      ],
    },
  },
  {
    slug: "tapmenu",
    title: "TAPMENU 2.0",
    shortTitle: "TapMenu 2.0",
    tier: "flagship",
    tagline: "SCAN. ORDER. PAY.",
    summary:
      "A multi-platform restaurant operating system spanning QR ordering, kitchen display workflows, POS with GST billing, waiter Android app, and Windows Electron desktop client.",
    statuses: ["LIVE", "PRIVATE REPOSITORY", "IN DEVELOPMENT"],
    technologies: [
      "Next.js",
      "Supabase",
      "Kotlin",
      "Jetpack Compose",
      "Electron",
    ],
    features: [
      "Guest QR table ordering via web menu",
      "Kitchen Display System (KDS) for live ticket flow",
      "POS interface with GST billing structure",
      "Dedicated waiter workflows on Android (Kotlin + Jetpack Compose)",
      "Windows Electron desktop client with multi-tenant architecture",
    ],
    liveUrl: "https://tapmenu-sage.vercel.app",
    repoPrivate: true,
    notice: {
      tone: "warning",
      title: "Independent QA & Security Notice",
      body: "Previous independent QA identified serious security and financial-integrity issues, including role escalation and paid-bill modification. TapMenu 2.0 is NOT claimed as production-secure or release-ready.",
    },
    coverImage: "/images/projects/tapmenu/hero.svg",
    screenshots: [
      {
        src: "/images/projects/tapmenu/hero.svg",
        alt: "TapMenu 2.0 QR menu, KDS, Electron POS, and Android app placeholder mockup",
        caption: "Cross-platform restaurant OS overview (replace with live screenshots)",
        isPlaceholder: true,
      },
      {
        src: "/images/projects/tapmenu/kds-pos.svg",
        alt: "TapMenu 2.0 workflow and QA integrity notice mockup",
        caption: "Guest-to-cashier workflow & documented QA status (placeholder)",
        isPlaceholder: true,
      },
    ],
    demoVideoLabel: "Record a staging walkthrough of QR ordering -> KDS ticket -> POS flow (with test data only).",
    caseStudy: {
      overview:
        "TapMenu 2.0 explores a unified multi-platform operating system for restaurants, linking guest QR menus, waiter mobile apps, kitchen displays, and cashier billing around a shared multi-tenant Supabase backend.",
      problem:
        "Small and mid-sized restaurants frequently juggle disconnected ordering menus, paper kitchen slips, and separate billing counters—slowing table turnover and creating order mismatches.",
      motivation:
        "Built to understand how real-time operational software must coordinate multiple roles (guest, waiter, kitchen, cashier) across web, Android, and desktop surfaces simultaneously.",
      architectureSummary:
        "A Next.js web surface handles QR ordering and browser dashboards, Kotlin with Jetpack Compose powers the Android waiter client, and Electron packages the Windows POS experience. Supabase backs authentication, multi-tenant data, and live updates.",
      architectureNodes: [
        { id: "qr", label: "QR Web Menu", sublabel: "Next.js guest flow", layer: "client" },
        { id: "android", label: "Waiter Android", sublabel: "Kotlin + Compose", layer: "client" },
        { id: "electron", label: "Desktop POS", sublabel: "Electron + GST billing", layer: "client" },
        { id: "kds", label: "Kitchen Display", sublabel: "Live ticket queue", layer: "core" },
        { id: "supabase", label: "Supabase Backend", sublabel: "Multi-tenant DB & Auth", layer: "data" },
      ],
      architectureEdges: [
        { from: "qr", to: "supabase", label: "order" },
        { from: "android", to: "supabase", label: "table sync" },
        { from: "supabase", to: "kds", label: "tickets" },
        { from: "electron", to: "supabase", label: "billing" },
      ],
      engineeringChallenges: [
        "Coordinating state across three separate client codebases (Next.js, Kotlin/Compose, Electron).",
        "Designing multi-tenant isolation and strict role boundaries between guests, staff, and admins.",
        "Protecting paid invoices and financial state transitions from unauthorized modification.",
      ],
      testingAndVerification:
        "Previous independent QA surfaced critical security and financial-integrity defects—specifically role escalation and paid-bill modification. Because those findings have not been presented here as resolved and re-audited, this project is explicitly marked In Development and is NOT claimed to be production-secure or release-ready.",
      lessonsLearned: [
        "Client-side workflow checks are never sufficient for multi-tenant authorization or billing immutability.",
        "Independent adversarial QA is essential before claiming any financial software is ready for real restaurants.",
      ],
    },
  },
  {
    slug: "schoolride",
    title: "SCHOOLRIDE",
    shortTitle: "SchoolRide",
    tier: "flagship",
    tagline: "Smarter school transportation.",
    summary:
      "A school transportation management and safety platform coordinating parent, driver, and attendant workflows with GPS tracking, route management, handover verification, and offline support.",
    statuses: ["LOCAL PROTOTYPE", "IN DEVELOPMENT"],
    technologies: ["React Native", "Expo", "SQLite", "GIS", "Supabase"],
    features: [
      "Separate parent, driver, and attendant mobile workflows",
      "GPS tracking and route management with GIS support",
      "Safety handover verification checkpoints",
      "Offline-first SQLite caching for low-connectivity routes",
      "Location management synced with Supabase",
    ],
    notice: {
      tone: "info",
      title: "Local Development Status",
      body: "SchoolRide is a locally verified development project. No public deployment or APK URL is published yet.",
    },
    coverImage: "/images/projects/schoolride/hero.svg",
    screenshots: [
      {
        src: "/images/projects/schoolride/hero.svg",
        alt: "SchoolRide GIS route and role workflows placeholder mockup",
        caption: "Parent, driver & attendant workflow map (placeholder)",
        isPlaceholder: true,
      },
      {
        src: "/images/projects/schoolride/route-safety.svg",
        alt: "SchoolRide safety handover and offline SQLite queue mockup",
        caption: "Safety handover & offline SQLite sync pipeline (placeholder)",
        isPlaceholder: true,
      },
    ],
    demoVideoLabel: "Record an Expo simulator or device walkthrough demonstrating driver route check-ins and offline sync.",
    caseStudy: {
      overview:
        "SchoolRide models end-to-end school bus safety and coordination by giving parents, drivers, and bus attendants dedicated mobile workflows built with React Native, Expo, SQLite, GIS utilities, and Supabase.",
      problem:
        "Daily school commutes depend on unreliable phone calls and manual attendance sheets. Poor cellular reception along transit routes makes cloud-only tracking apps fragile.",
      motivation:
        "Designed to explore how safety-critical mobile logistics software can stay dependable offline while keeping handover verification auditable across three distinct user roles.",
      architectureSummary:
        "A React Native + Expo application provides role-specific interfaces backed by local SQLite storage for uninterrupted pickup/drop-off logging. When connectivity returns, batched location and handover records synchronize with Supabase.",
      architectureNodes: [
        { id: "parent", label: "Parent App", sublabel: "Tracking & status", layer: "client" },
        { id: "driver", label: "Driver / Attendant", sublabel: "React Native + Expo", layer: "client" },
        { id: "sqlite", label: "SQLite Offline Queue", sublabel: "Local handovers", layer: "data" },
        { id: "gis", label: "GIS & GPS Layer", sublabel: "Routes & stops", layer: "core" },
        { id: "supabase", label: "Supabase Cloud", sublabel: "Sync & records", layer: "data" },
      ],
      architectureEdges: [
        { from: "driver", to: "sqlite", label: "offline log" },
        { from: "driver", to: "gis", label: "GPS fixes" },
        { from: "sqlite", to: "supabase", label: "sync" },
        { from: "supabase", to: "parent", label: "updates" },
      ],
      engineeringChallenges: [
        "Designing handover verification that works instantaneously when cellular data drops mid-route.",
        "Representing routes, stops, and live location updates clearly for non-technical staff and parents.",
        "Keeping local SQLite state consistent with server records during intermittent reconnects.",
      ],
      testingAndVerification:
        "Locally verified development prototype running in local/Expo environments. No public deployment, app-store release, or APK link is claimed.",
      lessonsLearned: [
        "Operational safety apps must design offline error states before visual polish.",
        "Role-focused screens reduce friction far more effectively than one overloaded dashboard.",
      ],
    },
  },
  {
    slug: "truelabel",
    title: "TRUELABEL",
    shortTitle: "TrueLabel",
    tier: "flagship",
    tagline: "Know what's inside your food.",
    summary:
      "An Indian food ingredient and nutrition scanning web application with barcode scanning, ingredient decoding, nutrition analysis, product comparisons, and healthier alternatives.",
    statuses: ["LIVE"],
    technologies: ["JavaScript", "ZXing", "Open Food Facts"],
    features: [
      "Browser-based barcode scanning via ZXing",
      "Plain-language ingredient decoding for Indian packaged foods",
      "Nutrition analysis and key label breakdowns",
      "Side-by-side product comparisons",
      "Healthier alternative suggestions",
    ],
    liveUrl: "https://truelable.vercel.app",
    repoUrl: "https://github.com/satyarongali07/truelable",
    coverImage: "/images/projects/truelabel/hero.svg",
    screenshots: [
      {
        src: "/images/projects/truelabel/hero.svg",
        alt: "TrueLabel barcode viewfinder and decoded nutrition label placeholder mockup",
        caption: "Barcode scanning & nutrition breakdown UI (placeholder)",
        isPlaceholder: true,
      },
      {
        src: "/images/projects/truelabel/scanner.svg",
        alt: "TrueLabel ZXing to Open Food Facts scan pipeline diagram",
        caption: "Camera -> ZXing -> Open Food Facts decoding pipeline (placeholder)",
        isPlaceholder: true,
      },
    ],
    demoVideoLabel: "Record a short mobile scan clip showing barcode detection and product comparison.",
    caseStudy: {
      overview:
        "TrueLabel helps consumers quickly interpret packaged food labels in India by scanning product barcodes in the browser and turning dense ingredient lists into readable nutrition breakdowns and comparisons.",
      problem:
        "Front-of-pack marketing often obscures sugar, additive, and nutrition details printed in fine text on the back of packaged foods.",
      motivation:
        "Built as a practical everyday utility that runs directly in the browser with no app install—leveraging open nutrition data and fast barcode decoding.",
      architectureSummary:
        "A lightweight JavaScript client integrates ZXing for real-time camera barcode decoding, fetches product metadata from Open Food Facts, parses ingredient and nutrition fields, and surfaces side-by-side comparisons and alternatives.",
      architectureNodes: [
        { id: "camera", label: "Mobile Camera", sublabel: "Live video stream", layer: "client" },
        { id: "zxing", label: "ZXing Decoder", sublabel: "Barcode extraction", layer: "core" },
        { id: "off", label: "Open Food Facts", sublabel: "Product & nutrition API", layer: "external" },
        { id: "parser", label: "Label Analyzer", sublabel: "Ingredients & compare", layer: "core" },
        { id: "ui", label: "Nutrition View", sublabel: "Healthier swaps", layer: "client" },
      ],
      architectureEdges: [
        { from: "camera", to: "zxing", label: "frames" },
        { from: "zxing", to: "off", label: "EAN/UPC" },
        { from: "off", to: "parser", label: "JSON" },
        { from: "parser", to: "ui", label: "decoded" },
      ],
      engineeringChallenges: [
        "Dealing with inconsistent lighting, curved packaging, and glossy wrappers during webcam barcode scanning.",
        "Handling incomplete or variably formatted Indian product entries in open nutrition datasets.",
        "Presenting ingredient information neutrally and clearly on small mobile screens.",
      ],
      testingAndVerification:
        "Live web deployment is available at truelable.vercel.app with source code published on GitHub. Coverage of individual SKUs depends on Open Food Facts database entries.",
      lessonsLearned: [
        "Open data APIs shine when paired with clear fallback states for missing entries.",
        "Instant mobile usability matters more than heavy backend infrastructure for consumer scanners.",
      ],
    },
  },
  // SECONDARY PROJECTS
  {
    slug: "hand-cricket",
    title: "HAND CRICKET OMEGLE",
    shortTitle: "Hand Cricket",
    tier: "secondary",
    tagline: "Computer-vision-powered multiplayer hand cricket.",
    summary:
      "Play classic hand cricket online against another player using webcam hand gesture recognition powered by MediaPipe, multiplayer rooms, WebRTC video, and a CRT-inspired interface.",
    statuses: ["LIVE"],
    technologies: ["MediaPipe", "WebRTC", "React", "JavaScript"],
    features: [
      "Real-time webcam hand gesture recognition with MediaPipe",
      "Multiplayer rooms with peer-to-peer WebRTC connection",
      "Retro CRT-inspired visual interface",
    ],
    liveUrl: "https://handcricket-omega.vercel.app",
    repoUrl: "https://github.com/satyarongali09-sudo/handcricket",
    coverImage: "/images/projects/experiments/cv-handcricket.svg",
    screenshots: [
      {
        src: "/images/projects/experiments/cv-handcricket.svg",
        alt: "Hand Cricket Omegle CRT interface preview placeholder",
        caption: "CRT webcam match room preview (replace with screenshot)",
        isPlaceholder: true,
      },
    ],
    demoVideoLabel: "Add a short two-player gesture recognition match clip.",
    caseStudy: {
      overview:
        "A playful multiplayer browser game bringing nostalgic schoolyard hand cricket online using webcam gesture tracking and peer-to-peer video.",
      problem:
        "Browser games rarely mix real-time computer vision with live social video while staying responsive.",
      motivation:
        "Combining MediaPipe landmarks with WebRTC rooms was a fun engineering excuse to explore both vision inference and low-latency peer connections in the browser.",
      architectureSummary:
        "MediaPipe extracts hand landmarks directly in the client browser while WebRTC handles room video/state exchange between opponents inside a CRT-styled UI.",
      architectureNodes: [
        { id: "cam", label: "Webcam Stream", sublabel: "Local capture", layer: "client" },
        { id: "mp", label: "MediaPipe", sublabel: "Gesture count", layer: "core" },
        { id: "rtc", label: "WebRTC Peer", sublabel: "Rooms & video", layer: "external" },
        { id: "crt", label: "CRT Match UI", sublabel: "Score & turns", layer: "client" },
      ],
      architectureEdges: [
        { from: "cam", to: "mp", label: "frames" },
        { from: "mp", to: "crt", label: "run/out" },
        { from: "rtc", to: "crt", label: "opponent" },
      ],
      engineeringChallenges: [
        "Stabilizing finger-count classification across different hand angles and webcams.",
        "Synchronizing turn timing between peers over WebRTC connections.",
      ],
      testingAndVerification:
        "Deployed live at handcricket-omega.vercel.app with public repository on GitHub.",
      lessonsLearned: [
        "Visual feedback for detected gestures is essential so players trust the vision model.",
      ],
    },
  },
  {
    slug: "moviegoblin",
    title: "MOVIEGOBLIN / WORDGOBLIN",
    shortTitle: "MovieGoblin",
    tier: "secondary",
    tagline: "Daily semantic guessing games.",
    summary:
      "Daily guessing games featuring progressive clue systems, semantic similarity meters, guessing mechanics, and Supabase authentication.",
    statuses: ["LIVE"],
    technologies: ["Next.js", "React", "Supabase", "TypeScript"],
    features: [
      "Daily puzzle loop with progressive clue systems",
      "Semantic similarity meter guiding player guesses",
      "Supabase authentication integration",
    ],
    liveUrl: "https://movie-goblin.vercel.app",
    repoUrl: "https://github.com/satyarongali09-sudo/MovieGoblin",
    coverImage: "/images/projects/experiments/generative.svg",
    screenshots: [
      {
        src: "/images/projects/experiments/generative.svg",
        alt: "MovieGoblin daily semantic guessing game placeholder",
        caption: "Replace with live MovieGoblin / WordGoblin gameplay screenshot",
        isPlaceholder: true,
      },
    ],
    demoVideoLabel: "Add a quick clip demonstrating clue reveals and the similarity meter.",
    caseStudy: {
      overview:
        "MovieGoblin / WordGoblin turns daily trivia into a hot-or-cold semantic guessing loop with clues, similarity feedback, and optional authenticated state via Supabase.",
      problem:
        "Binary right/wrong trivia games end too quickly and offer little feedback between guesses.",
      motivation:
        "Exploring how similarity scoring and gradual hints make daily web games replayable and rewarding.",
      architectureSummary:
        "Web frontend manages daily rounds, clue progression, and similarity meter rendering backed by Supabase authentication.",
      architectureNodes: [
        { id: "ui", label: "Game Frontend", sublabel: "Clues & meter", layer: "client" },
        { id: "score", label: "Similarity Logic", sublabel: "Guess feedback", layer: "core" },
        { id: "auth", label: "Supabase Auth", sublabel: "Player accounts", layer: "data" },
      ],
      architectureEdges: [
        { from: "ui", to: "score", label: "guess" },
        { from: "score", to: "ui", label: "rank" },
        { from: "ui", to: "auth", label: "session" },
      ],
      engineeringChallenges: [
        "Tuning clue pacing so rounds feel fair without giving away the answer immediately.",
      ],
      testingAndVerification:
        "Live deployment at movie-goblin.vercel.app with source code published on GitHub.",
      lessonsLearned: [
        "Fast feedback loops and readable similarity cues drive engagement in daily games.",
      ],
    },
  },
  {
    slug: "unified-ai-orchestrator",
    title: "UNIFIED AI ENGINEERING ORCHESTRATOR",
    shortTitle: "AI Orchestrator",
    tier: "secondary",
    tagline: "Local multi-framework AI orchestration prototype.",
    summary:
      "A local AI orchestration prototype integrating LangGraph, Pydantic AI, LlamaIndex, and Smolagents with Docker isolation, human approval gates, SQLite checkpoints, and MCP integration.",
    statuses: ["LOCAL PROTOTYPE"],
    technologies: [
      "LangGraph",
      "Pydantic AI",
      "LlamaIndex",
      "Smolagents",
      "Docker",
      "SQLite",
      "Pytest",
    ],
    features: [
      "Stateful workflow routing combining LangGraph, Pydantic AI, LlamaIndex, and Smolagents",
      "Docker isolation for safer tool/code execution boundaries",
      "Human approval gates before higher-risk operations",
      "SQLite checkpoint persistence for resumable runs",
      "Model Context Protocol (MCP) tool integration",
    ],
    notice: {
      tone: "info",
      title: "Local Prototype / Audited Architecture",
      body: "Runs locally as an engineering architecture prototype. No public hosted URL is published.",
    },
    coverImage: "/images/projects/experiments/generative.svg",
    screenshots: [
      {
        src: "/images/projects/experiments/generative.svg",
        alt: "Unified AI Engineering Orchestrator architecture preview placeholder",
        caption: "Replace with graph diagram or terminal run screenshot",
        isPlaceholder: true,
      },
    ],
    demoVideoLabel: "Optional local screen capture showing SQLite checkpointing and human approval gate pause/resume.",
    caseStudy: {
      overview:
        "An exploratory local architecture uniting specialized Python agent frameworks behind typed boundaries, isolated Docker execution, durable SQLite checkpoints, and human-in-the-loop approval gates.",
      problem:
        "Single-prompt agent loops often mix planning, retrieval, and shell execution with little observability, weak typing, or missing pause/approval checkpoints.",
      motivation:
        "Built to study how different agent libraries complement one another under strict safety and state-persistence constraints.",
      architectureSummary:
        "LangGraph coordinates graph state and checkpoints in SQLite, Pydantic AI validates structured outputs, LlamaIndex supports retrieval, Smolagents executes bounded code, Docker isolates runtimes, and MCP exposes standardized tools.",
      architectureNodes: [
        { id: "lg", label: "LangGraph", sublabel: "State & SQLite ckpt", layer: "core" },
        { id: "pai", label: "Pydantic AI", sublabel: "Typed outputs", layer: "core" },
        { id: "li", label: "LlamaIndex", sublabel: "Retrieval", layer: "data" },
        { id: "sa", label: "Smolagents", sublabel: "Docker sandbox", layer: "external" },
        { id: "hitl", label: "Approval Gate", sublabel: "MCP tools", layer: "client" },
      ],
      architectureEdges: [
        { from: "lg", to: "pai", label: "schema" },
        { from: "lg", to: "li", label: "context" },
        { from: "lg", to: "sa", label: "isolated run" },
        { from: "lg", to: "hitl", label: "interrupt" },
      ],
      engineeringChallenges: [
        "Defining clean contracts across four distinct AI frameworks without leaking internal state.",
        "Ensuring human approval gates pause cleanly and survive process restarts via SQLite checkpoints.",
      ],
      testingAndVerification:
        "Audited local prototype architecture. No live public URL or benchmark score is fabricated.",
      lessonsLearned: [
        "Explicit approval gates and durable checkpoints turn unpredictable LLM loops into inspectable workflows.",
      ],
    },
  },
  {
    slug: "friday",
    title: "FRIDAY",
    shortTitle: "Friday Assistant",
    tier: "secondary",
    tagline: "Multilingual Windows voice assistant.",
    summary:
      "A desktop voice assistant built on Electron with English, Hindi, and Hinglish support, Tesseract WASM OCR, and native Windows integrations. Derived from and credits the original open-source Syam / syam_skydive project.",
    statuses: ["LOCAL PROTOTYPE"],
    technologies: ["Electron", "Tesseract", "JavaScript", "Gemini API"],
    features: [
      "Multilingual voice support across English, Hindi, and Hinglish",
      "Client-side OCR powered by Tesseract WASM",
      "Native Windows desktop integrations via Electron",
      "Explicit open-source attribution preserved",
    ],
    repoUrl: "https://github.com/satyarongali07/friday",
    notice: {
      tone: "info",
      title: "Open-Source Attribution",
      body: "This project is derived from and credits the original open-source Syam / syam_skydive project. Attribution is intentionally preserved.",
    },
    coverImage: "/images/projects/dayslip/desktop-sync.svg",
    screenshots: [
      {
        src: "/images/projects/dayslip/desktop-sync.svg",
        alt: "Friday multilingual Windows voice assistant placeholder",
        caption: "Replace with live Friday Electron desktop screenshot",
        isPlaceholder: true,
      },
    ],
    demoVideoLabel: "Add a short clip demonstrating Hinglish voice commands and Tesseract OCR capture.",
    caseStudy: {
      overview:
        "Friday extends a community open-source Windows voice assistant base with multilingual English, Hindi, and Hinglish interaction, Tesseract WASM OCR, and native Windows integrations inside Electron.",
      problem:
        "Most desktop assistants assume English-only commands and rely on heavy cloud vision calls just to read text on screen.",
      motivation:
        "Exploring natural multilingual voice control alongside on-device OCR for everyday Windows workflows—while honoring open-source lineage.",
      architectureSummary:
        "Electron wraps desktop integrations and UI triggers; Tesseract WASM performs local OCR on captured regions; voice and language handling supports English, Hindi, and Hinglish.",
      architectureNodes: [
        { id: "voice", label: "Voice Input", sublabel: "EN / HI / Hinglish", layer: "client" },
        { id: "electron", label: "Electron Shell", sublabel: "Windows integration", layer: "core" },
        { id: "ocr", label: "Tesseract WASM", sublabel: "On-device OCR", layer: "core" },
      ],
      architectureEdges: [
        { from: "voice", to: "electron", label: "command" },
        { from: "electron", to: "ocr", label: "screen text" },
      ],
      engineeringChallenges: [
        "Handling code-switched Hinglish queries reliably alongside English and Hindi.",
        "Packaging Tesseract WASM cleanly inside an Electron desktop runtime.",
      ],
      testingAndVerification:
        "Local desktop prototype with source available at github.com/satyarongali07/friday. Derived from and credits the original open-source Syam / syam_skydive project.",
      lessonsLearned: [
        "Good open-source forks clearly document upstream authorship and focus contributions on meaningful workflow extensions.",
      ],
    },
  },
  // CREATIVE PROJECTS
  {
    slug: "mcu-timeline",
    title: "MCU TIMELINE",
    shortTitle: "MCU Timeline",
    tier: "creative",
    tagline: "Interactive Marvel universe explorer.",
    summary:
      "An interactive timeline and explorer built to navigate Marvel Cinematic Universe releases, phases, and connections.",
    statuses: ["EXPERIMENTAL"],
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    features: [
      "Chronological and release-order exploration",
      "Interactive visual timeline browsing",
    ],
    repoUrl: "https://github.com/satyarongali09-sudo/mcu-timeline",
    coverImage: "/images/projects/experiments/generative.svg",
    screenshots: [
      {
        src: "/images/projects/experiments/generative.svg",
        alt: "MCU Timeline interactive explorer placeholder",
        caption: "Replace with MCU Timeline screenshot",
        isPlaceholder: true,
      },
    ],
    demoVideoLabel: "Optional scroll/interaction clip of the timeline explorer.",
    caseStudy: {
      overview:
        "A creative frontend explorer designed to make browsing the sprawling Marvel Cinematic Universe timeline intuitive and engaging.",
      problem:
        "Dense franchise wikis make it difficult to visually follow phase progression and narrative order at a glance.",
      motivation:
        "Practicing structured timeline UI design and interactive filtering around a topic fun to explore.",
      architectureSummary:
        "Client-side interactive timeline interface with structured dataset and responsive browsing views.",
      architectureNodes: [
        { id: "data", label: "Structured Timeline Data", sublabel: "Movies & series", layer: "data" },
        { id: "ui", label: "Interactive Explorer", sublabel: "Filtering & cards", layer: "client" },
      ],
      architectureEdges: [{ from: "data", to: "ui", label: "render" }],
      engineeringChallenges: [
        "Keeping dense multi-phase timeline navigation readable on smaller screens.",
      ],
      testingAndVerification: "Source code available on GitHub at satyarongali09-sudo/mcu-timeline.",
      lessonsLearned: [
        "Strong typographic hierarchy keeps dense chronological interfaces scannable.",
      ],
    },
  },
  {
    slug: "fight-club",
    title: "FIGHT CLUB CINEMATIC LANDING PAGE",
    shortTitle: "Fight Club Page",
    tier: "creative",
    tagline: "Creative cinematic frontend experiment.",
    summary:
      "A moody, art-directed cinematic web experiment focused on pacing, visual drama, motion choreography, and editorial typography.",
    statuses: ["LIVE", "EXPERIMENTAL"],
    technologies: ["React", "GSAP", "Motion", "Tailwind CSS"],
    features: [
      "Cinematic scroll choreography and pacing",
      "Editorial visual direction and expressive typography",
      "Live web deployment",
    ],
    liveUrl: "https://fight-club-cinematic-website.vercel.app",
    repoUrl: "https://github.com/satyarongali09-sudo/fight-club-cinematic-website",
    coverImage: "/images/projects/experiments/generative.svg",
    screenshots: [
      {
        src: "/images/projects/experiments/generative.svg",
        alt: "Fight Club cinematic landing page placeholder",
        caption: "Replace with screenshot from fight-club-cinematic-website.vercel.app",
        isPlaceholder: true,
      },
    ],
    demoVideoLabel: "Record a smooth scroll capture of the cinematic transitions.",
    caseStudy: {
      overview:
        "A creative engineering sandbox testing how film-inspired pacing, dramatic contrast, and motion timing translate into a responsive browser experience.",
      problem:
        "Standard SaaS landing page templates flatten mood, rhythm, and editorial storytelling.",
      motivation:
        "Pushing frontend craft beyond utilitarian grids toward atmospheric web design.",
      architectureSummary:
        "Static frontend application orchestrated around scroll cues, typographic scale shifts, and CSS/motion transitions.",
      architectureNodes: [
        { id: "scene", label: "Editorial Sections", sublabel: "Pacing & type", layer: "client" },
        { id: "motion", label: "Motion Layer", sublabel: "Scroll choreography", layer: "core" },
      ],
      architectureEdges: [{ from: "motion", to: "scene", label: "transforms" }],
      engineeringChallenges: [
        "Balancing dramatic visual transitions with smooth performance across browsers.",
      ],
      testingAndVerification:
        "Live at fight-club-cinematic-website.vercel.app with repository on GitHub.",
      lessonsLearned: [
        "Restraint and rhythm carry more cinematic weight than stacking visual effects.",
      ],
    },
  },
  {
    slug: "generative-art",
    title: "GENERATIVE ART & 3D SCROLL STORIES",
    shortTitle: "Generative & 3D",
    tier: "creative",
    tagline: "p5.js, Three.js, WebGL shaders & interactive scrolling.",
    summary:
      "A collection of local creative coding experiments spanning p5.js generative sketches, Three.js scenes, custom WebGL shaders, and interactive scroll narratives.",
    statuses: ["LOCAL PROTOTYPE", "EXPERIMENTAL"],
    technologies: ["Three.js", "WebGL", "GSAP", "JavaScript"],
    features: [
      "p5.js generative studies and algorithmic textures",
      "Three.js scenes and interactive 3D geometry",
      "Custom WebGL shader experiments",
      "Interactive scrolling story prototypes",
    ],
    notice: {
      tone: "info",
      title: "Local Verified Prototypes",
      body: "These sketches run as local prototypes. No separate public deployment URLs are claimed; interactive canvas demos are embedded inside the Experiments window.",
    },
    coverImage: "/images/projects/experiments/generative.svg",
    screenshots: [
      {
        src: "/images/projects/experiments/generative.svg",
        alt: "Generative art and WebGL shader placeholder",
        caption: "Local p5.js / Three.js / WebGL study slot",
        isPlaceholder: true,
      },
    ],
    demoVideoLabel: "Optional screen capture of WebGL shader and 3D scroll story interactions.",
    caseStudy: {
      overview:
        "An ongoing creative coding lab exploring mathematics, noise fields, custom shaders, and scroll-linked 3D storytelling directly in the browser.",
      problem:
        "Learning graphics programming and creative interaction requires small focused prototypes rather than bloated full applications.",
      motivation:
        "Treating code as a visual medium to strengthen intuition for motion, shaders, and rendering performance.",
      architectureSummary:
        "Standalone browser canvas sketches using p5.js, Three.js, and WebGL shaders—with lightweight live HTML5 Canvas experiments recreated inside SATYA.OS.",
      architectureNodes: [
        { id: "math", label: "Noise & Math Fields", sublabel: "p5.js / JS", layer: "core" },
        { id: "gpu", label: "Three.js / WebGL", sublabel: "Shaders & meshes", layer: "core" },
        { id: "scroll", label: "Scroll Narrative", sublabel: "Interactive viewport", layer: "client" },
      ],
      architectureEdges: [
        { from: "math", to: "gpu", label: "uniforms" },
        { from: "scroll", to: "gpu", label: "progress" },
      ],
      engineeringChallenges: [
        "Keeping frame rates responsive while honoring reduced-motion preferences.",
      ],
      testingAndVerification:
        "Local verified prototypes; live lightweight canvas studies run directly inside the SATYA.OS Experiments app.",
      lessonsLearned: [
        "Simple harmonic math and disciplined color palettes produce stronger visuals than noisy particle dumps.",
      ],
    },
  },
];

export const FLAGSHIP_PROJECTS = PROJECTS.filter((p) => p.tier === "flagship");
export const SECONDARY_PROJECTS = PROJECTS.filter((p) => p.tier === "secondary");
export const CREATIVE_PROJECTS = PROJECTS.filter((p) => p.tier === "creative");

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
