"use client";

import { useState } from "react";
import { GraduationCap, Sparkles, X } from "lucide-react";
import { PROFILE, type GalleryPhoto } from "@/data/profile";

export function AboutWindow() {
  const [lightbox, setLightbox] = useState<GalleryPhoto | null>(null);

  return (
    <div className="p-5 sm:p-7 bg-paper paper-grain space-y-8 relative">
      {/* Top scrapbook header */}
      <div className="grid grid-cols-1 md:grid-cols-[0.85fr_1.35fr] gap-6 items-start">
        <div className="relative mx-auto w-full max-w-[240px]">
          {/* Tape strip */}
          <div
            aria-hidden="true"
            className="w-20 h-5 bg-coral/80 border border-ink/60 mx-auto -mb-2.5 relative z-10 -rotate-2"
          />
          <div className="polaroid-card p-2.5 -rotate-1">
            <img
              src={PROFILE.photos.mainPortrait}
              alt={PROFILE.photos.mainPortraitAlt}
              className="w-full aspect-[3/4] object-cover object-top"
            />
            <div className="mt-2 flex items-center justify-between font-hand text-lg text-ink px-1">
              <span>{PROFILE.name}</span>
              <span className="font-mono text-[10px] text-muted">PORTRAIT_00</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 bg-coral text-paper font-mono text-[11px] font-bold uppercase tracking-wider border border-ink">
            <Sparkles className="w-3 h-3" />
            Scrapbook &amp; Bio
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight leading-tight">
            Turning curiosity into{" "}
            <span className="font-serif italic font-normal text-cobalt">
              working products.
            </span>
          </h2>
          {PROFILE.intro.map((para) => (
            <p key={para} className="text-sm sm:text-[15px] leading-relaxed text-ink/90">
              {para}
            </p>
          ))}

          {/* Education */}
          <div className="p-4 bg-cream border-2 border-ink flex items-start gap-3">
            <GraduationCap className="w-5 h-5 text-cobalt shrink-0 mt-0.5" />
            <div>
              <div className="font-display font-bold text-sm">
                {PROFILE.education.degree}
              </div>
              <div className="text-xs text-muted font-mono mt-0.5">
                {PROFILE.education.year} · Expected graduation {PROFILE.education.expectedGraduation}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {PROFILE.interests.map((item) => (
              <span
                key={item}
                className="px-3 py-1 bg-paper border-1.5 border-ink font-mono text-xs font-semibold"
              >
                #{item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Personal photo gallery */}
      <section>
        <div className="flex items-end justify-between gap-2 border-b-2 border-ink pb-2 mb-5">
          <div>
            <h3 className="font-display text-xl font-bold">Personal Photo Gallery</h3>
            <p className="text-xs text-muted font-mono">
              Click any frame to inspect full-size · Managed via public/images/scrapbook/
            </p>
          </div>
          <span className="font-hand text-xl text-coral">frames &amp; collages</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 items-start">
          {PROFILE.gallery.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightbox(photo)}
              style={{ transform: `rotate(${photo.rotation}deg)` }}
              className="polaroid-card p-2 text-left hover:rotate-0 hover:scale-[1.02] transition-transform cursor-pointer group"
            >
              <div
                className={`overflow-hidden bg-cream ${
                  photo.aspect === "landscape" ? "aspect-[16/10]" : "aspect-[3/4]"
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-2 flex items-center justify-between gap-2 px-0.5">
                <span className="text-[11px] font-medium text-ink truncate">
                  {photo.caption}
                </span>
                <span className="text-[9px] font-mono text-cobalt font-bold shrink-0">
                  {photo.tag}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* What I Build / What I Am Learning */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="p-4 bg-cream border-2 border-ink">
          <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-cobalt mb-3">
            What I Build
          </h3>
          <ul className="space-y-2 text-sm text-ink/90">
            {PROFILE.whatIBuild.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-cobalt font-bold">→</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-4 bg-cream border-2 border-ink">
          <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-botanical mb-3">
            What I Am Learning
          </h3>
          <ul className="space-y-2 text-sm text-ink/90">
            {PROFILE.whatIAmLearning.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-botanical font-bold">→</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[9850] bg-ink/80 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-label={lightbox.caption}
        >
          <div
            className="relative max-w-3xl w-full bg-paper border-2 border-ink p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close photo preview"
              className="absolute -top-3 -right-3 w-8 h-8 bg-coral text-paper border-2 border-ink flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              className="w-full max-h-[75vh] object-contain bg-ink"
            />
            <div className="mt-2 flex items-center justify-between text-xs font-mono px-1">
              <span>{lightbox.caption}</span>
              <span className="text-cobalt font-bold">{lightbox.tag}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
