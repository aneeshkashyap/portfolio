"use client";

import React from "react";
import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/hooks";

interface SparklineProps {
  values: number[];
  color?: string;
  height?: number;
  className?: string;
}

export function Sparkline({
  values,
  color = "#22D3EE",
  height = 24,
  className = "",
}: SparklineProps) {
  const reducedMotion = useReducedMotionSafe();
  if (values.length < 2) return null;

  const width = 100;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const points = values.map((v, i) => {
    const x = (i / (values.length - 1)) * width;
    const y = height - 3 - ((v - min) / range) * (height - 6);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const d = `M ${points.join(" L ")}`;
  const areaD = `${d} L ${width},${height} L 0,${height} Z`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={`w-full overflow-visible ${className}`}
      style={{ height }}
      aria-hidden="true"
    >
      <path d={areaD} fill={color} fillOpacity={0.1} />
      <motion.path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reducedMotion ? undefined : { pathLength: 0, opacity: 0.4 }}
        whileInView={reducedMotion ? undefined : { pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}
