"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useReducedMotionSafe } from "@/lib/hooks";

export type ChipTone = "cyan" | "emerald" | "amber" | "violet" | "rose" | "neutral";

interface ChipProps {
  children: React.ReactNode;
  tone?: ChipTone;
  bracketed?: boolean;
  active?: boolean;
  layoutId?: string;
  onClick?: () => void;
  className?: string;
  title?: string;
}

const TONE_MAP: Record<ChipTone, string> = {
  cyan: "text-[var(--text-1)] border-[var(--border)] bg-[var(--bg-2)]",
  emerald: "text-[var(--accent)] border-[var(--accent-border)] bg-[var(--accent-soft)]",
  amber: "text-[var(--text-0)] border-[var(--border-strong)] bg-[var(--bg-2)]",
  violet: "text-[var(--text-1)] border-[var(--border)] bg-[var(--bg-2)]",
  rose: "text-[var(--text-1)] border-[var(--border)] bg-[var(--bg-2)]",
  neutral: "text-[var(--text-1)] border-[var(--border)] bg-[var(--bg-2)]/70",
};

export function Chip({
  children,
  tone = "neutral",
  bracketed = false,
  active = false,
  layoutId,
  onClick,
  className,
  title,
}: ChipProps) {
  const reducedMotion = useReducedMotionSafe();
  const baseClass = cn(
    "relative inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-mono text-[11px] tabular-nums transition-colors",
    active
      ? "text-[var(--on-accent)] border-[var(--accent)] font-semibold"
      : TONE_MAP[tone],
    onClick && "hover:border-[var(--border-strong)] active:scale-[0.985]",
    className
  );

  const body = (
    <>
      {active && layoutId && (
        <motion.span
          layoutId={layoutId}
          transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
          className="absolute inset-0 rounded-lg bg-[var(--accent)]"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-1">
        {bracketed && <span className="opacity-60">[</span>}
        {children}
        {bracketed && <span className="opacity-60">]</span>}
      </span>
    </>
  );

  if (onClick) {
    return (
      <button type="button" onClick={onClick} title={title} className={baseClass}>
        {body}
      </button>
    );
  }

  return (
    <span title={title} className={baseClass}>
      {body}
    </span>
  );
}
