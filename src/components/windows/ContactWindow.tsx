"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Briefcase,
  Camera,
  Check,
  Copy,
  ExternalLink,
  Film,
  Github,
  Mail,
  MessageCircle,
  Phone,
  QrCode,
  X,
} from "lucide-react";
import { PROFILE } from "@/data/profile";

type ContactChannelId =
  | "whatsapp"
  | "phone"
  | "linkedin"
  | "github"
  | "instagram"
  | "letterboxd";

const PHONE_DISPLAY = "+91 7093915878";
const WHATSAPP_BASE_URL = "https://wa.me/917093915878";
const PHONE_TEL_URL = "tel:+917093915878";
const DEFAULT_WHATSAPP_MSG =
  "Hey Satya! I found your portfolio and wanted to connect.";
const INSTAGRAM_URL = "https://www.instagram.com/urstrulysatya07";
const LETTERBOXD_URL = "https://letterboxd.com/satyyyyyy/qr/?optionalTracking=off";

interface ChannelCardSpec {
  id: ContactChannelId;
  title: string;
  subtitle: string;
  description: string;
  cta: string;
  icon: typeof MessageCircle;
  accentBg: string;
  accentBorder: string;
  accentText: string;
}

const CHANNELS: ChannelCardSpec[] = [
  {
    id: "whatsapp",
    title: "WhatsApp",
    subtitle: "Got something to discuss?",
    description:
      "The easiest way to reach me. Drop a message — no formal introduction required.",
    cta: "START A CONVERSATION",
    icon: MessageCircle,
    accentBg: "bg-[#ecfdf3]",
    accentBorder: "border-[#86efac]",
    accentText: "text-[#15803d]",
  },
  {
    id: "phone",
    title: "Call Me",
    subtitle: "Prefer a good old-fashioned conversation?",
    description: "Feel free to give me a call.",
    cta: "GIVE ME A CALL",
    icon: Phone,
    accentBg: "bg-[#eef4ff]",
    accentBorder: "border-[#b7ccf5]",
    accentText: "text-[#0054e3]",
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    subtitle: "Let's connect professionally.",
    description:
      "For internships, opportunities, collaborations, and professional conversations.",
    cta: "CONNECT ON LINKEDIN",
    icon: Briefcase,
    accentBg: "bg-[#eff6ff]",
    accentBorder: "border-[#93c5fd]",
    accentText: "text-[#0a66c2]",
  },
  {
    id: "github",
    title: "GitHub",
    subtitle: "Curious about what I build?",
    description:
      "Explore my repositories, experiments, and development work.",
    cta: "EXPLORE MY GITHUB",
    icon: Github,
    accentBg: "bg-[#f3f4f6]",
    accentBorder: "border-[#9ca3af]",
    accentText: "text-[#111827]",
  },
  {
    id: "instagram",
    title: "Instagram",
    subtitle: "A little glimpse beyond the code.",
    description:
      "Follow me and get to know the person behind the projects.",
    cta: "FIND ME ON INSTAGRAM",
    icon: Camera,
    accentBg: "bg-[#fdf2f8]",
    accentBorder: "border-[#f9a8d4]",
    accentText: "text-[#be185d]",
  },
  {
    id: "letterboxd",
    title: "Letterboxd",
    subtitle: "Wait... you're a cinephile too?",
    description:
      "Now we're talking! If you love cinema as much as I do, let's exchange movie recommendations, reviews, and opinions.",
    cta: "FOLLOW ME ON LETTERBOXD",
    icon: Film,
    accentBg: "bg-[#f0fdf4]",
    accentBorder: "border-[#4ade80]",
    accentText: "text-[#166534]",
  },
];

