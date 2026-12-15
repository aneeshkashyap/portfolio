"use client";

import React, { useEffect, useState } from "react";
import { useReducedMotionSafe } from "@/lib/hooks";

export function WorkstationBackground() {
  const reducedMotion = useReducedMotionSafe();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        setScrollY(window.scrollY);
        rafId = 0;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const parallaxOffset = reducedMotion ? 0 : Math.round(scrollY * 0.08);
  const glowY = reducedMotion ? 22 : Math.min(82, 18 + (scrollY / 2400) * 60);

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Subtle graph-paper + dotted grid with slow scroll parallax */}
      <div
        className="absolute -inset-24 workstation-grid opacity-80"
        style={{
          transform: `translate3d(0, ${-parallaxOffset % 96}px, 0)`,
        }}
      />

      {/* Soft scroll-reactive ambient radial glow */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(620px circle at 50% ${glowY}%, rgba(34, 211, 238, 0.08), transparent 68%)`,
        }}
      />

      {/* Faint scanline overlay (< 4% opacity) */}
      <div className="absolute inset-0 workstation-scanlines" />
    </div>
  );
}
