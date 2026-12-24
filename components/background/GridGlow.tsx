"use client";

import React from "react";

export function GridGlow() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[var(--bg-0)]"
    >
      {/* Subtle Analytical Chart-Paper Grid (major + minor subdivisions) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, var(--grid-stroke) 1px, transparent 1px),
            linear-gradient(to bottom, var(--grid-stroke) 1px, transparent 1px),
            linear-gradient(to right, var(--grid-dot) 1px, transparent 1px),
            linear-gradient(to bottom, var(--grid-dot) 1px, transparent 1px)
          `,
          backgroundSize: "96px 96px, 96px 96px, 24px 24px, 24px 24px",
          maskImage:
            "radial-gradient(ellipse 92% 86% at 50% 42%, black 32%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 92% 86% at 50% 42%, black 32%, transparent 100%)",
          opacity: 0.42,
        }}
      />

      {/* Soft Upper-Right Atmospheric Glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 58% 42% at 78% 12%, var(--accent-soft), transparent 72%)",
          opacity: 0.55,
        }}
      />

      {/* Faint Vector Trendline, Confidence Band & Histogram Silhouette */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full opacity-[0.22]"
      >
        <defs>
          <linearGradient id="analyst-area-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.18" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Subtle regression baseline */}
        <line
          x1="0"
          y1="610"
          x2="1440"
          y2="210"
          stroke="var(--text-2)"
          strokeWidth="1"
          strokeDasharray="6 8"
          opacity="0.35"
        />

        {/* Soft area fill under primary time-series curve */}
        <path
          d="M0 680 C160 660, 240 580, 380 560 C520 540, 620 440, 760 460 C900 480, 1000 310, 1140 280 C1260 255, 1360 190, 1440 165 L1440 900 L0 900 Z"
          fill="url(#analyst-area-grad)"
        />

        {/* Primary spline trendline */}
        <path
          d="M0 680 C160 660, 240 580, 380 560 C520 540, 620 440, 760 460 C900 480, 1000 310, 1140 280 C1260 255, 1360 190, 1440 165"
          stroke="var(--accent)"
          strokeWidth="1.5"
          opacity="0.65"
        />

        {/* Secondary moving-average comparison line */}
        <path
          d="M0 730 C190 705, 310 640, 480 610 C650 580, 780 520, 940 490 C1100 460, 1280 390, 1440 340"
          stroke="var(--text-2)"
          strokeWidth="1"
          opacity="0.38"
        />

        {/* Discrete observation nodes */}
        {[
          { x: 380, y: 560 },
          { x: 760, y: 460 },
          { x: 1140, y: 280 },
          { x: 1360, y: 190 },
        ].map((pt) => (
          <g key={`${pt.x}-${pt.y}`}>
            <line
              x1={pt.x}
              y1={pt.y}
              x2={pt.x}
              y2="900"
              stroke="var(--accent)"
              strokeWidth="0.75"
              strokeDasharray="3 6"
              opacity="0.22"
            />
            <circle
              cx={pt.x}
              cy={pt.y}
              r="3.5"
              fill="var(--bg-0)"
              stroke="var(--accent)"
              strokeWidth="1.5"
              opacity="0.85"
            />
          </g>
        ))}

        {/* Quiet bottom-left histogram distribution silhouette */}
        {[
          { x: 56, h: 28 },
          { x: 82, h: 46 },
          { x: 108, h: 74 },
          { x: 134, h: 112 },
          { x: 160, h: 148 },
          { x: 186, h: 120 },
          { x: 212, h: 86 },
          { x: 238, h: 58 },
          { x: 264, h: 36 },
          { x: 290, h: 20 },
        ].map((bar) => (
          <rect
            key={bar.x}
            x={bar.x}
            y={860 - bar.h}
            width="18"
            height={bar.h}
            rx="2"
            fill={bar.x === 160 ? "var(--accent)" : "var(--text-2)"}
            opacity={bar.x === 160 ? "0.24" : "0.14"}
          />
        ))}
      </svg>
    </div>
  );
}