export function ContactWindow() {
  const prefersReducedMotion = useReducedMotion();
  const [activeDialog, setActiveDialog] = useState<ContactChannelId | null>(null);
  const [waMessage, setWaMessage] = useState(DEFAULT_WHATSAPP_MSG);
  const [includePrefill, setIncludePrefill] = useState(true);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  useEffect(() => {
    if (!activeDialog) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveDialog(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeDialog]);

  const copyValue = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      setCopiedField(null);
    }
  };

  const whatsappHref =
    includePrefill && waMessage.trim().length > 0
      ? `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(waMessage.trim())}`
      : WHATSAPP_BASE_URL;

  const linkedinHref =
    PROFILE.contact.linkedinConfigured && PROFILE.contact.linkedinUrl
      ? PROFILE.contact.linkedinUrl
      : undefined;

  return (
    <div className="relative min-h-full bg-[#f5f3ea] text-[#171717] p-5 sm:p-7 space-y-6">
      {/* Communication Centre Header */}
      <header className="xp-welcome-inset p-5 sm:p-6 space-y-3">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-[3px] bg-[#eef4ff] border border-[#b7ccf5] font-mono text-[11px] font-semibold text-[#193d94]">
          <span className="w-2 h-2 rounded-full bg-[#3c8c3c]" />
          <span>SATYA.OS · COMMUNICATION CENTRE</span>
        </div>

        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#171717]">
            LET&apos;S GET IN TOUCH!
          </h2>
          <p className="mt-1 font-serif italic text-lg sm:text-xl text-[#0054e3]">
            Every interesting connection starts with a hello.
          </p>
        </div>

        <div className="space-y-2 text-[14.5px] sm:text-[15px] leading-[1.65] text-[#2b2a27] max-w-[62ch]">
          <p>Hey, you&apos;ve made it this far!</p>
          <p>
            Whether you have an interesting opportunity, a project idea, a
            collaboration in mind, or simply want to talk about technology,
            startups, cinema or life — my inbox is open.
          </p>
          <p>
            I&apos;m always happy to meet curious people and have conversations
            that lead somewhere interesting.
          </p>
        </div>

        {/* Direct Email Quick Strip */}
        <div className="pt-2 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#e2dfd2]">
          <div className="flex items-center gap-2 text-xs sm:text-[13px]">
            <Mail className="w-4 h-4 text-[#0054e3] shrink-0" aria-hidden="true" />
            <span className="font-mono font-semibold text-[#171717]">
              {PROFILE.contact.email}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => copyValue(PROFILE.contact.email, "email")}
              className="xp-btn inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono cursor-pointer"
            >
              {copiedField === "email" ? (
                <Check className="w-3.5 h-3.5 text-[#15803d]" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{copiedField === "email" ? "Copied" : "Copy Email"}</span>
            </button>
            <a
              href={`mailto:${PROFILE.contact.email}`}
              className="xp-btn-primary inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Send Email</span>
            </a>
          </div>
        </div>
      </header>

      {/* Six Interactive Contact Channels */}
      <section aria-labelledby="choose-way-heading" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h3
            id="choose-way-heading"
            className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#193d94]"
          >
            CHOOSE YOUR WAY TO SAY HELLO
          </h3>
          <span className="font-mono text-[11px] text-[#5c594e]">
            Select any option to open dialog
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {CHANNELS.map((channel) => {
            const Icon = channel.icon;
            return (
              <article
                key={channel.id}
                className="xp-welcome-dialog-box p-4 flex flex-col justify-between gap-3.5"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-8 h-8 rounded-[4px] border flex items-center justify-center shrink-0 ${channel.accentBg} ${channel.accentBorder} ${channel.accentText}`}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-[16px] text-[#171717] leading-tight">
                        {channel.title}
                      </h4>
                      <p className="text-[13px] font-semibold text-[#4a473d]">
                        {channel.subtitle}
                      </p>
                    </div>
                  </div>
                  <p className="text-[14px] leading-relaxed text-[#2b2a27]">
                    {channel.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveDialog(channel.id)}
                  className="xp-btn w-full py-2.5 px-3 font-mono text-[12.5px] font-bold text-[#171717] cursor-pointer text-center"
                >
                  [ {channel.cta} ]
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* Final Note */}
      <footer className="xp-welcome-inset p-4 sm:p-5 space-y-1.5 text-[14.5px] text-[#2b2a27]">
        <p>Don&apos;t overthink the first message. A simple hello is more than enough.</p>
        <p className="font-semibold text-[#171717]">
          Looking forward to hearing from you!{" "}
          <span className="font-serif italic font-normal text-[#0054e3]">— Satya</span>
        </p>
      </footer>

      {/* Windows XP-Inspired Channel Dialog Overlay */}
      <AnimatePresence>
        {activeDialog && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.14 }}
            className="fixed inset-0 z-[9820] bg-[#0a1833]/55 flex items-center justify-center p-4"
            onClick={() => setActiveDialog(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${activeDialog} contact dialog`}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 6 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 320, damping: 26 }
              }
              onClick={(e) => e.stopPropagation()}
              className="xp-window w-full max-w-[430px] overflow-hidden"
            >
              {/* Classic XP Dialog Title Bar */}
              <div className="xp-titlebar flex items-center justify-between px-3 py-2">
                <span className="font-sans text-xs font-bold capitalize">
                  SATYA.OS — {activeDialog === "phone" ? "Call Me" : activeDialog}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveDialog(null)}
                  aria-label="Close dialog"
                  className="w-5 h-5 rounded-[3px] bg-gradient-to-b from-[#f38068] to-[#c7331a] border border-white/60 text-white flex items-center justify-center cursor-pointer hover:brightness-110 focus-visible:outline-2 focus-visible:outline-white"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              {/* Dialog Body per Channel */}
              <div className="p-4 sm:p-5 bg-[#ece9d8] space-y-4">
                {activeDialog === "whatsapp" && (
                  <div className="space-y-3.5">
                    <div className="p-3 bg-[#ecfdf3] border border-[#86efac] rounded-[4px] flex items-center gap-3">
                      <MessageCircle className="w-5 h-5 text-[#15803d] shrink-0" aria-hidden="true" />
                      <div>
                        <div className="font-display font-bold text-sm text-[#14532d]">
                          WhatsApp Direct
                        </div>
                        <div className="font-mono text-xs text-[#166534]">
                          {PHONE_DISPLAY}
                        </div>
                      </div>
                    </div>

                    <label className="flex items-center gap-2 text-xs font-sans text-[#171717] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={includePrefill}
                        onChange={(e) => setIncludePrefill(e.target.checked)}
                        className="accent-[#15803d]"
                      />
                      <span>Include optional greeting message</span>
                    </label>

                    {includePrefill && (
                      <textarea
                        value={waMessage}
                        onChange={(e) => setWaMessage(e.target.value)}
                        rows={3}
                        aria-label="Optional WhatsApp message"
                        className="w-full p-2.5 bg-white border border-[#7f9db9] rounded-[3px] font-sans text-xs text-[#171717] focus:outline-2 focus:outline-[#15803d]"
                      />
                    )}

                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveDialog(null)}
                        className="xp-btn px-3 py-1.5 text-xs font-semibold cursor-pointer"
                      >
                        Cancel
                      </button>
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[4px] bg-[#16a34a] hover:bg-[#15803d] text-white border border-[#14532d] text-xs font-bold shadow-xs"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Open WhatsApp</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}

                {activeDialog === "phone" && (
                  <div className="space-y-4">
                    <div className="p-3.5 bg-white border border-[#aca899] rounded-[4px] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-[4px] bg-[#eef4ff] border border-[#b7ccf5] flex items-center justify-center text-[#0054e3]">
                          <Phone className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <div>
                          <div className="font-mono text-[10px] uppercase text-[#5c594e] font-bold">
                            Phone Number (India)
                          </div>
                          <div className="font-mono text-sm font-bold text-[#171717]">
                            {PHONE_DISPLAY}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyValue(PHONE_DISPLAY, "phone")}
                        className="xp-btn px-2.5 py-1 text-xs font-mono cursor-pointer inline-flex items-center gap-1"
                      >
                        {copiedField === "phone" ? (
                          <Check className="w-3.5 h-3.5 text-[#15803d]" aria-hidden="true" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{copiedField === "phone" ? "Copied" : "Copy"}</span>
                      </button>
                    </div>

                    <p className="text-xs text-[#4a473d] leading-relaxed">
                      Launches your device&apos;s default calling application.
                    </p>

                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveDialog(null)}
                        className="xp-btn px-3 py-1.5 text-xs font-semibold cursor-pointer"
                      >
                        Close
                      </button>
                      <a
                        href={PHONE_TEL_URL}
                        className="xp-btn-primary inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold"
                      >
                        <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Call {PHONE_DISPLAY}</span>
                      </a>
                    </div>
                  </div>
                )}

                {activeDialog === "linkedin" && (
                  <div className="space-y-4">
                    <div className="p-3.5 bg-[#eff6ff] border border-[#93c5fd] rounded-[4px] flex items-start gap-3">
                      <Briefcase className="w-5 h-5 text-[#0a66c2] shrink-0 mt-0.5" aria-hidden="true" />
                      <div className="space-y-1 text-xs text-[#1e3a8a]">
                        <div className="font-display font-bold text-sm">
                          LinkedIn — Professional Network
                        </div>
                        {linkedinHref ? (
                          <p>Connect for internships, collaborations, and engineering roles.</p>
                        ) : (
                          <p>
                            LinkedIn URL is not yet configured in{" "}
                            <code className="font-mono bg-white px-1 rounded">
                              src/data/profile.ts
                            </code>
                            . You can reach me directly via Email or WhatsApp in the meantime.
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveDialog(null)}
                        className="xp-btn px-3 py-1.5 text-xs font-semibold cursor-pointer"
                      >
                        Close
                      </button>
                      {linkedinHref ? (
                        <a
                          href={linkedinHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="xp-btn-primary inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold"
                        >
                          <span>Connect on LinkedIn</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <a
                          href={`mailto:${PROFILE.contact.email}`}
                          className="xp-btn-primary inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold"
                        >
                          <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Email Instead</span>
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {activeDialog === "github" && (
                  <div className="space-y-3.5">
                    <div className="p-3 bg-[#111827] text-white rounded-[4px] border border-[#374151] flex items-center gap-2.5">
                      <Github className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <div>
                        <div className="font-display font-bold text-sm">
                          GitHub Repositories
                        </div>
                        <div className="font-mono text-[11px] text-[#9ca3af]">
                          Code, experiments &amp; shipped builds
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <a
                        href={PROFILE.contact.githubPrimary}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-3 bg-white border border-[#aca899] hover:border-[#111827] rounded-[4px]"
                      >
                        <div>
                          <div className="font-display font-bold text-xs">
                            Primary GitHub
                          </div>
                          <div className="font-mono text-[11px] text-[#5c594e]">
                            @satyarongali09-sudo
                          </div>
                        </div>
                        <ExternalLink className="w-4 h-4 text-[#111827]" aria-hidden="true" />
                      </a>

                      <a
                        href={PROFILE.contact.githubSecondary}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-3 bg-white border border-[#aca899] hover:border-[#111827] rounded-[4px]"
                      >
                        <div>
                          <div className="font-display font-bold text-xs">
                            Secondary GitHub
                          </div>
                          <div className="font-mono text-[11px] text-[#5c594e]">
                            @satyarongali07
                          </div>
                        </div>
                        <ExternalLink className="w-4 h-4 text-[#111827]" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}

                {activeDialog === "instagram" && (
                  <div className="space-y-3.5 text-center">
                    <div className="p-2.5 rounded-[4px] bg-gradient-to-r from-[#fdf2f8] via-[#fff7ed] to-[#fdf4ff] border border-[#f9a8d4]">
                      <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#be185d]">
                        <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Scan to Follow · @urstrulysatya07</span>
                      </div>
                    </div>

                    <div className="mx-auto w-full max-w-[230px] bg-white p-2 border border-[#aca899] rounded-[6px] shadow-xs">
                      <img
                        src="/images/contact/instagram-qr.jpg"
                        alt="Instagram QR code for @urstrulysatya07"
                        className="w-full h-auto object-contain rounded-[4px]"
                      />
                    </div>

                    <div className="flex justify-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setActiveDialog(null)}
                        className="xp-btn px-3 py-1.5 text-xs font-semibold cursor-pointer"
                      >
                        Close
                      </button>
                      <a
                        href={INSTAGRAM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[4px] bg-[#db2777] hover:bg-[#be185d] text-white border border-[#9d174d] text-xs font-bold shadow-xs"
                      >
                        <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Open Instagram</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}

                {activeDialog === "letterboxd" && (
                  <div className="space-y-3.5 text-center">
                    <div className="p-3 rounded-[4px] bg-[#0f172a] text-white border border-[#166534] space-y-1">
                      <div className="inline-flex items-center gap-1.5 font-display font-bold text-base text-[#4ade80]">
                        <Film className="w-4 h-4" aria-hidden="true" />
                        <span>Fellow cinephile?</span>
                      </div>
                      <p className="text-xs text-[#cbd5e1] leading-relaxed">
                        If you love cinema, let&apos;s connect over films,
                        reviews, ratings, and recommendations.
                      </p>
                    </div>

                    <div className="mx-auto w-full max-w-[210px] bg-white p-2 border border-[#aca899] rounded-[6px] shadow-xs">
                      <img
                        src="/images/contact/letterboxd-qr.jpg"
                        alt="Letterboxd QR code for Satya (satyyyyyy)"
                        className="w-full h-auto object-contain rounded-[4px]"
                      />
                    </div>

                    <p className="font-mono text-[11px] text-[#4a473d]">
                      Scan to Follow · @satyyyyyy
                    </p>

                    <div className="flex justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveDialog(null)}
                        className="xp-btn px-3 py-1.5 text-xs font-semibold cursor-pointer"
                      >
                        Close
                      </button>
                      <a
                        href={LETTERBOXD_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[4px] bg-[#16a34a] hover:bg-[#15803d] text-white border border-[#14532d] text-xs font-bold shadow-xs"
                      >
                        <Film className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Follow on Letterboxd</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
