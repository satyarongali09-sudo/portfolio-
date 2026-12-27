"use client";

import { useState } from "react";
import { RotateCcw, Trash2 } from "lucide-react";

const DISCARDED_ITEMS = [
  { name: "generic-purple-ai-gradient.css", reason: "Cliché template aesthetic" },
  { name: "fake-98-percent-skill-bars.json", reason: "Unsupported proficiency claims" },
  { name: "invented-10k-users-metric.txt", reason: "No fabricated statistics allowed" },
  { name: "unrequested-autoplay-audio.mp3", reason: "Sound stays optional & user-controlled" },
  { name: "heavy-glassmorphism-blur-card.tsx", reason: "Replaced by tactile paper & ink" },
];

export function RecycleBinWindow() {
  const [emptied, setEmptied] = useState(false);

  return (
    <div className="p-5 sm:p-6 bg-paper space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink pb-3">
        <div>
          <h2 className="font-display text-2xl font-bold">Recycle Bin</h2>
          <p className="text-xs text-muted font-mono">
            Things intentionally left out of SATYA.OS
          </p>
        </div>

        <button
          type="button"
          onClick={() => setEmptied((v) => !v)}
          className="xp-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono cursor-pointer"
        >
          {emptied ? (
            <>
              <RotateCcw className="w-3.5 h-3.5" /> Restore items
            </>
          ) : (
            <>
              <Trash2 className="w-3.5 h-3.5 text-coral" /> Empty Recycle Bin
            </>
          )}
        </button>
      </div>

      {emptied ? (
        <div className="p-10 bg-cream border-2 border-dashed border-ink/40 text-center font-mono text-xs text-muted">
          Recycle Bin is spotless. Zero AI slop remains.
        </div>
      ) : (
        <ul className="divide-y divide-ink/15 border-2 border-ink bg-cream">
          {DISCARDED_ITEMS.map((item) => (
            <li
              key={item.name}
              className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs"
            >
              <span className="font-mono font-semibold text-ink">{item.name}</span>
              <span className="text-muted">{item.reason}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
