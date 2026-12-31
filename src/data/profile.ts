export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  tag: string;
  aspect: "portrait" | "landscape";
  rotation: number;
}

export const PROFILE = {
  productName: "SATYA.OS",
  name: "Satya",
  headline: "Hey, I'm Satya.",
  subheading: "I build digital products.",
  supportingText:
    "Exploring the intersection of AI, software engineering and creative technology.",
  positioning: "AI Engineer / Product Engineer / Creative Developer",
  tagline: "I turn ideas into digital products.",
  intro: [
    "I'm a Computer Science and Engineering student who builds digital products across web, mobile, desktop and AI.",
    "I enjoy combining software engineering, product thinking and creative technology to turn ideas into working products.",
  ],
  education: {
    degree: "B.Tech Computer Science and Engineering",
    year: "Second-year student",
    expectedGraduation: "2029",
  },
  interests: [
    "Building products",
    "Creative technology",
    "Artificial intelligence",
  ],
  whatIBuild: [
    "Cross-platform web, Android, and Windows desktop applications",
    "Practical consumer utilities with offline-first data flows",
    "AI orchestration prototypes and computer-vision experiments",
    "Expressive interactive interfaces and creative coding studies",
  ],
  whatIAmLearning: [
    "Hardening multi-tenant backend authorization and transactional integrity",
    "Reliable offline-to-cloud synchronization and conflict resolution",
    "Evaluation-driven AI agent workflows and MCP tool integration",
    "Real-time WebGL shaders and interactive 3D storytelling",
  ],
  availability: {
    status: "Open to opportunities",
    detail:
      "Open to internships, collaborations and interesting engineering opportunities.",
  },
  contact: {
    email: "satyarongali09@gmail.com",
    githubPrimary: "https://github.com/satyarongali09-sudo",
    githubSecondary: "https://github.com/satyarongali07",
    // Editable LinkedIn configuration field.
    // Replace with your public profile URL (e.g. "https://www.linkedin.com/in/your-handle")
    // and set linkedinConfigured to true. Do not use a LinkedIn settings URL.
    linkedinUrl: "https://www.linkedin.com/in/sai-satya-teja-rongali-03448238b",
    linkedinConfigured: true,
    linkedinPlaceholderLabel: "LinkedIn profile URL (editable in src/data/profile.ts)",
  },
  resume: {
    pdfPath: "/resume/satya-resume.pdf",
    // Flip to true after dropping your PDF at public/resume/satya-resume.pdf
    hasResumePdf: false,
  },
  photos: {
    mainPortrait: "/images/profile/satya-main-v2.jpg",
    mainPortraitAlt: "Dithered black and white studio portrait of Satya",
    deskPlaceholder: "/images/about/desk-placeholder.svg",
  },
  gallery: [
    {
      id: "scrapbook-01",
      src: "/images/scrapbook/scrapbook-01.jpg",
      alt: "Candid night side profile photograph of Satya wearing glasses and a blue plaid shirt",
      caption: "After-hours campus night · candid frame",
      tag: "NIGHT_01",
      aspect: "portrait",
      rotation: -2.2,
    },
    {
      id: "scrapbook-02",
      src: "/images/scrapbook/scrapbook-02.jpg",
      alt: "High-angle candid photograph of Satya in a crowded outdoor event",
      caption: "Between builds · in the middle of the crowd",
      tag: "FRAME_02",
      aspect: "portrait",
      rotation: 1.8,
    },
    {
      id: "scrapbook-03",
      src: "/images/scrapbook/scrapbook-03.jpg",
      alt: "Mixed-media scrapbook collage featuring Satya with cobalt brush strokes and coral botanical cutouts",
      caption: "Collage study · cobalt, coral & botanical green",
      tag: "ZINE_03",
      aspect: "landscape",
      rotation: -1.1,
    },
  ] as GalleryPhoto[],
} as const;
