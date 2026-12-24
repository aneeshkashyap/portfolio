"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotionSafe } from "@/lib/hooks";
import { SplitDoorOverlay } from "./SplitDoorOverlay";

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
    const durationMs = 1350;
    const start = performance.now();

    const showTimer = window.setTimeout(() => {
      setProgress(0);
      setPhase("loading");
    }, 0);

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - t, 2.0);
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setProgress(100);
        openTimer = window.setTimeout(() => {
          setPhase("opening");
          doneTimer = window.setTimeout(() => setPhase("idle"), 920);
        }, 320);
      }
    };

    rafId = requestAnimationFrame(step);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPhase("opening");
        doneTimer = window.setTimeout(() => setPhase("idle"), 920);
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

  const meta = PAGE_META[pageKey] ?? { title: pageKey, subtitle: "Opening page" };

  return (
    <SplitDoorOverlay
      isOpening={phase === "opening"}
      progress={progress}
      duration={0.85}
      zIndexClass="z-[90]"
      role="status"
      ariaLabel={`Opening ${meta.title} ${progress}%`}
      onDismiss={() => setPhase("opening")}
    >
      <div className="space-y-5">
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
              {progress < 92 ? meta.subtitle : "Unlocking"}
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
    </SplitDoorOverlay>
  );
}
