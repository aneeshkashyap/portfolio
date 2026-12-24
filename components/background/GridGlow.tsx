"use client";

import React from "react";

export function GridGlow() {
  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Whisper-faint minimalist dot grid */}
      <div className="absolute inset-0 terminal-graph-grid" />

      {/* Subtle neutral top-edge vignette for editorial depth */}
      <div
        className="absolute inset-x-0 top-0 h-[46vh]"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 0%, rgba(181, 242, 61, 0.045), transparent 72%)",
        }}
      />
    </div>
  );
}
