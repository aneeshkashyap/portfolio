"use client";

import React, { useState } from "react";
import {
  ResponsiveContainer,
  BarChart as RechartsBarChart,
  Bar as RechartsBar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";
import { ChartTooltip } from "./ChartTooltip";
import { useMounted } from "@/lib/hooks";

export interface BarDatum {
  label: string;
  value: number;
  secondary?: number;
  color?: string;
  unit?: string;
}

interface BarProps {
  data: BarDatum[];
  primaryLabel?: string;
  secondaryLabel?: string;
  primaryColor?: string;
  secondaryColor?: string;
  unitSuffix?: string;
  height?: number;
  horizontal?: boolean;
}

export function Bar({
  data,
  primaryLabel = "Value",
  secondaryLabel = "Secondary",
  primaryColor = "var(--accent)",
  secondaryColor = "var(--series-muted)",
  unitSuffix = "",
  height = 240,
  horizontal = false,
}: BarProps) {
  const mounted = useMounted();
  const hasSecondary = data.some((d) => d.secondary !== undefined);
  const [showPrimary, setShowPrimary] = useState(true);
  const [showSecondary, setShowSecondary] = useState(true);
  const [hoverVal, setHoverVal] = useState("");

  return (
    <div
      data-cursor="chart"
      data-cursor-value={hoverVal || "BAR CHART"}
      className="w-full space-y-2"
    >
      {hasSecondary && (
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
        </div>
      )}

      <div style={{ width: "100%", height }}>
        {!mounted ? (
          <div className="w-full h-full rounded-xl bg-gradient-to-r from-[var(--bg-1)] via-[var(--bg-2)] to-[var(--bg-1)] animate-pulse" />
        ) : (
        <ResponsiveContainer width="100%" height="100%">
          <RechartsBarChart
            data={data}
            layout={horizontal ? "vertical" : "horizontal"}
            margin={{ top: 8, right: 12, left: horizontal ? 16 : -12, bottom: 4 }}
            onMouseMove={(state) => {
              const idx = typeof state?.activeTooltipIndex === "number" ? state.activeTooltipIndex : -1;
              if (idx >= 0 && data[idx]) {
                setHoverVal(`${data[idx].label}: ${data[idx].value}${unitSuffix ? ` ${unitSuffix}` : ""}`);
              }
            }}
            onMouseLeave={() => setHoverVal("")}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="var(--grid-stroke)" />
            {horizontal ? (
              <>
                <XAxis type="number" tick={{ fontSize: 10, fill: "var(--text-2)" }} />
                <YAxis
                  dataKey="label"
                  type="category"
                  width={120}
                  tick={{ fontSize: 10, fill: "var(--text-1)" }}
                />
              </>
            ) : (
              <>
                <XAxis dataKey="label" tick={{ fontSize: 10, fill: "var(--text-1)" }} />
                <YAxis tick={{ fontSize: 10, fill: "var(--text-2)" }} />
              </>
            )}
            <Tooltip
              cursor={{ fill: "var(--accent-soft)" }}
              content={<ChartTooltip unitSuffix={unitSuffix} />}
            />
            {showPrimary && (
              <RechartsBar dataKey="value" name={primaryLabel} radius={[5, 5, 0, 0]} maxBarSize={38}>
                {data.map((entry, idx) => (
                  <Cell key={idx} fill={entry.color ?? primaryColor} />
                ))}
              </RechartsBar>
            )}
            {hasSecondary && showSecondary && (
              <RechartsBar
                dataKey="secondary"
                name={secondaryLabel}
                fill={secondaryColor}
                radius={[5, 5, 0, 0]}
                maxBarSize={38}
              />
            )}
          </RechartsBarChart>
        </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
