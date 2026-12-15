"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const mql = window.matchMedia(REDUCED_MOTION_QUERY);
  mql.addEventListener("change", callback);
  window.addEventListener("reduced-effects-change", callback);
  return () => {
    mql.removeEventListener("change", callback);
    window.removeEventListener("reduced-effects-change", callback);
  };
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia(REDUCED_MOTION_QUERY).matches ||
    document.documentElement.dataset.reducedEffects === "true"
  );
}

export function setReducedEffectsOverride(enabled: boolean) {
  if (typeof document === "undefined") return;
  if (enabled) {
    document.documentElement.dataset.reducedEffects = "true";
  } else {
    delete document.documentElement.dataset.reducedEffects;
  }
  window.dispatchEvent(new Event("reduced-effects-change"));
}

export function useReducedMotionSafe(): boolean {
  return useSyncExternalStore(subscribeReducedMotion, getReducedMotionSnapshot, () => false);
}

export function useMounted(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

export function useInViewOnce<T extends Element>(options?: IntersectionObserverInit) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.15, ...options }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [inView, options]);

  return { ref, inView };
}

export function useCountUp(target: number, active: boolean, durationMs = 1100): number {
  const reducedMotion = useReducedMotionSafe();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active || reducedMotion) return;

    let rafId = 0;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, active, durationMs, reducedMotion]);

  return reducedMotion ? target : value;
}

export function useHotkeys(
  combo: { key: string; metaOrCtrl?: boolean; shift?: boolean },
  handler: (event: KeyboardEvent) => void
) {
  useEffect(() => {
    const listener = (e: KeyboardEvent) => {
      const keyMatch = e.key.toLowerCase() === combo.key.toLowerCase();
      const modMatch = combo.metaOrCtrl ? e.metaKey || e.ctrlKey : !e.metaKey && !e.ctrlKey;
      const shiftMatch = combo.shift ? e.shiftKey : !e.shiftKey;
      if (keyMatch && modMatch && shiftMatch) {
        e.preventDefault();
        handler(e);
      }
    };
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, [combo.key, combo.metaOrCtrl, combo.shift, handler]);
}
