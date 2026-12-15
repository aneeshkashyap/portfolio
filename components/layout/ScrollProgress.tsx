"use client";

import React from "react";

interface ScrollProgressProps {
  progress: number;
}

export function ScrollProgress({ progress }: ScrollProgressProps) {
  const clamped = Math.min(100, Math.max(0, Math.round(progress * 100)));

  return (
    <div
      role="progressbar"
      aria-label="Page reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
      className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-[var(--bg-0)]/80 pointer-events-none"
    >
      <div
        className="h-full bg-signature-gradient transition-[width] duration-150 ease-out"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
