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
    <div className="rounded-xl border border-[#38BDF8]/35 bg-[#030712]/95 px-3 py-2 shadow-[0_12px_32px_rgba(0,0,0,0.75)] backdrop-blur-xl font-mono text-[11px] space-y-1">
      {label !== undefined && (
        <div className="text-[#E6F1FF] font-bold border-b border-[#38BDF8]/20 pb-1">
          {String(label)}
        </div>
      )}
      {payload.map((entry, idx) => (
        <div key={idx} className="flex items-center justify-between gap-4 tabular-nums">
          <span className="flex items-center gap-1.5 text-[#C5D3E6]">
            <span
              className="w-2 h-2 rounded-full inline-block"
              style={{ backgroundColor: entry.color ?? "#00F5A0" }}
            />
            {entry.name ?? "Value"}
          </span>
          <span className="font-bold text-[#00F5A0]">
            {entry.value}
            {unitSuffix ? ` ${unitSuffix}` : ""}
          </span>
        </div>
      ))}
    </div>
  );
}
