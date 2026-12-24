"use client";

import React, { useState } from "react";
import { GlowCard } from "./GlowCard";
import { Sparkline } from "./Sparkline";
import { CountUp } from "./CountUp";
import { useReducedMotionSafe } from "@/lib/hooks";

interface KpiCardProps {
  label: string;
  value?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  staticValue?: string;
  delta?: string;
  sublabel: string;
  sparkline: number[];
  accentColor?: string;
}

export function KpiCard({
  label,
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  staticValue,
  delta,
  sublabel,
  sparkline,
  accentColor = "#00F5A0",
}: KpiCardProps) {
  const reducedMotion = useReducedMotionSafe();
  const [tilt, setTilt] = useState<{ rx: number; ry: number } | null>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({ rx: (0.5 - py) * 5, ry: (px - 0.5) * 5 });
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt(null)}
      style={
        tilt && !reducedMotion
          ? {
              transform: `perspective(900px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
              transition: "transform 120ms ease-out",
            }
          : {
              transform: "perspective(900px) rotateX(0deg) rotateY(0deg)",
              transition: "transform 220ms ease-out",
            }
      }
    >
      <GlowCard>
        <div className="p-3.5 space-y-1.5">
          <div className="flex items-center justify-between gap-1.5">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-2)] truncate">
              {label}
            </span>
            {delta && (
              <span className="font-mono text-[9px] px-1.5 py-0.5 rounded border border-[var(--green)]/30 bg-[var(--green)]/10 text-[var(--green)] tabular-nums shrink-0">
                {delta}
              </span>
            )}
          </div>
          <div
            className="font-mono text-lg sm:text-xl font-bold tabular-nums leading-tight"
            style={{ color: accentColor.startsWith("#00F") || accentColor.startsWith("#10B") ? "var(--green)" : "var(--blue)" }}
          >
            {staticValue ?? (
              <CountUp end={value ?? 0} decimals={decimals} prefix={prefix} suffix={suffix} />
            )}
          </div>
          <Sparkline values={sparkline} color={accentColor} height={20} />
          <span className="font-mono text-[10px] text-[var(--text-2)] block truncate">
            {sublabel}
          </span>
        </div>
      </GlowCard>
    </div>
  );
}
