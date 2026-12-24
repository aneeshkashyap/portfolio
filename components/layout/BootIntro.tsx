"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useReducedMotionSafe } from "@/lib/hooks";

const STAGES = [
  { threshold: 0, label: "Initializing workspace" },
  { threshold: 30, label: "Loading 4 verified datasets" },
  { threshold: 62, label: "Hydrating charts & case studies" },
  { threshold: 90, label: "Opening" },
];

const DATASETS = [
  { label: "Ola / Uber", rows: "103,024", at: 25 },
  { label: "Delhi AQI", rows: "52,560", at: 50 },
  { label: "Footwear", rows: "30,000", at: 75 },
  { label: "T20 WC 24", rows: "12,850", at: 92 },
];

let bootAlreadyPlayed = false;

export function BootIntro() {
  const reducedMotion = useReducedMotionSafe();
  const [phase, setPhase] = useState<"loading" | "opening" | "done">(() =>
    bootAlreadyPlayed ? "done" : "loading"
  );
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reducedMotion || phase === "done") return;
    if (phase === "opening") {
      const doneTimer = window.setTimeout(() => setPhase("done"), 720);
      return () => window.clearTimeout(doneTimer);
    }

    bootAlreadyPlayed = true;
    let rafId = 0;
    let openTimer = 0;
    const durationMs = 1250;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - t, 2.4);
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setProgress(100);
        openTimer = window.setTimeout(() => setPhase("opening"), 160);
      }
    };

    rafId = requestAnimationFrame(step);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        setPhase("opening");
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(openTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [reducedMotion, phase]);

  if (reducedMotion || phase === "done") return null;

  const isOpening = phase === "opening";
  const currentStage =
    [...STAGES].reverse().find((s) => progress >= s.threshold)?.label ?? STAGES[0].label;

  return (
    <div
      onClick={() => setPhase("opening")}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio loading progress"
      className="fixed inset-0 z-[100] flex overflow-hidden cursor-pointer select-none"
      style={{ pointerEvents: isOpening ? "none" : "auto" }}
    >
      {/* Left Door Panel */}
      <motion.div
        aria-hidden="true"
        initial={{ x: "0%" }}
        animate={{ x: isOpening ? "-100%" : "0%" }}
        transition={{ duration: 0.68, ease: [0.76, 0, 0.24, 1] }}
        className="w-1/2 h-full bg-[var(--bg-0)] border-r border-[var(--border-strong)] relative"
      >
        <div
          className={`absolute right-0 inset-y-0 w-[1px] transition-opacity duration-200 ${
            progress >= 95 || isOpening ? "bg-[var(--accent)] opacity-100" : "opacity-0"
          }`}
        />
      </motion.div>

      {/* Right Door Panel */}
      <motion.div
        aria-hidden="true"
        initial={{ x: "0%" }}
        animate={{ x: isOpening ? "100%" : "0%" }}
        transition={{ duration: 0.68, ease: [0.76, 0, 0.24, 1] }}
        className="w-1/2 h-full bg-[var(--bg-0)] border-l border-[var(--border-strong)] relative"
      >
        <div
          className={`absolute left-0 inset-y-0 w-[1px] transition-opacity duration-200 ${
            progress >= 95 || isOpening ? "bg-[var(--accent)] opacity-100" : "opacity-0"
          }`}
        />
      </motion.div>

      {/* Centered Content (fades out cleanly right as the doors part) */}
      <motion.div
        initial={{ opacity: 1, scale: 1 }}
        animate={{ opacity: isOpening ? 0 : 1, scale: isOpening ? 0.96 : 1 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="fixed inset-0 flex items-center justify-center p-6 pointer-events-none"
      >
        <div className="w-full max-w-md space-y-8 pointer-events-auto">
          <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-2)]">
            <span className="inline-flex items-center gap-2 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
              Aneesh Kashyap
            </span>
            <button
              type="button"
              onClick={() => setPhase("opening")}
              className="hover:text-[var(--text-0)] transition-colors"
            >
              Skip [Esc]
            </button>
          </div>

          <div className="space-y-3">
            <div className="flex items-baseline justify-between">
              <span
                aria-live="polite"
                className="font-heading text-6xl sm:text-7xl font-bold tracking-tighter text-[var(--text-0)] tabular-nums leading-none"
              >
                {progress}
                <span className="text-[var(--accent)]">%</span>
              </span>
              <span className="font-mono text-xs text-[var(--text-2)]">
                {currentStage}
              </span>
            </div>

            <div className="h-[2px] w-full bg-[var(--bg-2)] overflow-hidden rounded-full">
              <div
                className="h-full bg-[var(--accent)] rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-[var(--border)] font-mono text-[11px]">
            {DATASETS.map((ds) => {
              const loaded = progress >= ds.at;
              return (
                <div key={ds.label} className="space-y-0.5">
                  <div className="flex items-center gap-1 text-[var(--text-2)] text-[10px]">
                    {loaded ? (
                      <Check size={10} className="text-[var(--accent)] shrink-0" />
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--border-strong)] shrink-0" />
                    )}
                    <span className="truncate">{ds.label}</span>
                  </div>
                  <div
                    className={`tabular-nums font-semibold transition-colors ${
                      loaded ? "text-[var(--text-0)]" : "text-[var(--text-2)]/50"
                    }`}
                  >
                    {ds.rows}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
