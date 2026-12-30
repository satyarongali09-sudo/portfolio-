"use client";

import { ArrowRight, ExternalLink } from "lucide-react";

export interface TerminalEntry {
  id: number;
  kind: "cmd" | "heading" | "text" | "muted" | "error" | "action" | "link";
  text: string;
  href?: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface TerminalOutputProps {
  entries: TerminalEntry[];
}

export function TerminalOutput({ entries }: TerminalOutputProps) {
  return (
    <div className="space-y-1.5 font-mono text-[12.5px] sm:text-[13px] leading-relaxed">
      {entries.map((entry) => {
        if (entry.kind === "cmd") {
          return (
            <div key={entry.id} className="pt-2 text-[#6ce59c] font-semibold break-words">
              {entry.text}
            </div>
          );
        }

        if (entry.kind === "heading") {
          return (
            <div key={entry.id} className="pt-1 text-[#8bc2ff] font-bold break-words">
              {entry.text}
            </div>
          );
        }

        if (entry.kind === "error") {
          return (
            <div key={entry.id} className="text-[#ff8f85] break-words">
              {entry.text}
            </div>
          );
        }

        if (entry.kind === "muted") {
          return (
            <div key={entry.id} className="text-[#9cb0c9] break-words">
              {entry.text}
            </div>
          );
        }

        if (entry.kind === "link" && entry.href) {
          return (
            <div key={entry.id} className="flex flex-wrap items-center gap-2 text-[#e6edf7]">
              <span>{entry.text}</span>
              <a
                href={entry.href}
                target={entry.href.startsWith("http") ? "_blank" : undefined}
                rel={entry.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-1 text-[#ffd479] underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-[#ffd479]"
              >
                <span>{entry.href.replace("mailto:", "")}</span>
                {entry.href.startsWith("http") && (
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                )}
              </a>
            </div>
          );
        }

        if (entry.kind === "action" && entry.onAction) {
          return (
            <div key={entry.id} className="pt-1.5">
              <button
                type="button"
                onClick={entry.onAction}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] bg-[#1c57b8] hover:bg-[#2468d6] text-white border border-[#5ba3ff]/60 text-xs font-semibold cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#ffd479]"
              >
                <span>{entry.actionLabel ?? entry.text}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          );
        }

        return (
          <div key={entry.id} className="text-[#e6edf7] whitespace-pre-wrap break-words">
            {entry.text}
          </div>
        );
      })}
    </div>
  );
}
