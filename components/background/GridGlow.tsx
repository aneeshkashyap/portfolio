"use client";

import React from "react";

export function GridGlow() {
  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* 48px graph-paper grid + dot markers */}
      <div className="absolute inset-0 terminal-graph-grid" />

      {/* Slow sweeping subtle scan-line gradient */}
      <div
        className="animate-scan-sweep absolute inset-x-0 h-32 opacity-[0.045]"
        style={{
          background:
            "linear-gradient(to bottom, transparent, rgba(0, 245, 160, 0.35), rgba(56, 189, 248, 0.25), transparent)",
        }}
      />

      {/* Top-left blurred green radial glow */}
      <div
        className="animate-glow-drift absolute -top-44 -left-44 w-[38rem] h-[38rem] rounded-full blur-3xl opacity-[0.1]"
        style={{ background: "radial-gradient(circle, #00F5A0 0%, transparent 70%)" }}
      />

      {/* Bottom-right blurred blue radial glow */}
      <div
        className="animate-glow-drift absolute -bottom-48 -right-44 w-[42rem] h-[42rem] rounded-full blur-3xl opacity-[0.11]"
        style={{
          background: "radial-gradient(circle, #2563EB 0%, transparent 70%)",
          animationDelay: "-10s",
        }}
      />

      {/* Fine static scanlines */}
      <div className="absolute inset-0 terminal-scanlines" />
    </div>
  );
}
