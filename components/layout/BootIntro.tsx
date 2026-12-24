"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { useReducedMotionSafe } from "@/lib/hooks";

const STAGES = [
  { threshold: 0, label: "Initializing workspace" },
  { threshold: 30, label: "Loading 4 verified datasets" },
  { threshold: 62, label: "Hydrating charts & case studies" },
  { threshold: 90, label: "Ready" },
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
  const [visible, setVisible] = useState(() => !bootAlreadyPlayed);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reducedMotion || !visible) return;
    bootAlreadyPlayed = true;

    let rafId = 0;
    let holdTimer = 0;
    const durationMs = 1400;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - t, 2.5);
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setProgress(100);
        holdTimer = window.setTimeout(() => setVisible(false), 260);
      }
    };

    rafId = requestAnimationFrame(step);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        setVisible(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(holdTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [reducedMotion, visible]);

  if (reducedMotion) return null;

  const currentStage =
    [...STAGES].reverse().find((s) => progress >= s.threshold)?.label ?? STAGES[0].label;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => setVisible(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio loading progress"
          className="fixed inset-0 z-[100] bg-[var(--bg-0)] flex items-center justify-center p-6 cursor-pointer select-none"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md space-y-8"
          >
            {/* Top label + Skip */}
            <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-2)]">
              <span className="inline-flex items-center gap-2 uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                Aneesh Kashyap
              </span>
              <button
                type="button"
                onClick={() => setVisible(false)}
                className="hover:text-[var(--text-0)] transition-colors"
              >
                Skip [Esc]
              </button>
            </div>

            {/* Oversized 0% → 100% Display Numeral */}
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

              {/* Razor-thin 2px lime progress line */}
              <div className="h-[2px] w-full bg-[var(--bg-2)] overflow-hidden rounded-full">
                <div
                  className="h-full bg-[var(--accent)] rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Compact Verified Dataset Row */}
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
      )}
    </AnimatePresence>
  );
}
