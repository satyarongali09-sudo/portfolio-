"use client";

import { ExternalLink, FileEdit } from "lucide-react";
import { BUILD_LOG_ENTRIES } from "@/data/buildLog";
import { useWindowManager } from "../desktop/WindowManagerContext";

export function BuildLogWindow() {
  const { openProjectCaseStudy } = useWindowManager();

  return (
    <div className="p-5 sm:p-6 bg-paper space-y-5">
      <div className="border-b-2 border-ink pb-3">
        <h2 className="font-display text-2xl font-bold tracking-tight">Build Log</h2>
        <p className="text-xs text-muted font-mono mt-0.5">
          Chronological engineering journal · Editable placeholder entries (no fabricated dates or commits)
        </p>
      </div>

      <div className="p-3 bg-cobalt/10 border border-cobalt flex items-start gap-2.5 text-xs">
        <FileEdit className="w-4 h-4 text-cobalt shrink-0 mt-0.5" />
        <span>
          Update <code className="font-mono font-bold">src/data/buildLog.ts</code> to record real dates, shipped changes, and verification links as you build.
        </span>
      </div>

      <ol className="space-y-4">
        {BUILD_LOG_ENTRIES.map((entry) => (
          <li
            key={entry.id}
            className="p-4 bg-cream border-2 border-ink space-y-2.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] px-2 py-0.5 bg-paper border border-ink text-muted">
                  {entry.date}
                </span>
                {entry.projectSlug ? (
                  <button
                    type="button"
                    onClick={() => openProjectCaseStudy(entry.projectSlug!)}
                    className="font-display font-bold text-sm text-cobalt hover:underline cursor-pointer"
                  >
                    {entry.project}
                  </button>
                ) : (
                  <span className="font-display font-bold text-sm">{entry.project}</span>
                )}
              </div>
              {entry.isPlaceholder && (
                <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 bg-coral text-paper border border-ink">
                  Template Slot
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
              <div>
                <div className="font-mono text-[10px] font-bold uppercase text-muted">
                  What changed
                </div>
                <p className="mt-1 text-ink/90">{entry.whatChanged}</p>
              </div>
              <div>
                <div className="font-mono text-[10px] font-bold uppercase text-muted">
                  Engineering challenge
                </div>
                <p className="mt-1 text-ink/90">{entry.engineeringChallenge}</p>
              </div>
            </div>

            {entry.evidenceLink && (
              <a
                href={entry.evidenceLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] text-cobalt hover:underline"
              >
                Evidence / Repository <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
