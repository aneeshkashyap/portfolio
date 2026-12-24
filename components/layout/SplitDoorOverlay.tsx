"use client";

import React from "react";
import { motion } from "framer-motion";

interface SplitDoorOverlayProps {
  isOpening: boolean;
  progress: number;
  duration?: number;
  zIndexClass?: string;
  role?: "dialog" | "status";
  ariaLabel: string;
  onDismiss: () => void;
  children: React.ReactNode;
}

const LEFT_BARS = [24, 38, 56, 78, 108, 134, 96, 68, 44, 28];
const Y_TICKS = ["100", "75", "50", "25", "0"];

export function SplitDoorOverlay({
  isOpening,
  progress,
  duration = 0.72,
  zIndexClass = "z-[100]",
  role = "status",
  ariaLabel,
  onDismiss,
  children,
}: SplitDoorOverlayProps) {
  const unlocked = progress >= 92 || isOpening;

  return (
    <div
      onClick={onDismiss}
      role={role}
      aria-modal={role === "dialog" ? "true" : undefined}
      aria-live={role === "status" ? "polite" : undefined}
      aria-label={ariaLabel}
      className={`fixed inset-0 ${zIndexClass} flex overflow-hidden cursor-pointer select-none`}
      style={{ pointerEvents: isOpening ? "none" : "auto" }}
    >
      {/* Left Data Analytics Door Panel */}
      <motion.div
        aria-hidden="true"
        initial={{ x: "0%" }}
        animate={{ x: isOpening ? "-102%" : "0%" }}
        transition={{ duration, ease: [0.76, 0, 0.24, 1] }}
        className="relative w-1/2 h-full overflow-hidden border-r border-[var(--border-strong)]"
        style={{
          background:
            "linear-gradient(115deg, var(--bg-1) 0%, var(--bg-0) 58%, var(--bg-1) 100%)",
          boxShadow: isOpening
            ? "24px 0 60px rgba(0,0,0,0.45)"
            : "inset -1px 0 0 rgba(255,255,255,0.05)",
        }}
      >
        {/* Subtle analytical coordinate grid */}
        <div
          className="absolute inset-5 sm:inset-8 lg:inset-11 pointer-events-none opacity-75"
          style={{
            backgroundImage: `
              linear-gradient(to right, var(--grid-stroke) 1px, transparent 1px),
              linear-gradient(to bottom, var(--grid-stroke) 1px, transparent 1px),
              linear-gradient(to right, var(--grid-dot) 1px, transparent 1px),
              linear-gradient(to bottom, var(--grid-dot) 1px, transparent 1px)
            `,
            backgroundSize: "72px 72px, 72px 72px, 18px 18px, 18px 18px",
          }}
        />

        {/* Ambient seam glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 85% 58% at 92% 50%, var(--accent-soft), transparent 66%)",
            opacity: unlocked ? 0.65 : 0.25,
            transition: "opacity 280ms ease",
          }}
        />

        {/* Recessed beveled architectural frame + corner ticks */}
        <div className="absolute inset-5 sm:inset-8 lg:inset-11 rounded-sm border border-[var(--border)] shadow-[inset_0_1px_0_rgba(255,255,255,0.05),inset_0_-1px_0_rgba(0,0,0,0.3)] pointer-events-none">
          <span className="absolute -top-px -left-px w-4 h-4 border-t border-l border-[var(--border-strong)]" />
          <span className="absolute -bottom-px -left-px w-4 h-4 border-b border-l border-[var(--border-strong)]" />
        </div>

        {/* Left SVG histogram distribution etched into lower panel */}
        <svg
          viewBox="0 0 360 180"
          fill="none"
          className="hidden sm:block absolute left-10 lg:left-14 bottom-16 lg:bottom-20 w-[62%] max-w-[380px] opacity-80 pointer-events-none"
        >
          <line x1="0" y1="168" x2="360" y2="168" stroke="var(--border-strong)" strokeWidth="1" />
          {LEFT_BARS.map((h, i) => {
            const isPeak = i === 5;
            return (
              <rect
                key={i}
                x={i * 34 + 6}
                y={168 - h}
                width="20"
                height={h}
                rx="2"
                fill={isPeak ? "var(--accent)" : "var(--text-2)"}
                opacity={isPeak ? (unlocked ? 0.95 : 0.65) : 0.28}
              />
            );
          })}
          {/* Bell-curve outline */}
          <path
            d="M16 144 C70 132, 120 82, 186 30 C248 76, 290 120, 344 140"
            stroke="var(--accent)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            opacity="0.72"
          />
        </svg>

        {/* Top-left pipeline stage + verified metric etching */}
        <div className="hidden md:flex flex-col gap-2 absolute left-11 top-11 font-mono">
          <div className="flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-[var(--text-1)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
            <span>Ingest · Clean · Model</span>
          </div>
          <div className="text-[11px] text-[var(--text-2)] tabular-nums">
            62.1% completion &nbsp;·&nbsp; r = -0.78
          </div>
        </div>

        {/* Bottom-left verified footprint etching */}
        <div className="hidden md:flex items-center gap-2.5 absolute left-11 bottom-11 font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--text-2)]/75 tabular-nums">
          <span>AK</span>
          <span className="w-5 h-px bg-[var(--border-strong)]" />
          <span>198,434 Records</span>
        </div>

        {/* Inner vertical axis scale ticks */}
        <div className="hidden sm:flex flex-col justify-between h-44 absolute right-12 top-1/2 -translate-y-1/2 font-mono text-[9px] text-[var(--text-2)]/70 tabular-nums pointer-events-none">
          {Y_TICKS.map((t) => (
            <span key={t} className="inline-flex items-center gap-1.5 justify-end">
              <span>{t}</span>
              <span className="w-2 h-px bg-[var(--border-strong)]" />
            </span>
          ))}
        </div>

        {/* Vertical machined handle (left leaf) */}
        <div className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2 pointer-events-none">
          <div className="w-[3px] h-20 sm:h-28 rounded-full bg-[var(--border-strong)] shadow-[0_0_0_1px_rgba(0,0,0,0.2)] relative overflow-hidden">
            <div
              className="absolute inset-x-0 bottom-0 transition-all duration-300"
              style={{
                height: `${Math.min(100, progress)}%`,
                backgroundColor: "var(--accent)",
              }}
            />
          </div>
          <span
            className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 ${
              unlocked ? "bg-[var(--accent)]" : "bg-[var(--border-strong)]"
            }`}
          />
        </div>

        {/* Glowing center unlock seam */}
        <div
          className={`absolute right-0 inset-y-0 w-[1.5px] transition-opacity duration-200 ${
            unlocked ? "bg-[var(--accent)] opacity-100" : "opacity-0"
          }`}
          style={unlocked ? { boxShadow: "0 0 18px var(--accent)" } : undefined}
        />
      </motion.div>

      {/* Right Data Analytics Door Panel */}
      <motion.div
        aria-hidden="true"
        initial={{ x: "0%" }}
        animate={{ x: isOpening ? "102%" : "0%" }}
        transition={{ duration, ease: [0.76, 0, 0.24, 1] }}
        className="relative w-1/2 h-full overflow-hidden border-l border-[var(--border-strong)]"
        style={{
          background:
            "linear-gradient(245deg, var(--bg-1) 0%, var(--bg-0) 58%, var(--bg-1) 100%)",
          boxShadow: isOpening
            ? "-24px 0 60px rgba(0,0,0,0.45)"
            : "inset 1px 0 0 rgba(255,255,255,0.05)",
        }}
      >
        {/* Subtle analytical coordinate grid */}
        <div
          className="absolute inset-5 sm:inset-8 lg:inset-11 pointer-events-none opacity-75"
          style={{
            backgroundImage: `
              linear-gradient(to right, var(--grid-stroke) 1px, transparent 1px),
              linear-gradient(to bottom, var(--grid-stroke) 1px, transparent 1px),
              linear-gradient(to right, var(--grid-dot) 1px, transparent 1px),
              linear-gradient(to bottom, var(--grid-dot) 1px, transparent 1px)
            `,
            backgroundSize: "72px 72px, 72px 72px, 18px 18px, 18px 18px",
          }}
        />

        {/* Ambient seam glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 85% 58% at 8% 50%, var(--accent-soft), transparent 66%)",
            opacity: unlocked ? 0.65 : 0.25,
            transition: "opacity 280ms ease",
          }}
        />

        {/* Recessed beveled architectural frame + corner ticks */}
        <div className="absolute inset-5 sm:inset-8 lg:inset-11 rounded-sm border border-[var(--border)] shadow-[inset_0_1px_0_rgba(255,255,255,0.05),inset_0_-1px_0_rgba(0,0,0,0.3)] pointer-events-none">
          <span className="absolute -top-px -right-px w-4 h-4 border-t border-r border-[var(--border-strong)]" />
          <span className="absolute -bottom-px -right-px w-4 h-4 border-b border-r border-[var(--border-strong)]" />
        </div>

        {/* Right SVG time-series trendline & regression nodes */}
        <svg
          viewBox="0 0 360 180"
          fill="none"
          className="hidden sm:block absolute right-10 lg:right-14 bottom-16 lg:bottom-20 w-[62%] max-w-[380px] opacity-85 pointer-events-none"
        >
          {/* Baseline */}
          <line
            x1="0"
            y1="140"
            x2="360"
            y2="34"
            stroke="var(--text-2)"
            strokeWidth="1"
            strokeDasharray="4 6"
            opacity="0.55"
          />
          {/* Area under spline */}
          <path
            d="M0 152 C52 146, 86 112, 136 106 C188 100, 214 66, 266 56 C306 48, 334 30, 360 20 L360 168 L0 168 Z"
            fill="var(--accent-soft)"
            opacity="0.7"
          />
          {/* Spline trendline */}
          <path
            d="M0 152 C52 146, 86 112, 136 106 C188 100, 214 66, 266 56 C306 48, 334 30, 360 20"
            stroke="var(--accent)"
            strokeWidth="1.75"
            opacity="0.92"
          />
          {/* Observation nodes */}
          {[
            { x: 136, y: 106 },
            { x: 266, y: 56 },
            { x: 340, y: 27 },
          ].map((pt) => (
            <g key={`${pt.x}-${pt.y}`}>
              <line
                x1={pt.x}
                y1={pt.y}
                x2={pt.x}
                y2="168"
                stroke="var(--accent)"
                strokeWidth="0.85"
                strokeDasharray="3 4"
                opacity="0.45"
              />
              <circle
                cx={pt.x}
                cy={pt.y}
                r="4"
                fill="var(--bg-0)"
                stroke="var(--accent)"
                strokeWidth="1.75"
              />
            </g>
          ))}
        </svg>

        {/* Top-right pipeline stage + verified metric etching */}
        <div className="hidden md:flex flex-col items-end gap-2 absolute right-11 top-11 font-mono">
          <div className="flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-[var(--text-1)]">
            <span>Analyze · Visualize · Deliver</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
          </div>
          <div className="text-[11px] text-[var(--text-2)] tabular-nums">
            $9.08M gross &nbsp;·&nbsp; 9.8 RPO
          </div>
        </div>

        {/* Bottom-right status engraving */}
        <div className="hidden md:flex items-center gap-2 absolute right-11 bottom-11 font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--text-2)]/75">
          <span>{unlocked ? "Unlocked" : "Sealed"}</span>
          <span
            className={`w-1.5 h-1.5 rounded-full transition-colors ${
              unlocked ? "bg-[var(--accent)]" : "bg-[var(--border-strong)]"
            }`}
          />
        </div>

        {/* Inner vertical axis scale ticks */}
        <div className="hidden sm:flex flex-col justify-between h-44 absolute left-12 top-1/2 -translate-y-1/2 font-mono text-[9px] text-[var(--text-2)]/70 tabular-nums pointer-events-none">
          {Y_TICKS.map((t) => (
            <span key={t} className="inline-flex items-center gap-1.5">
              <span className="w-2 h-px bg-[var(--border-strong)]" />
              <span>{t}</span>
            </span>
          ))}
        </div>

        {/* Vertical machined handle (right leaf) */}
        <div className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2 pointer-events-none">
          <div className="w-[3px] h-20 sm:h-28 rounded-full bg-[var(--border-strong)] shadow-[0_0_0_1px_rgba(0,0,0,0.2)] relative overflow-hidden">
            <div
              className="absolute inset-x-0 bottom-0 transition-all duration-300"
              style={{
                height: `${Math.min(100, progress)}%`,
                backgroundColor: "var(--accent)",
              }}
            />
          </div>
          <span
            className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 ${
              unlocked ? "bg-[var(--accent)]" : "bg-[var(--border-strong)]"
            }`}
          />
        </div>

        {/* Glowing center unlock seam */}
        <div
          className={`absolute left-0 inset-y-0 w-[1.5px] transition-opacity duration-200 ${
            unlocked ? "bg-[var(--accent)] opacity-100" : "opacity-0"
          }`}
          style={unlocked ? { boxShadow: "0 0 18px var(--accent)" } : undefined}
        />
      </motion.div>

      {/* Centered Frosted Display Plate */}
      <motion.div
        initial={{ opacity: 1, scale: 1 }}
        animate={{ opacity: isOpening ? 0 : 1, scale: isOpening ? 0.96 : 1 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="fixed inset-0 flex items-center justify-center p-6 pointer-events-none"
      >
        <div className="w-full max-w-md px-6 py-6 sm:px-8 sm:py-7 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-0)]/92 backdrop-blur-md shadow-[var(--elevated-shadow)] pointer-events-auto">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
