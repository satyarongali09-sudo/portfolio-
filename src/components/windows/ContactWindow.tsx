"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function ContactWindow() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="p-5 sm:p-7 bg-paper space-y-6">
      <div>
        <div className="inline-flex items-center gap-2 px-2.5 py-0.5 bg-botanical text-paper font-mono text-[11px] font-semibold uppercase tracking-wider border border-ink">
          <span className="w-2 h-2 rounded-full bg-coral" />
          {PROFILE.availability.status}
        </div>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight">
          Let&apos;s build something useful.
        </h2>
        <p className="mt-2 text-sm text-ink/85 max-w-lg leading-relaxed">
          {PROFILE.availability.detail} No unconfigured backend form is used — email opens directly via your mail client.
        </p>
      </div>

      {/* Primary email card */}
      <div className="p-4 bg-cream border-2 border-ink flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 bg-coral text-paper border border-ink flex items-center justify-center shrink-0">
            <Mail className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="font-mono text-[10px] uppercase text-muted font-bold">
              Direct Email
            </div>
            <div className="font-display font-bold text-sm sm:text-base truncate">
              {PROFILE.contact.email}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={copyEmail}
            className="xp-btn inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-botanical" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>
          <a
            href={`mailto:${PROFILE.contact.email}`}
            className="xp-btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-display font-bold"
          >
            Send Email
          </a>
        </div>
      </div>

      {/* Social Links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <a
          href={PROFILE.contact.githubPrimary}
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 bg-cream border-2 border-ink hover:bg-paper transition-colors flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-3 min-w-0">
            <Github className="w-5 h-5 shrink-0" />
            <div className="min-w-0">
              <div className="font-display font-bold text-sm">Primary GitHub</div>
              <div className="font-mono text-[11px] text-muted truncate">
                @satyarongali09-sudo
              </div>
            </div>
          </div>
          <ExternalLink className="w-4 h-4 shrink-0 text-cobalt" />
        </a>

        <a
          href={PROFILE.contact.githubSecondary}
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 bg-cream border-2 border-ink hover:bg-paper transition-colors flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-3 min-w-0">
            <Github className="w-5 h-5 shrink-0" />
            <div className="min-w-0">
              <div className="font-display font-bold text-sm">Secondary GitHub</div>
              <div className="font-mono text-[11px] text-muted truncate">
                @satyarongali07
              </div>
            </div>
          </div>
          <ExternalLink className="w-4 h-4 shrink-0 text-cobalt" />
        </a>
      </div>

      {/* Editable LinkedIn placeholder */}
      <div className="p-4 bg-paper border-2 border-dashed border-ink/45 flex items-start gap-3">
        <Linkedin className="w-5 h-5 text-cobalt shrink-0 mt-0.5" />
        <div className="text-xs leading-relaxed">
          <div className="font-display font-bold text-sm">LinkedIn</div>
          {PROFILE.contact.linkedinConfigured && PROFILE.contact.linkedinUrl ? (
            <a
              href={PROFILE.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cobalt hover:underline font-mono"
            >
              {PROFILE.contact.linkedinUrl}
            </a>
          ) : (
            <p className="text-muted mt-0.5">
              Not yet configured. Set <code className="font-mono text-ink">linkedinUrl</code> and{" "}
              <code className="font-mono text-ink">linkedinConfigured: true</code> inside{" "}
              <code className="font-mono text-ink">src/data/profile.ts</code>.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
