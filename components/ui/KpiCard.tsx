"use client";

import React from "react";
import { GlowCard } from "./GlowCard";
import { Sparkline } from "./Sparkline";
import { CountUp } from "./CountUp";

interface KpiCardProps {
  label: string;
  value?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  staticValue?: string;
  delta?: string;
  sublabel: string;
  sparkline: number[];
  accentColor?: string;
}

export function KpiCard({
  label,
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  staticValue,
  delta,
  sublabel,
  sparkline,
}: KpiCardProps) {
  return (
    <GlowCard>
      <div className="p-4 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-2)] truncate">
            {label}
          </span>
          {delta && (
            <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent)] tabular-nums shrink-0">
              {delta}
            </span>
          )}
        </div>
        <div className="font-heading text-xl sm:text-2xl font-bold tabular-nums leading-none text-[var(--text-0)]">
          {staticValue ?? (
            <CountUp end={value ?? 0} decimals={decimals} prefix={prefix} suffix={suffix} />
          )}
        </div>
        <Sparkline values={sparkline} color="var(--accent)" height={18} />
        <span className="font-mono text-[10px] text-[var(--text-2)] block truncate">
          {sublabel}
        </span>
      </div>
    </GlowCard>
  );
}
