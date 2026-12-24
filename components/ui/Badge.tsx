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
  data: "bg-[var(--accent)]",
  web: "bg-[var(--text-2)]",
  ml: "bg-[var(--accent)]/80",
  warn: "bg-[var(--text-1)]",
  neutral: "bg-[var(--text-2)]/70",
};

const PILL_STYLE: Record<BadgeCategory, string> = {
  data: "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]",
  web: "border-[var(--border)] bg-[var(--bg-2)] text-[var(--text-1)]",
  ml: "border-[var(--border)] bg-[var(--bg-2)] text-[var(--text-0)]",
  warn: "border-[var(--border-strong)] bg-[var(--bg-2)] text-[var(--text-0)]",
  neutral: "border-[var(--border)] bg-[var(--bg-2)]/70 text-[var(--text-1)]",
};

export function Badge({ children, category = "neutral", tooltip, className }: BadgeProps) {
  const pill = (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-[11px] tabular-nums transition-colors duration-150 hover:border-[var(--border-strong)]",
        PILL_STYLE[category],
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
