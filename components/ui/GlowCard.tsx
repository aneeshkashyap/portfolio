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
        "group relative rounded-2xl border border-[var(--border)] bg-[var(--bg-1)] hover:border-[var(--border-strong)] shadow-[var(--card-shadow)] transition-colors duration-200 overflow-hidden",
        className
      )}
      {...rest}
    >
      {pointer && !reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            background: `radial-gradient(280px circle at ${pointer.x}px ${pointer.y}px, rgba(181, 242, 61, 0.045), transparent 70%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
