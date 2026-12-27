export interface ExperimentItem {
  id: string;
  title: string;
  category: string;
  kind: "interactive-flow" | "interactive-wave" | "preview";
  description: string;
  tech: string[];
  status: "LIVE DEMO" | "LIVE" | "LOCAL PROTOTYPE" | "EXPERIMENTAL";
  previewImage?: string;
  liveUrl?: string;
  projectSlug?: string;
}

export const EXPERIMENTS: ExperimentItem[] = [
  {
    id: "flow-field",
    title: "Harmonic Flow Field",
    category: "Generative Art",
    kind: "interactive-flow",
    description:
      "Interactive HTML5 Canvas vector field in SATYA.OS cobalt, coral, and botanical ink. Adjust speed or density and click to reseed.",
    tech: ["Canvas 2D", "Math Fields", "Interactive"],
    status: "LIVE DEMO",
  },
  {
    id: "wave-mesh",
    title: "Isometric 3D Wave Grid",
    category: "3D Interaction",
    kind: "interactive-wave",
    description:
      "Lightweight 3D projected wireframe surface driven by phase interference. Drag across or adjust frequency to warp the mesh.",
    tech: ["3D Projection", "Canvas", "Motion"],
    status: "LIVE DEMO",
  },
  {
    id: "cv-cricket",
    title: "Hand Cricket Omegle",
    category: "Computer Vision",
    kind: "preview",
    description:
      "Webcam gesture recognition with MediaPipe and peer-to-peer WebRTC rooms wrapped in a CRT-styled interface.",
    tech: ["MediaPipe", "WebRTC"],
    status: "LIVE",
    previewImage: "/images/projects/experiments/cv-handcricket.svg",
    liveUrl: "https://handcricket-omega.vercel.app",
    projectSlug: "hand-cricket",
  },
  {
    id: "fight-club-exp",
    title: "Fight Club Cinematic Page",
    category: "Creative Coding",
    kind: "preview",
    description:
      "Editorial motion study exploring atmospheric pacing, typography scale shifts, and cinematic scroll transitions.",
    tech: ["GSAP", "Motion", "Tailwind CSS"],
    status: "LIVE",
    previewImage: "/images/projects/experiments/generative.svg",
    liveUrl: "https://fight-club-cinematic-website.vercel.app",
    projectSlug: "fight-club",
  },
  {
    id: "webgl-scroll",
    title: "WebGL Shaders & 3D Scroll Stories",
    category: "Interactive Prototypes",
    kind: "preview",
    description:
      "Local experiments combining p5.js sketches, Three.js geometry, custom fragment shaders, and scroll-linked narrative beats.",
    tech: ["p5.js", "Three.js", "WebGL"],
    status: "LOCAL PROTOTYPE",
    previewImage: "/images/projects/experiments/generative.svg",
    projectSlug: "generative-art",
  },
];
