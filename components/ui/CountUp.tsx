"use client";

import React, { useEffect, useState } from "react";
import { useInViewOnce, useReducedMotionSafe } from "@/lib/hooks";

interface CountUpProps {
  end: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  className?: string;
}

export function CountUp({
  end,
  decimals = 0,
  prefix = "",
  suffix = "",
  durationMs = 1000,
  className = "",
}: CountUpProps) {
  const { ref, inView } = useInViewOnce<HTMLSpanElement>();
  const reducedMotion = useReducedMotionSafe();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView || reducedMotion) return;
    let rafId = 0;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(end * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, end, durationMs, reducedMotion]);

  const valueToDisplay = reducedMotion ? end : inView ? current : 0;
  const formatted =
    decimals > 0
      ? valueToDisplay.toFixed(decimals)
      : new Intl.NumberFormat("en-US").format(Math.round(valueToDisplay));

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
