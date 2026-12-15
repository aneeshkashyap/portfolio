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
  cyan: "text-[#38BDF8] border-[#38BDF8]/30 bg-[#38BDF8]/10",
  emerald: "text-[#00F5A0] border-[#00F5A0]/30 bg-[#00F5A0]/10",
  amber: "text-[#10B981] border-[#10B981]/30 bg-[#10B981]/10",
  violet: "text-[#38BDF8] border-[#2563EB]/40 bg-[#2563EB]/15",
  rose: "text-[#38BDF8] border-[#38BDF8]/30 bg-[#38BDF8]/10",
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
      ? "text-[#030712] border-[#00F5A0] font-semibold"
      : TONE_MAP[tone],
    onClick && "hover:border-[#38BDF8]/60 active:scale-[0.98]",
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
