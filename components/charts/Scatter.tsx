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
  pointColor = "var(--series-muted)",
  trendColor = "var(--accent)",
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
          <div className="w-full h-full rounded-xl bg-gradient-to-r from-[var(--bg-1)] via-[var(--bg-2)] to-[var(--bg-1)] animate-pulse" />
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
            <CartesianGrid strokeDasharray="3 3" stroke="var(--grid-stroke)" />
            <XAxis
              dataKey="x"
              type="number"
              name={xLabel}
              tick={{ fontSize: 10, fill: "var(--text-1)" }}
              domain={["auto", "auto"]}
            />
            <YAxis
              dataKey="y"
              type="number"
              name={yLabel}
              tick={{ fontSize: 10, fill: "var(--text-2)" }}
            />
            <ZAxis range={[64, 64]} />
            <Tooltip
              cursor={{ strokeDasharray: "3 3", stroke: "var(--accent)" }}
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
