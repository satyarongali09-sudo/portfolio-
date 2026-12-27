"use client";

import { useState } from "react";
import { RotateCcw, Trash2, X } from "lucide-react";

const DISCARDED_ITEMS = [
  { name: "generic-purple-ai-gradient.css", reason: "Cliché template aesthetic" },
  { name: "fake-98-percent-skill-bars.json", reason: "Unsupported proficiency claims" },
  { name: "invented-10k-users-metric.txt", reason: "No fabricated statistics allowed" },
  { name: "unrequested-autoplay-audio.mp3", reason: "Sound stays optional & user-controlled" },
  { name: "heavy-glassmorphism-blur-card.tsx", reason: "Replaced by authentic XP + editorial paper" },
];

export function RecycleBinWindow() {
  const [emptied, setEmptied] = useState(false);
  const [showMeme, setShowMeme] = useState(false);

  return (
    <div className="p-5 sm:p-6 bg-white space-y-5 relative min-h-full">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d4d0c8] pb-3">
        <div className="flex items-center gap-3">
          <img
            src="/images/icons/recycle-bin.png"
            alt="Recycle Bin"
            className="w-10 h-10 object-contain [image-rendering:pixelated]"
          />
          <div>
            <h2 className="font-display text-2xl font-bold text-[#0a246a]">Recycle Bin</h2>
            <p className="text-xs text-muted font-mono">
              Things intentionally left out of SATYA.OS
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            if (!emptied) {
              setShowMeme(true);
            }
            setEmptied((v) => !v);
          }}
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
        <div className="p-10 bg-[#ece9d8] border border-dashed border-[#808080] text-center font-mono text-xs text-[#444]">
          Recycle Bin is spotless. Zero AI slop remains.
        </div>
      ) : (
        <ul className="divide-y divide-[#d4d0c8] border border-[#aca899] bg-[#f7f5ee]">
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

      {/* Retro meme easter egg dialog */}
      {showMeme && (
        <div
          role="dialog"
          aria-label="Processing easter egg"
          className="fixed inset-0 z-[9850] bg-black/45 flex items-center justify-center p-4"
          onClick={() => setShowMeme(false)}
        >
          <div
            className="bg-[#c0c0c0] border-2 border-[#000] p-1 shadow-[6px_6px_0_rgba(0,0,0,0.45)] max-w-[300px] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-2 py-1 bg-[#000080] text-white text-xs font-mono font-bold mb-1">
              <span>SATYA.OS</span>
              <button
                type="button"
                onClick={() => setShowMeme(false)}
                aria-label="Close popup"
                className="bg-[#c0c0c0] text-black px-1 cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
            <img
              src="/images/retro/processing-meme.png"
              alt="Retro Processing Attempting to give a damn dialog"
              className="w-full h-auto block cursor-pointer"
              onClick={() => setShowMeme(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
