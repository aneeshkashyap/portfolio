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

// 4x4 illustrative correlation intensity matrix (labeled as verified metric axes)
const HEATMAP_LABELS = ["PM2.5", "TEMP", "WIND", "AQI"];
const HEATMAP_VALS = [
  [1.0, -0.78, -0.62, 0.94],
  [-0.78, 1.0, 0.34, -0.74],
  [-0.62, 0.34, 1.0, -0.58],
  [0.94, -0.74, -0.58, 1.0],
];

// Inverse scatter coordinates reflecting r = -0.78 pattern (illustrative visual)
const SCATTER_POINTS = [
  { x: 26, y: 24 }, { x: 42, y: 38 }, { x: 56, y: 32 },
  { x: 74, y: 50 }, { x: 92, y: 44 }, { x: 108, y: 66 },
  { x: 128, y: 58 }, { x: 146, y: 78 }, { x: 168, y: 74 },
  { x: 188, y: 92 }, { x: 208, y: 88 }, { x: 226, y: 108 },
  { x: 248, y: 102 }, { x: 268, y: 120 }, { x: 288, y: 128 },
];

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
      {/* Left Advanced Data Analytics Door Leaf */}
      <motion.div
        aria-hidden="true"
        initial={{ x: "0%" }}
        animate={{ x: isOpening ? "-102%" : "0%" }}
        transition={{ duration, ease: [0.76, 0, 0.24, 1] }}
        className="relative w-1/2 h-full overflow-hidden border-r border-[var(--border-strong)]"
        style={{
          background:
            "linear-gradient(125deg, var(--bg-1) 0%, var(--bg-0) 56%, var(--bg-1) 100%)",
          boxShadow: isOpening
            ? "24px 0 60px rgba(0,0,0,0.5)"
            : "inset -1px 0 0 rgba(255,255,255,0.05)",
        }}
      >
        {/* High-craft analytical coordinate grid */}
        <div
          className="absolute inset-5 sm:inset-8 lg:inset-10 pointer-events-none opacity-80"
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
              "radial-gradient(ellipse 80% 55% at 94% 50%, var(--accent-soft), transparent 68%)",
            opacity: unlocked ? 0.72 : 0.3,
            transition: "opacity 280ms ease",
          }}
        />

        {/* Recessed beveled architectural frame + corner ticks */}
        <div className="absolute inset-5 sm:inset-8 lg:inset-10 rounded-sm border border-[var(--border)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),inset_0_-1px_0_rgba(0,0,0,0.35)] pointer-events-none">
          <span className="absolute -top-px -left-px w-4 h-4 border-t border-l border-[var(--accent)]/60" />
          <span className="absolute -bottom-px -left-px w-4 h-4 border-b border-l border-[var(--accent)]/60" />
        </div>

        {/* Left Leaf Structured Analytics Panels */}
        <div className="hidden lg:flex flex-col justify-between h-[calc(100%-6.5rem)] w-[66%] max-w-[400px] absolute left-14 top-13 pointer-events-none">
          {/* Top: Pipeline Header + 4x4 Correlation Heatmap */}
          <div className="space-y-4">
            <div className="flex items-center justify-between font-mono">
              <div className="flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-[var(--text-1)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span>Ingest · Clean · Model</span>
              </div>
              <span className="text-[10px] text-[var(--accent)]">r = -0.78</span>
            </div>

            <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/75 backdrop-blur-sm space-y-2">
              <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-[var(--text-2)]">
                <span>Correlation Matrix</span>
                <span>Delhi AQI</span>
              </div>

              <div className="grid grid-cols-5 gap-1 font-mono text-[9px] tabular-nums">
                <div />
                {HEATMAP_LABELS.map((l) => (
                  <div key={`h-${l}`} className="text-center text-[var(--text-2)]">
                    {l}
                  </div>
                ))}
                {HEATMAP_VALS.map((row, ri) => (
                  <React.Fragment key={HEATMAP_LABELS[ri]}>
                    <div className="flex items-center text-[var(--text-2)]">
                      {HEATMAP_LABELS[ri]}
                    </div>
                    {row.map((val, ci) => {
                      const abs = Math.abs(val);
                      const isPositive = val > 0;
                      const bg = isPositive
                        ? `rgba(181, 242, 61, ${0.08 + abs * 0.34})`
                        : `rgba(133, 139, 150, ${0.12 + abs * 0.25})`;
                      return (
                        <div
                          key={`${ri}-${ci}`}
                          className="h-6 rounded flex items-center justify-center border border-[var(--border)]/60 text-[var(--text-0)]"
                          style={{ backgroundColor: bg }}
                        >
                          {val.toFixed(2)}
                        </div>
                      );
                    })}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* Middle: Recessed SQL Snippet Block */}
          <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/75 backdrop-blur-sm font-mono text-[10px] leading-relaxed text-[var(--text-1)] space-y-1">
            <div className="flex items-center justify-between text-[9px] uppercase tracking-wider text-[var(--text-2)] pb-1 border-b border-[var(--border)]/70">
              <span>Query Preview</span>
              <span className="text-[var(--accent)]">SQL</span>
            </div>
            <pre className="whitespace-pre text-[var(--text-1)]">
              <span className="text-[var(--accent)]">SELECT</span> status, <span className="text-[var(--accent)]">COUNT</span>(*) AS trips{"\n"}
              <span className="text-[var(--accent)]">FROM</span> ride_bookings{"\n"}
              <span className="text-[var(--accent)]">GROUP BY</span> status;
            </pre>
          </div>

          {/* Bottom: Histogram Distribution + Bell Curve */}
          <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/75 backdrop-blur-sm space-y-1.5">
            <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-[var(--text-2)]">
              <span>Distribution · Bell Curve</span>
              <span className="text-[var(--text-1)] tabular-nums">198,434 rows</span>
            </div>
            <svg viewBox="0 0 360 155" fill="none" className="w-full h-auto">
              <line x1="0" y1="146" x2="360" y2="146" stroke="var(--border-strong)" strokeWidth="1" />
              {LEFT_BARS.map((h, i) => {
                const scaled = Math.round(h * 0.88);
                const isPeak = i === 5;
                return (
                  <rect
                    key={i}
                    x={i * 34 + 6}
                    y={146 - scaled}
                    width="20"
                    height={scaled}
                    rx="2"
                    fill={isPeak ? "var(--accent)" : "var(--text-2)"}
                    opacity={isPeak ? (unlocked ? 0.95 : 0.72) : 0.32}
                  />
                );
              })}
              <path
                d="M16 126 C70 114, 120 72, 186 22 C248 68, 290 106, 344 122"
                stroke="var(--accent)"
                strokeWidth="1.6"
                strokeDasharray="4 4"
                opacity="0.82"
              />
            </svg>
          </div>
        </div>

        {/* Tablet/mobile fallback label */}
        <div className="lg:hidden hidden sm:flex items-center gap-2 absolute left-10 top-10 font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--text-2)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
          <span>Ingest · Clean</span>
        </div>

        {/* Inner vertical axis scale ticks */}
        <div className="hidden sm:flex flex-col justify-between h-52 absolute right-12 top-1/2 -translate-y-1/2 font-mono text-[9px] text-[var(--text-2)]/80 tabular-nums pointer-events-none">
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

      {/* Right Advanced Data Analytics Door Leaf */}
      <motion.div
        aria-hidden="true"
        initial={{ x: "0%" }}
        animate={{ x: isOpening ? "102%" : "0%" }}
        transition={{ duration, ease: [0.76, 0, 0.24, 1] }}
        className="relative w-1/2 h-full overflow-hidden border-l border-[var(--border-strong)]"
        style={{
          background:
            "linear-gradient(235deg, var(--bg-1) 0%, var(--bg-0) 56%, var(--bg-1) 100%)",
          boxShadow: isOpening
            ? "-24px 0 60px rgba(0,0,0,0.5)"
            : "inset 1px 0 0 rgba(255,255,255,0.05)",
        }}
      >
        {/* High-craft analytical coordinate grid */}
        <div
          className="absolute inset-5 sm:inset-8 lg:inset-10 pointer-events-none opacity-80"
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
              "radial-gradient(ellipse 80% 55% at 6% 50%, var(--accent-soft), transparent 68%)",
            opacity: unlocked ? 0.72 : 0.3,
            transition: "opacity 280ms ease",
          }}
        />

        {/* Recessed beveled architectural frame + corner ticks */}
        <div className="absolute inset-5 sm:inset-8 lg:inset-10 rounded-sm border border-[var(--border)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),inset_0_-1px_0_rgba(0,0,0,0.35)] pointer-events-none">
          <span className="absolute -top-px -right-px w-4 h-4 border-t border-r border-[var(--accent)]/60" />
          <span className="absolute -bottom-px -right-px w-4 h-4 border-b border-r border-[var(--accent)]/60" />
        </div>

        {/* Right Leaf Structured Analytics Panels */}
        <div className="hidden lg:flex flex-col justify-between h-[calc(100%-6.5rem)] w-[66%] max-w-[400px] absolute right-14 top-13 pointer-events-none">
          {/* Top: Header + Scatter Regression Plot */}
          <div className="space-y-4">
            <div className="flex items-center justify-between font-mono">
              <span className="text-[10px] text-[var(--accent)]">
                {unlocked ? "UNLOCKED" : "SEALED"}
              </span>
              <div className="flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-[var(--text-1)]">
                <span>Analyze · Visualize · Deliver</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
              </div>
            </div>

            <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/75 backdrop-blur-sm space-y-1.5">
              <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-[var(--text-2)]">
                <span>Regression Scatter</span>
                <span>Temp vs PM2.5</span>
              </div>
              <svg viewBox="0 0 320 144" fill="none" className="w-full h-auto">
                <line x1="12" y1="134" x2="308" y2="134" stroke="var(--border-strong)" strokeWidth="1" />
                <line x1="12" y1="12" x2="12" y2="134" stroke="var(--border-strong)" strokeWidth="1" />
                {/* Confidence corridor */}
                <path
                  d="M22 14 L296 118 L296 132 L22 36 Z"
                  fill="var(--accent-soft)"
                  opacity="0.5"
                />
                {/* Regression line */}
                <line
                  x1="22"
                  y1="25"
                  x2="296"
                  y2="125"
                  stroke="var(--accent)"
                  strokeWidth="1.5"
                  strokeDasharray="5 4"
                  opacity="0.88"
                />
                {SCATTER_POINTS.map((pt, i) => (
                  <circle
                    key={i}
                    cx={pt.x}
                    cy={pt.y}
                    r="3.2"
                    fill={i % 3 === 0 ? "var(--accent)" : "var(--text-1)"}
                    opacity={i % 3 === 0 ? 0.92 : 0.55}
                  />
                ))}
              </svg>
            </div>
          </div>

          {/* Middle: 2x2 Verified KPI Strip */}
          <div className="grid grid-cols-2 gap-2.5 font-mono">
            {[
              { label: "Total Records", value: "198,434" },
              { label: "Completion", value: "62.1%" },
              { label: "Gross Revenue", value: "$9.08M" },
              { label: "Death RPO", value: "9.8" },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="p-3 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/75 backdrop-blur-sm space-y-0.5"
              >
                <span className="text-[9px] uppercase tracking-wider text-[var(--text-2)] block">
                  {kpi.label}
                </span>
                <span className="text-sm font-bold text-[var(--text-0)] tabular-nums block">
                  {kpi.value}
                </span>
              </div>
            ))}
          </div>

          {/* Bottom: Time-Series Multi-Line Spline */}
          <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/75 backdrop-blur-sm space-y-1.5">
            <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-[var(--text-2)]">
              <span>Time-Series Forecast</span>
              <span className="text-[var(--accent)]">+ trend</span>
            </div>
            <svg viewBox="0 0 360 155" fill="none" className="w-full h-auto">
              <line x1="0" y1="146" x2="360" y2="146" stroke="var(--border-strong)" strokeWidth="1" />
              {/* Secondary moving average */}
              <path
                d="M0 132 C72 122, 134 102, 200 92 C266 82, 316 64, 360 54"
                stroke="var(--text-2)"
                strokeWidth="1.2"
                strokeDasharray="4 4"
                opacity="0.6"
              />
              {/* Area under primary curve */}
              <path
                d="M0 136 C52 128, 86 96, 136 90 C188 84, 214 54, 266 44 C306 36, 334 22, 360 14 L360 146 L0 146 Z"
                fill="var(--accent-soft)"
                opacity="0.72"
              />
              {/* Primary curve */}
              <path
                d="M0 136 C52 128, 86 96, 136 90 C188 84, 214 54, 266 44 C306 36, 334 22, 360 14"
                stroke="var(--accent)"
                strokeWidth="1.75"
              />
              {[
                { x: 136, y: 90 },
                { x: 266, y: 44 },
                { x: 344, y: 19 },
              ].map((pt) => (
                <g key={`${pt.x}-${pt.y}`}>
                  <line
                    x1={pt.x}
                    y1={pt.y}
                    x2={pt.x}
                    y2="146"
                    stroke="var(--accent)"
                    strokeWidth="0.75"
                    strokeDasharray="3 4"
                    opacity="0.45"
                  />
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="3.8"
                    fill="var(--bg-0)"
                    stroke="var(--accent)"
                    strokeWidth="1.75"
                  />
                </g>
              ))}
            </svg>
          </div>
        </div>

        {/* Tablet/mobile fallback label */}
        <div className="lg:hidden hidden sm:flex items-center gap-2 absolute right-10 top-10 font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--text-2)]">
          <span>Analyze · Visualize</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
        </div>

        {/* Inner vertical axis scale ticks */}
        <div className="hidden sm:flex flex-col justify-between h-52 absolute left-12 top-1/2 -translate-y-1/2 font-mono text-[9px] text-[var(--text-2)]/80 tabular-nums pointer-events-none">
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
        <div className="w-full max-w-md px-6 py-6 sm:px-8 sm:py-7 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-0)]/94 backdrop-blur-md shadow-[var(--elevated-shadow)] pointer-events-auto">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
