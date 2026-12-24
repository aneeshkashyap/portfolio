"use client";

import React, { useState } from "react";
import { scaleLinear } from "d3-scale";

export interface HeatmapMatrix {
  labels: string[];
  values: number[][];
}

interface HeatmapProps {
  matrix: HeatmapMatrix;
}

const colorScale = scaleLinear<string>()
  .domain([-1, 0, 1])
  .range(["#2563EB", "#0F1C2E", "#00F5A0"]);

export function Heatmap({ matrix }: HeatmapProps) {
  const [hoveredCell, setHoveredCell] = useState<string>("");

  return (
    <div
      data-cursor="chart"
      data-cursor-value={hoveredCell || "CORRELATION MATRIX"}
      className="w-full overflow-x-auto"
    >
      <div className="min-w-[340px] space-y-2">
        <div
          className="grid gap-1 font-mono text-[10px] tabular-nums"
          style={{
            gridTemplateColumns: `90px repeat(${matrix.labels.length}, minmax(48px, 1fr))`,
          }}
        >
          <div />
          {matrix.labels.map((col) => (
            <div key={col} className="text-center text-[var(--text-muted)] font-semibold truncate px-1">
              {col}
            </div>
          ))}

          {matrix.labels.map((rowLabel, rIdx) => (
            <React.Fragment key={rowLabel}>
              <div className="flex items-center text-[var(--text-secondary)] font-semibold truncate pr-2">
                {rowLabel}
              </div>
              {matrix.values[rIdx].map((val, cIdx) => (
                <div
                  key={`${rIdx}-${cIdx}`}
                  onMouseEnter={() =>
                    setHoveredCell(`${rowLabel} × ${matrix.labels[cIdx]}: r = ${val.toFixed(2)}`)
                  }
                  onMouseLeave={() => setHoveredCell("")}
                  style={{ backgroundColor: colorScale(val) }}
                  className={`h-10 rounded-lg border border-white/10 flex items-center justify-center font-bold transition-transform hover:scale-[1.03] ${
                    val >= 0.45 ? "text-[#030712]" : "text-[#F8FAFC]"
                  }`}
                >
                  {val.toFixed(2)}
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)] pt-1">
          <span>-1.00 (Inverse)</span>
          <span>0.00 (Neutral)</span>
          <span>+1.00 (Positive)</span>
        </div>
      </div>
    </div>
  );
}
