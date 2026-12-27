"use client";

import { Download, FileText, GraduationCap, Mail, Github } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { FLAGSHIP_PROJECTS } from "@/data/projects";
import { useWindowManager } from "../desktop/WindowManagerContext";

export function ResumeWindow() {
  const { openProjectCaseStudy } = useWindowManager();

  return (
    <div className="p-5 sm:p-6 bg-paper space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink pb-4">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight">
            {PROFILE.name} — Resume
          </h2>
          <p className="font-mono text-xs text-muted">{PROFILE.positioning}</p>
        </div>

        {PROFILE.resume.hasResumePdf ? (
          <a
            href={PROFILE.resume.pdfPath}
            download
            className="xp-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-display font-bold"
          >
            <Download className="w-3.5 h-3.5" />
            Download PDF
          </a>
        ) : (
          <span className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono bg-cream border border-dashed border-ink/60 text-muted">
            <FileText className="w-3.5 h-3.5" />
            PDF placeholder (public{PROFILE.resume.pdfPath})
          </span>
        )}
      </div>

      {/* PDF embed or structured placeholder */}
      {PROFILE.resume.hasResumePdf ? (
        <iframe
          src={PROFILE.resume.pdfPath}
          title="Satya Resume PDF"
          className="w-full h-[460px] border-2 border-ink bg-cream"
        />
      ) : (
        <div className="p-6 bg-cream border-2 border-ink space-y-5">
          <div className="p-3 bg-paper border border-dashed border-coral text-xs font-mono text-ink">
            Drop your actual PDF at <strong>public/resume/satya-resume.pdf</strong> and set{" "}
            <strong>hasResumePdf: true</strong> in <strong>src/data/profile.ts</strong> to enable the live viewer &amp; download button.
            No fabricated experience or awards are listed below.
          </div>

          <section className="space-y-1.5">
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-cobalt flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5" /> Education
            </h3>
            <p className="font-display font-bold text-base">{PROFILE.education.degree}</p>
            <p className="text-xs text-muted font-mono">
              {PROFILE.education.year} · Expected graduation: {PROFILE.education.expectedGraduation}
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-botanical">
              Selected Flagship Projects
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {FLAGSHIP_PROJECTS.map((p) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => openProjectCaseStudy(p.slug)}
                  className="p-3 bg-paper border border-ink text-left hover:border-cobalt transition-colors cursor-pointer"
                >
                  <div className="font-display font-bold text-sm">{p.title}</div>
                  <div className="text-xs text-muted mt-0.5">{p.tagline}</div>
                </button>
              ))}
            </div>
          </section>

          <section className="flex flex-wrap gap-4 pt-3 border-t border-ink/20 text-xs font-mono">
            <a
              href={`mailto:${PROFILE.contact.email}`}
              className="inline-flex items-center gap-1.5 text-cobalt hover:underline"
            >
              <Mail className="w-3.5 h-3.5" /> {PROFILE.contact.email}
            </a>
            <a
              href={PROFILE.contact.githubPrimary}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-ink hover:underline"
            >
              <Github className="w-3.5 h-3.5" /> github.com/satyarongali09-sudo
            </a>
          </section>
        </div>
      )}
    </div>
  );
}
