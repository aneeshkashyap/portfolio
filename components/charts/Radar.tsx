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
  primaryColor = "#38BDF8",
  secondaryColor = "#00F5A0",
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
          <div className="w-full h-full rounded-xl bg-gradient-to-r from-[#0A1220] via-[#0F1C2E] to-[#0A1220] animate-pulse" />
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
            <PolarGrid stroke="rgba(148,163,184,0.2)" />
            <PolarAngleAxis dataKey="metric" tick={{ fontSize: 10, fill: "#B4C0D3" }} />
            <PolarRadiusAxis tick={{ fontSize: 9, fill: "#7B8AA1" }} />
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
