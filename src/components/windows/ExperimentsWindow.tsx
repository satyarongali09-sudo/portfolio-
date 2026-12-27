"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { ExternalLink, RefreshCw } from "lucide-react";
import { EXPERIMENTS } from "@/data/experiments";
import { useWindowManager } from "../desktop/WindowManagerContext";

function FlowFieldCanvas({ seed, speed }: { seed: number; speed: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const palette = ["#2455C5", "#E85B50", "#174D3C", "#F7F3E9"];
    const count = 90;
    const particles = Array.from({ length: count }, (_, i) => {
      const a = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
      const b = Math.sin(i * 93.9898 + seed * 19.133) * 24634.6345;
      return {
        x: (a - Math.floor(a)) * w,
        y: (b - Math.floor(b)) * h,
        color: palette[i % palette.length],
      };
    });

    ctx.fillStyle = "#171717";
    ctx.fillRect(0, 0, w, h);

    let rafId = 0;
    let stepCount = 0;

    const drawStep = () => {
      ctx.fillStyle = "rgba(23, 23, 23, 0.04)";
      ctx.fillRect(0, 0, w, h);
      ctx.lineWidth = 1.6;
      for (const p of particles) {
        const angle =
          Math.sin(p.x * 0.014 + seed) * Math.cos(p.y * 0.014 - seed) * Math.PI * 2;
        const nx = p.x + Math.cos(angle) * speed * 1.6;
        const ny = p.y + Math.sin(angle) * speed * 1.6;
        ctx.strokeStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(nx, ny);
        ctx.stroke();
        p.x = (nx + w) % w;
        p.y = (ny + h) % h;
      }
    };

    if (prefersReduced) {
      for (let i = 0; i < 40; i++) drawStep();
      return;
    }

    const loop = () => {
      drawStep();
      stepCount += 1;
      if (stepCount < 420) {
        rafId = requestAnimationFrame(loop);
      } else {
        stepCount = 0;
        rafId = requestAnimationFrame(loop);
      }
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [seed, speed, prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      width={600}
      height={260}
      className="w-full h-52 sm:h-60 bg-ink border-2 border-ink block"
    />
  );
}

function WaveGridCanvas({ freq }: { freq: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    let t = 0;
    let rafId = 0;

    const render = () => {
      ctx.fillStyle = "#F7F3E9";
      ctx.fillRect(0, 0, w, h);

      const cols = 18;
      const rows = 10;
      for (let r = 0; r < rows; r++) {
        ctx.beginPath();
        ctx.strokeStyle = r % 3 === 0 ? "#E85B50" : "#2455C5";
        ctx.lineWidth = r % 3 === 0 ? 2 : 1.3;
        for (let c = 0; c < cols; c++) {
          const u = c / (cols - 1) - 0.5;
          const v = r / (rows - 1) - 0.5;
          const dist = Math.hypot(u, v);
          const z = Math.sin(dist * freq * 10 - t) * 20;
          const px = w / 2 + (u - v * 0.55) * 420;
          const py = h / 2 + (u * 0.24 + v * 0.52) * 240 - z;
          if (c === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
    };

    if (prefersReduced) {
      render();
      return;
    }

    const loop = () => {
      t += 0.045;
      render();
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [freq, prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      width={600}
      height={260}
      className="w-full h-52 sm:h-60 bg-paper border-2 border-ink block"
    />
  );
}

export function ExperimentsWindow() {
  const { openProjectCaseStudy } = useWindowManager();
  const [seed, setSeed] = useState(1);
  const [speed, setSpeed] = useState(1.4);
  const [freq, setFreq] = useState(1.2);

  return (
    <div className="p-5 sm:p-6 bg-paper space-y-6">
      <div className="border-b-2 border-ink pb-3">
        <h2 className="font-display text-2xl font-bold tracking-tight">
          Experiments Lab
        </h2>
        <p className="text-xs text-muted font-mono mt-0.5">
          Interactive canvas studies plus previews of computer vision, WebGL &amp; creative coding prototypes.
        </p>
      </div>

      {/* Live interactive canvases */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-cream border-2 border-ink p-3 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 bg-coral text-paper uppercase">
                Live Demo
              </span>
              <h3 className="font-display font-bold text-base mt-1">
                Harmonic Flow Field
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setSeed((s) => s + 1)}
              className="xp-btn inline-flex items-center gap-1 px-2.5 py-1 text-xs font-mono cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" /> Reseed
            </button>
          </div>
          <FlowFieldCanvas seed={seed} speed={speed} />
          <label className="flex items-center justify-between gap-3 text-xs font-mono">
            <span>Flow Speed: {speed.toFixed(1)}</span>
            <input
              type="range"
              min="0.6"
              max="2.8"
              step="0.2"
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="accent-cobalt w-36"
            />
          </label>
        </div>

        <div className="bg-cream border-2 border-ink p-3 space-y-2.5">
          <div>
            <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 bg-cobalt text-paper uppercase">
              Live Demo
            </span>
            <h3 className="font-display font-bold text-base mt-1">
              Isometric 3D Wave Grid
            </h3>
          </div>
          <WaveGridCanvas freq={freq} />
          <label className="flex items-center justify-between gap-3 text-xs font-mono">
            <span>Wave Frequency: {freq.toFixed(1)}</span>
            <input
              type="range"
              min="0.5"
              max="2.4"
              step="0.1"
              value={freq}
              onChange={(e) => setFreq(Number(e.target.value))}
              className="accent-coral w-36"
            />
          </label>
        </div>
      </div>

      {/* Labelled previews */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {EXPERIMENTS.filter((e) => e.kind === "preview").map((exp) => (
          <article key={exp.id} className="bg-cream border-2 border-ink overflow-hidden flex flex-col">
            {exp.previewImage && (
              <div className="aspect-[16/10] bg-paper border-b border-ink/25 overflow-hidden">
                <img
                  src={exp.previewImage}
                  alt={exp.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="p-3.5 flex flex-col flex-1 gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] text-cobalt font-bold uppercase">
                  {exp.category}
                </span>
                <span className="font-mono text-[9px] px-1.5 py-0.5 bg-paper border border-ink">
                  {exp.status}
                </span>
              </div>
              <h3 className="font-display font-bold text-sm">{exp.title}</h3>
              <p className="text-xs text-ink/80 leading-relaxed">{exp.description}</p>
              <div className="mt-auto pt-2 flex flex-wrap gap-2">
                {exp.projectSlug && (
                  <button
                    type="button"
                    onClick={() => openProjectCaseStudy(exp.projectSlug!)}
                    className="xp-btn px-2.5 py-1 text-[11px] font-mono cursor-pointer"
                  >
                    Details
                  </button>
                )}
                {exp.liveUrl && (
                  <a
                    href={exp.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-cobalt hover:underline self-center"
                  >
                    Live <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
