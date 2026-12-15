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
  cyan: "text-[#22D3EE] border-[#22D3EE]/35 bg-[#22D3EE]/10",
  emerald: "text-[#34D399] border-[#34D399]/35 bg-[#34D399]/10",
  amber: "text-[#FBBF24] border-[#FBBF24]/35 bg-[#FBBF24]/10",
  violet: "text-[#A78BFA] border-[#A78BFA]/35 bg-[#A78BFA]/10",
  rose: "text-[#FB7185] border-[#FB7185]/35 bg-[#FB7185]/10",
  neutral: "text-[var(--text-secondary)] border-[var(--border-subtle)] bg-[var(--bg-inset)]",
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
      ? "text-[#0A0E14] border-[#22D3EE] font-semibold"
      : TONE_MAP[tone],
    onClick && "hover:border-[#22D3EE]/60 active:scale-[0.98]",
    className
  );

  const body = (
    <>
      {active && layoutId && (
        <motion.span
          layoutId={layoutId}
          transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }}
          className="absolute inset-0 rounded-lg bg-[#22D3EE]"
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
