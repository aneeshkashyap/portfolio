"use client";

import React, { useState } from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  Scatter as RechartsScatter,
  Line as RechartsLine,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ZAxis,
} from "recharts";
import { ChartTooltip } from "./ChartTooltip";
import { useMounted } from "@/lib/hooks";

export interface ScatterDatum {
  label: string;
  x: number;
  y: number;
  trendY?: number;
}

interface ScatterProps {
  data: ScatterDatum[];
  xLabel: string;
  yLabel: string;
  pointColor?: string;
  trendColor?: string;
  height?: number;
}

export function Scatter({
  data,
  xLabel,
  yLabel,
  pointColor = "#38BDF8",
  trendColor = "#00F5A0",
  height = 240,
}: ScatterProps) {
  const mounted = useMounted();
  const [hoverVal, setHoverVal] = useState("");
  const hasTrend = data.some((d) => d.trendY !== undefined);

  return (
    <div
      data-cursor="chart"
      data-cursor-value={hoverVal || "SCATTER + OLS"}
      className="w-full"
    >
      <div style={{ width: "100%", height }}>
        {!mounted ? (
          <div className="w-full h-full rounded-xl bg-gradient-to-r from-[#0A1220] via-[#0F1C2E] to-[#0A1220] animate-pulse" />
        ) : (
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data}
            margin={{ top: 10, right: 16, left: -8, bottom: 8 }}
            onMouseMove={(state) => {
              const idx = typeof state?.activeTooltipIndex === "number" ? state.activeTooltipIndex : -1;
              if (idx >= 0 && data[idx]) {
                setHoverVal(`${data[idx].label}: (${data[idx].x}, ${data[idx].y})`);
              }
            }}
            onMouseLeave={() => setHoverVal("")}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
            <XAxis
              dataKey="x"
              type="number"
              name={xLabel}
              tick={{ fontSize: 10, fill: "#B4C0D3" }}
              domain={["auto", "auto"]}
            />
            <YAxis
              dataKey="y"
              type="number"
              name={yLabel}
              tick={{ fontSize: 10, fill: "#7B8AA1" }}
            />
            <ZAxis range={[64, 64]} />
            <Tooltip
              cursor={{ strokeDasharray: "3 3", stroke: "#22D3EE" }}
              content={<ChartTooltip />}
            />
            <RechartsScatter name={yLabel} dataKey="y" fill={pointColor} />
            {hasTrend && (
              <RechartsLine
                type="linear"
                dataKey="trendY"
                name="Regression Fit"
                stroke={trendColor}
                strokeWidth={2}
                strokeDasharray="5 4"
                dot={false}
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
