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
        "group relative rounded-[12px] p-[1px] bg-gradient-to-br from-[#10F5A0]/20 via-[#22D3EE]/12 to-[#3B82F6]/20 hover:from-[#10F5A0]/45 hover:via-[#22D3EE]/30 hover:to-[#3B82F6]/45 transition-colors duration-200",
        className
      )}
      {...rest}
    >
      <div className="relative h-full w-full rounded-[11px] bg-[var(--bg-1)]/75 backdrop-blur-xl overflow-hidden">
        {pointer && !reducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-200"
            style={{
              background: `radial-gradient(320px circle at ${pointer.x}px ${pointer.y}px, rgba(16, 245, 160, 0.12), rgba(59, 130, 246, 0.06) 45%, transparent 72%)`,
            }}
          />
        )}
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </div>
  );
}
