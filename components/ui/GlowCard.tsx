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
        "group relative rounded-2xl p-[1px] bg-gradient-to-br from-[var(--green)]/25 via-[var(--blue)]/18 to-[var(--blue-deep)]/25 hover:from-[var(--green)]/55 hover:via-[var(--blue)]/40 hover:to-[var(--blue-deep)]/55 shadow-[var(--card-shadow)] transition-all duration-200",
        className
      )}
      {...rest}
    >
      <div className="relative h-full w-full rounded-[15px] bg-[var(--surface)] backdrop-blur-2xl shadow-[var(--card-inset-highlight)] overflow-hidden">
        {pointer && !reducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-200"
            style={{
              background: `radial-gradient(340px circle at ${pointer.x}px ${pointer.y}px, rgba(0, 245, 160, 0.14), rgba(56, 189, 248, 0.08) 45%, transparent 72%)`,
            }}
          />
        )}
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </div>
  );
}
