"use client";

import React from "react";
import { Bar, BarDatum } from "./Bar";

interface HistogramProps {
  data: BarDatum[];
  label?: string;
  color?: string;
  unitSuffix?: string;
  height?: number;
}

export function Histogram({
  data,
  label = "Frequency",
  color = "#38BDF8",
  unitSuffix = "",
  height = 220,
}: HistogramProps) {
  return (
    <Bar
      data={data}
      primaryLabel={label}
      primaryColor={color}
      unitSuffix={unitSuffix}
      height={height}
    />
  );
}
