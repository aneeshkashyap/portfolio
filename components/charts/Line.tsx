"use client";

import React, { useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Brush,
} from "recharts";
import { ChartTooltip } from "./ChartTooltip";
import { useMounted } from "@/lib/hooks";

export interface LineDatum {
  label: string;
  value: number;
  secondary?: number;
}

interface LineProps {
  data: LineDatum[];
  primaryLabel?: string;
  secondaryLabel?: string;
  primaryColor?: string;
  secondaryColor?: string;
  unitSuffix?: string;
  height?: number;
  showBrush?: boolean;
}

export function Line({
  data,
  primaryLabel = "Primary",
  secondaryLabel = "Secondary",
  primaryColor = "var(--accent)",
  secondaryColor = "var(--series-muted)",
  unitSuffix = "",
  height = 240,
  showBrush = false,
}: LineProps) {
  const mounted = useMounted();
  const hasSecondary = data.some((d) => d.secondary !== undefined);
  const [showPrimary, setShowPrimary] = useState(true);
  const [showSecondary, setShowSecondary] = useState(true);
  const [hoverVal, setHoverVal] = useState("");

  return (
    <div
      data-cursor="chart"
      data-cursor-value={hoverVal || "TIME SERIES"}
      className="w-full space-y-2"
    >
      <div className="flex items-center gap-2 font-mono text-[10px]">
        <button
          type="button"
          onClick={() => setShowPrimary((v) => !v)}
          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded border border-[var(--border-subtle)] transition-opacity ${
            showPrimary ? "opacity-100" : "opacity-40"
          }`}
        >
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: primaryColor }} />
          {primaryLabel}
        </button>
        {hasSecondary && (
          <button
            type="button"
            onClick={() => setShowSecondary((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded border border-[var(--border-subtle)] transition-opacity ${
              showSecondary ? "opacity-100" : "opacity-40"
            }`}
          >
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: secondaryColor }} />
            {secondaryLabel}
          </button>
        )}
      </div>

      <div style={{ width: "100%", height }}>
        {!mounted ? (
          <div className="w-full h-full rounded-xl bg-gradient-to-r from-[var(--bg-1)] via-[var(--bg-2)] to-[var(--bg-1)] animate-pulse" />
        ) : (
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 8, right: 12, left: -12, bottom: 4 }}
            onMouseMove={(state) => {
              const idx = typeof state?.activeTooltipIndex === "number" ? state.activeTooltipIndex : -1;
              if (idx >= 0 && data[idx]) {
                setHoverVal(`${data[idx].label}: ${data[idx].value}${unitSuffix ? ` ${unitSuffix}` : ""}`);
              }
            }}
            onMouseLeave={() => setHoverVal("")}
          >
            <defs>
              <linearGradient id="linePrimaryFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={primaryColor} stopOpacity={0.28} />
                <stop offset="95%" stopColor={primaryColor} stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="lineSecondaryFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={secondaryColor} stopOpacity={0.22} />
                <stop offset="95%" stopColor={secondaryColor} stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--grid-stroke)" />
            <XAxis dataKey="label" tick={{ fontSize: 10, fill: "var(--text-1)" }} />
            <YAxis tick={{ fontSize: 10, fill: "var(--text-2)" }} />
            <Tooltip
              cursor={{ stroke: "var(--accent)", strokeDasharray: "3 3" }}
              content={<ChartTooltip unitSuffix={unitSuffix} />}
            />
            {showPrimary && (
              <Area
                type="monotone"
                dataKey="value"
                name={primaryLabel}
                stroke={primaryColor}
                strokeWidth={2.2}
                fill="url(#linePrimaryFill)"
              />
            )}
            {hasSecondary && showSecondary && (
              <Area
                type="monotone"
                dataKey="secondary"
                name={secondaryLabel}
                stroke={secondaryColor}
                strokeWidth={2}
                fill="url(#lineSecondaryFill)"
              />
            )}
            {showBrush && (
              <Brush
                dataKey="label"
                height={20}
                stroke="var(--blue)"
                fill="var(--bg-1)"
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
