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
  data: "bg-[#00F5A0]",
  web: "bg-[#38BDF8]",
  ml: "bg-[#10B981]",
  warn: "bg-[#2563EB]",
  neutral: "bg-[#7C8DA6]",
};

const PILL_TINT: Record<BadgeCategory, string> = {
  data: "border-[#00F5A0]/25 bg-[#00F5A0]/10 text-[#00F5A0]",
  web: "border-[#38BDF8]/25 bg-[#38BDF8]/10 text-[#38BDF8]",
  ml: "border-[#10B981]/25 bg-[#10B981]/10 text-[#10B981]",
  warn: "border-[#2563EB]/35 bg-[#2563EB]/15 text-[#38BDF8]",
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
