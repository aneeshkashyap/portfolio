"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/hooks";

interface PageTransitionLoaderProps {
  pageKey: string;
}

const PAGE_META: Record<string, { title: string; subtitle: string }> = {
  overview: { title: "Overview", subtitle: "Opening profile & highlights" },
  projects: { title: "Projects", subtitle: "Opening case studies & metrics" },
  "data-lab": { title: "Data Lab", subtitle: "Opening interactive datasets" },
  skills: { title: "Skills", subtitle: "Opening technical stack & evidence" },
  certificates: { title: "Certificates", subtitle: "Opening verified credentials" },
  experience: { title: "Experience", subtitle: "Opening timeline & education" },
  contact: { title: "Contact", subtitle: "Opening contact channels" },
};

let lastLoadedPage: string | null = null;

export function PageTransitionLoader({ pageKey }: PageTransitionLoaderProps) {
  const reducedMotion = useReducedMotionSafe();
  const [phase, setPhase] = useState<"idle" | "loading" | "opening">("idle");
  const [progress, setProgress] = useState(0);
  const prevPageRef = useRef<string | null>(lastLoadedPage);

  useEffect(() => {
    // Skip on the very first page load (BootIntro handles initial door reveal)
    if (prevPageRef.current === null) {
      prevPageRef.current = pageKey;
      lastLoadedPage = pageKey;
      return;
    }

    if (prevPageRef.current === pageKey) return;
    prevPageRef.current = pageKey;
    lastLoadedPage = pageKey;

    if (reducedMotion) return;

    let rafId = 0;
    let openTimer = 0;
    let doneTimer = 0;
    const durationMs = 440;
    const start = performance.now();

    const showTimer = window.setTimeout(() => {
      setProgress(0);
      setPhase("loading");
    }, 0);

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - t, 2.2);
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setProgress(100);
        openTimer = window.setTimeout(() => {
          setPhase("opening");
          doneTimer = window.setTimeout(() => setPhase("idle"), 620);
        }, 90);
      }
    };

    rafId = requestAnimationFrame(step);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPhase("opening");
        doneTimer = window.setTimeout(() => setPhase("idle"), 620);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(showTimer);
      cancelAnimationFrame(rafId);
      window.clearTimeout(openTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [pageKey, reducedMotion]);

  if (reducedMotion || phase === "idle") return null;

  const isOpening = phase === "opening";
  const meta = PAGE_META[pageKey] ?? { title: pageKey, subtitle: "Opening page" };

  return (
    <div
      onClick={() => setPhase("opening")}
      role="status"
      aria-live="polite"
      aria-label={`Opening ${meta.title} ${progress}%`}
      className="fixed inset-0 z-[90] flex overflow-hidden cursor-pointer select-none"
      style={{ pointerEvents: isOpening ? "none" : "auto" }}
    >
      {/* Left Door Panel */}
      <motion.div
        aria-hidden="true"
        initial={{ x: "0%" }}
        animate={{ x: isOpening ? "-100%" : "0%" }}
        transition={{ duration: 0.58, ease: [0.76, 0, 0.24, 1] }}
        className="w-1/2 h-full bg-[var(--bg-0)] border-r border-[var(--border-strong)] relative"
      >
        <div
          className={`absolute right-0 inset-y-0 w-[1px] transition-opacity duration-150 ${
            progress >= 90 || isOpening ? "bg-[var(--accent)] opacity-100" : "opacity-0"
          }`}
        />
      </motion.div>

      {/* Right Door Panel */}
      <motion.div
        aria-hidden="true"
        initial={{ x: "0%" }}
        animate={{ x: isOpening ? "100%" : "0%" }}
        transition={{ duration: 0.58, ease: [0.76, 0, 0.24, 1] }}
        className="w-1/2 h-full bg-[var(--bg-0)] border-l border-[var(--border-strong)] relative"
      >
        <div
          className={`absolute left-0 inset-y-0 w-[1px] transition-opacity duration-150 ${
            progress >= 90 || isOpening ? "bg-[var(--accent)] opacity-100" : "opacity-0"
          }`}
        />
      </motion.div>

      {/* Centered Label & 0% → 100% Bar */}
      <motion.div
        initial={{ opacity: 1, scale: 1 }}
        animate={{ opacity: isOpening ? 0 : 1, scale: isOpening ? 0.96 : 1 }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="fixed inset-0 flex items-center justify-center p-6 pointer-events-none"
      >
        <div className="w-full max-w-sm space-y-5 pointer-events-auto">
          <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-2)]">
            <span className="inline-flex items-center gap-2 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
              {meta.title}
            </span>
            <span className="tabular-nums text-[var(--text-2)]">
              /{pageKey === "overview" ? "" : pageKey}
            </span>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-heading text-6xl font-bold tracking-tighter text-[var(--text-0)] tabular-nums leading-none">
                {progress}
                <span className="text-[var(--accent)]">%</span>
              </span>
              <span className="font-mono text-xs text-[var(--text-2)] text-right">
                {progress < 92 ? meta.subtitle : "Opening"}
              </span>
            </div>

            <div className="h-[2px] w-full bg-[var(--bg-2)] overflow-hidden rounded-full">
              <div
                className="h-full bg-[var(--accent)] rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
