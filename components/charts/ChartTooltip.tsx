"use client";

import React from "react";

export interface ChartTooltipPayloadItem {
  name?: string;
  value?: number | string;
  color?: string;
  unit?: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: ChartTooltipPayloadItem[];
  label?: string | number;
  unitSuffix?: string;
}

export function ChartTooltip({ active, payload, label, unitSuffix }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-inset)]/95 px-3 py-2 shadow-2xl backdrop-blur-md font-mono text-[11px] space-y-1">
      {label !== undefined && (
        <div className="text-[var(--text-primary)] font-bold border-b border-[var(--border-subtle)] pb-1">
          {String(label)}
        </div>
      )}
      {payload.map((entry, idx) => (
        <div key={idx} className="flex items-center justify-between gap-4 tabular-nums">
          <span className="flex items-center gap-1.5 text-[var(--text-secondary)]">
            <span
              className="w-2 h-2 rounded-full inline-block"
              style={{ backgroundColor: entry.color ?? "#22D3EE" }}
            />
            {entry.name ?? "Value"}
          </span>
          <span className="font-bold text-[var(--text-primary)]">
            {entry.value}
            {unitSuffix ? ` ${unitSuffix}` : ""}
          </span>
        </div>
      ))}
    </div>
  );
}
