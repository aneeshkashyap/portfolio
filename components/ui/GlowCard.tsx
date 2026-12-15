"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotionSafe } from "@/lib/hooks";

interface GlowCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export function GlowCard({ children, className, ...rest }: GlowCardProps) {
  const reducedMotion = useReducedMotionSafe();
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setPointer({
      x: Math.round(e.clientX - rect.left),
      y: Math.round(e.clientY - rect.top),
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPointer(null)}
      className={cn(
        "group relative rounded-xl p-[1px] bg-gradient-to-br from-[#00F5A0]/20 via-[#38BDF8]/15 to-[#2563EB]/20 hover:from-[#00F5A0]/50 hover:via-[#38BDF8]/35 hover:to-[#2563EB]/50 transition-colors duration-200",
        className
      )}
      {...rest}
    >
      <div className="relative h-full w-full rounded-[11px] bg-[var(--surface)] backdrop-blur-xl overflow-hidden">
        {pointer && !reducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-200"
            style={{
              background: `radial-gradient(320px circle at ${pointer.x}px ${pointer.y}px, rgba(0, 245, 160, 0.14), rgba(56, 189, 248, 0.08) 45%, transparent 72%)`,
            }}
          />
        )}
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </div>
  );
}
