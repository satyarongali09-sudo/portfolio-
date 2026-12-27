import type { Metadata, Viewport } from "next";
import {
  Space_Grotesk,
  Instrument_Serif,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
  Caveat,
} from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://satya-os.vercel.app"),
  title: {
    default: "SATYA.OS — Satya | AI Engineer & Product Engineer",
    template: "%s | SATYA.OS",
  },
  description:
    "I turn ideas into digital products. Personal developer portfolio of Satya — Computer Science and Engineering student building across web, mobile, desktop, and AI.",
  keywords: [
    "Satya",
    "SATYA.OS",
    "AI Engineer",
    "Product Engineer",
    "Creative Developer",
    "Portfolio",
    "Next.js",
    "TypeScript",
    "React Native",
  ],
  authors: [{ name: "Satya", url: "https://github.com/satyarongali09-sudo" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "SATYA.OS",
    title: "SATYA.OS — I turn ideas into digital products.",
    description:
      "Interactive Windows XP-inspired desktop portfolio, editorial scrapbook, and structured engineering case studies by Satya.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SATYA.OS — Satya | AI Engineer & Product Engineer",
    description:
      "I turn ideas into digital products. Building across web, mobile, desktop, and AI.",
  },
};

export const viewport: Viewport = {
  themeColor: "#2455C5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} ${caveat.variable}`}
    >
      <body className="font-sans antialiased bg-paper text-ink selection:bg-cobalt selection:text-paper">
        {children}
      </body>
    </html>
  );
}
