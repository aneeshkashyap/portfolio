"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Tooltip } from "./Tooltip";

export type BadgeCategory = "data" | "web" | "ml" | "warn" | "neutral";

interface BadgeProps {
  children: React.ReactNode;
  category?: BadgeCategory;
  tooltip?: string;
  className?: string;
}

const DOT_COLOR: Record<BadgeCategory, string> = {
  data: "bg-[#10F5A0]",
  web: "bg-[#3B82F6]",
  ml: "bg-[#22D3EE]",
  warn: "bg-[#F5B83D]",
  neutral: "bg-[#9FB3C8]",
};

export function Badge({ children, category = "data", tooltip, className }: BadgeProps) {
  const pill = (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[var(--border)] bg-[var(--bg-1)]/90 font-mono text-[11px] text-[var(--text-1)] tabular-nums transition-transform duration-150 hover:-translate-y-0.5 hover:border-[var(--cyan)]/50",
        className
      )}
    >
      <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", DOT_COLOR[category])} />
      <span>{children}</span>
    </span>
  );

  if (tooltip) {
    return <Tooltip content={tooltip}>{pill}</Tooltip>;
  }

  return pill;
}
