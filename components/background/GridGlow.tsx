"use client";

import React from "react";

export function GridGlow() {
  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* 48px graph-paper grid + dot markers */}
      <div className="absolute inset-0 terminal-graph-grid" />

      {/* Top-left blurred green radial glow (~10% opacity) */}
      <div
        className="animate-glow-drift absolute -top-44 -left-44 w-[38rem] h-[38rem] rounded-full blur-3xl opacity-[0.11]"
        style={{ background: "radial-gradient(circle, #10F5A0 0%, transparent 70%)" }}
      />

      {/* Bottom-right blurred blue radial glow (~10% opacity) */}
      <div
        className="animate-glow-drift absolute -bottom-48 -right-44 w-[42rem] h-[42rem] rounded-full blur-3xl opacity-[0.11]"
        style={{
          background: "radial-gradient(circle, #3B82F6 0%, transparent 70%)",
          animationDelay: "-11s",
        }}
      />

      {/* Fine scanline overlay (2-3% opacity) */}
      <div className="absolute inset-0 terminal-scanlines" />
    </div>
  );
}
