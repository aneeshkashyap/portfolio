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
  data: "bg-[var(--green)]",
  web: "bg-[var(--blue)]",
  ml: "bg-[var(--green-deep)]",
  warn: "bg-[var(--blue-deep)]",
  neutral: "bg-[var(--text-2)]",
};

const PILL_TINT: Record<BadgeCategory, string> = {
  data: "border-[var(--green)]/30 bg-[var(--green)]/10 text-[var(--green)]",
  web: "border-[var(--blue)]/30 bg-[var(--blue)]/10 text-[var(--blue)]",
  ml: "border-[var(--green-deep)]/30 bg-[var(--green-deep)]/10 text-[var(--green-deep)]",
  warn: "border-[var(--blue-deep)]/35 bg-[var(--blue-deep)]/12 text-[var(--blue)]",
  neutral: "border-[var(--border)] bg-[var(--surface)] text-[var(--text-1)]",
};

export function Badge({ children, category = "data", tooltip, className }: BadgeProps) {
  const pill = (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-[11px] tabular-nums transition-all duration-150 hover:-translate-y-0.5 hover:brightness-110",
        PILL_TINT[category],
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
