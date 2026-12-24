"use client";

import React, { useState } from "react";
import {
  ResponsiveContainer,
  RadarChart as RechartsRadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar as RechartsRadar,
  Tooltip,
} from "recharts";
import { ChartTooltip } from "./ChartTooltip";
import { useMounted } from "@/lib/hooks";

export interface RadarDatum {
  metric: string;
  primary: number;
  secondary?: number;
}

interface RadarProps {
  data: RadarDatum[];
  primaryLabel?: string;
  secondaryLabel?: string;
  primaryColor?: string;
  secondaryColor?: string;
  height?: number;
}

export function Radar({
  data,
  primaryLabel = "Current",
  secondaryLabel = "Baseline",
  primaryColor = "var(--accent)",
  secondaryColor = "var(--series-muted)",
  height = 250,
}: RadarProps) {
  const mounted = useMounted();
  const [hoverVal, setHoverVal] = useState("");
  const hasSecondary = data.some((d) => d.secondary !== undefined);

  return (
    <div
      data-cursor="chart"
      data-cursor-value={hoverVal || "RADAR PROFILE"}
      className="w-full"
    >
      <div style={{ width: "100%", height }}>
        {!mounted ? (
          <div className="w-full h-full rounded-xl bg-gradient-to-r from-[var(--bg-1)] via-[var(--bg-2)] to-[var(--bg-1)] animate-pulse" />
        ) : (
        <ResponsiveContainer width="100%" height="100%">
          <RechartsRadarChart
            data={data}
            onMouseMove={(state) => {
              const idx = typeof state?.activeTooltipIndex === "number" ? state.activeTooltipIndex : -1;
              if (idx >= 0 && data[idx]) {
                setHoverVal(`${data[idx].metric}: ${data[idx].primary}`);
              }
            }}
            onMouseLeave={() => setHoverVal("")}
          >
            <PolarGrid stroke="var(--grid-stroke)" />
            <PolarAngleAxis dataKey="metric" tick={{ fontSize: 10, fill: "var(--text-1)" }} />
            <PolarRadiusAxis tick={{ fontSize: 9, fill: "var(--text-2)" }} />
            <Tooltip content={<ChartTooltip />} />
            <RechartsRadar
              name={primaryLabel}
              dataKey="primary"
              stroke={primaryColor}
              fill={primaryColor}
              fillOpacity={0.28}
            />
            {hasSecondary && (
              <RechartsRadar
                name={secondaryLabel}
                dataKey="secondary"
                stroke={secondaryColor}
                fill={secondaryColor}
                fillOpacity={0.16}
              />
            )}
          </RechartsRadarChart>
        </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
