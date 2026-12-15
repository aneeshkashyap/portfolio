"use client";

import React from "react";
import { cn, formatInteger } from "@/lib/utils";
import { useCountUp, useInViewOnce } from "@/lib/hooks";
import { Sparkline } from "./Sparkline";

export type KpiTone = "cyan" | "emerald" | "amber" | "violet" | "rose";

interface KpiTileProps {
  label: string;
  targetValue?: number;
  suffix?: string;
  displayValue?: string;
  sublabel: string;
  tone?: KpiTone;
  sparkline?: number[];
  className?: string;
}

const TONE_COLOR: Record<KpiTone, { text: string; hex: string; border: string }> = {
  cyan: { text: "text-[#22D3EE]", hex: "#22D3EE", border: "hover:border-[#22D3EE]/50" },
  emerald: { text: "text-[#34D399]", hex: "#34D399", border: "hover:border-[#34D399]/50" },
  amber: { text: "text-[#FBBF24]", hex: "#FBBF24", border: "hover:border-[#FBBF24]/50" },
  violet: { text: "text-[#A78BFA]", hex: "#A78BFA", border: "hover:border-[#A78BFA]/50" },
  rose: { text: "text-[#FB7185]", hex: "#FB7185", border: "hover:border-[#FB7185]/50" },
};

export function KpiTile({
  label,
  targetValue,
  suffix = "",
  displayValue,
  sublabel,
  tone = "cyan",
  sparkline,
  className,
}: KpiTileProps) {
  const { ref, inView } = useInViewOnce<HTMLDivElement>();
  const animatedNumber = useCountUp(targetValue ?? 0, inView && targetValue !== undefined);
  const palette = TONE_COLOR[tone];

  return (
    <div
      ref={ref}
      className={cn(
        "p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 transition-colors space-y-1.5",
        palette.border,
        className
      )}
    >
      <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] block">
        {label}
      </span>
      <div className={cn("font-mono text-lg sm:text-xl font-bold tabular-nums leading-tight", palette.text)}>
        {displayValue ?? `${formatInteger(animatedNumber)}${suffix ? ` ${suffix}` : ""}`}
      </div>
      {sparkline && sparkline.length > 1 && (
        <div className="pt-0.5">
          <Sparkline values={sparkline} color={palette.hex} height={22} />
        </div>
      )}
      <span className="font-mono text-[10px] text-[var(--text-muted)] block truncate">
        {sublabel}
      </span>
    </div>
  );
}
