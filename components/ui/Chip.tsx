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
  cyan: "text-[var(--blue)] border-[var(--blue)]/30 bg-[var(--blue)]/10",
  emerald: "text-[var(--green)] border-[var(--green)]/30 bg-[var(--green)]/10",
  amber: "text-[var(--green-deep)] border-[var(--green-deep)]/30 bg-[var(--green-deep)]/10",
  violet: "text-[var(--blue)] border-[var(--blue-deep)]/40 bg-[var(--blue-deep)]/12",
  rose: "text-[var(--blue)] border-[var(--blue)]/30 bg-[var(--blue)]/10",
  neutral: "text-[var(--text-1)] border-[var(--border)] bg-[var(--bg-1)]",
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
      ? "text-[var(--on-accent)] border-[var(--green)] font-semibold"
      : TONE_MAP[tone],
    onClick && "hover:border-[var(--blue)]/60 active:scale-[0.98]",
    className
  );

  const body = (
    <>
      {active && layoutId && (
        <motion.span
          layoutId={layoutId}
          transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }}
          className="absolute inset-0 rounded-lg bg-signature-gradient"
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
