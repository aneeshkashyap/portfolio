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
  sublabel,
  sparkline,
  accentColor = "#10F5A0",
}: KpiCardProps) {
  return (
    <GlowCard>
      <div className="p-3.5 space-y-1.5">
        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-2)] block">
          {label}
        </span>
        <div
          className="font-mono text-lg sm:text-xl font-bold tabular-nums leading-tight"
          style={{ color: accentColor }}
        >
          {staticValue ?? (
            <CountUp end={value ?? 0} decimals={decimals} prefix={prefix} suffix={suffix} />
          )}
        </div>
        <Sparkline values={sparkline} color={accentColor} height={20} />
        <span className="font-mono text-[10px] text-[var(--text-2)] block truncate">
          {sublabel}
        </span>
      </div>
    </GlowCard>
  );
}
