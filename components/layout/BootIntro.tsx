"use client";

import React, { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { useReducedMotionSafe } from "@/lib/hooks";
import { SplitDoorOverlay } from "./SplitDoorOverlay";

const STAGES = [
  { threshold: 0, label: "Initializing workspace" },
  { threshold: 30, label: "Loading 4 verified datasets" },
  { threshold: 62, label: "Hydrating charts & case studies" },
  { threshold: 90, label: "Unlocking" },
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
      const doneTimer = window.setTimeout(() => setPhase("done"), 1020);
      return () => window.clearTimeout(doneTimer);
    }

    bootAlreadyPlayed = true;
    let rafId = 0;
    let openTimer = 0;
    const durationMs = 2600;
    const start = performance.now();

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
        openTimer = window.setTimeout(() => setPhase("opening"), 450);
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

  const currentStage =
    [...STAGES].reverse().find((s) => progress >= s.threshold)?.label ?? STAGES[0].label;

  return (
    <SplitDoorOverlay
      isOpening={phase === "opening"}
      progress={progress}
      duration={0.95}
      zIndexClass="z-[100]"
      role="dialog"
      ariaLabel="Portfolio loading progress"
      onDismiss={() => setPhase("opening")}
    >
      <div className="space-y-7">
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

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-[var(--border)] font-mono text-[11px]">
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
    </SplitDoorOverlay>
  );
}
