"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useReducedMotionSafe } from "@/lib/hooks";

export interface NavCardItem {
  id: "overview" | "projects" | "data-lab" | "skills" | "certificates" | "experience";
  title: string;
  subtitle: string;
  meta: string;
  icon: React.ReactNode;
}

interface NavigationCardProps {
  item: NavCardItem;
  index: number;
  onSelect: (id: NavCardItem["id"]) => void;
}

export function NavigationCard({ item, index, onSelect }: NavigationCardProps) {
  const reducedMotion = useReducedMotionSafe();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reducedMotion) return;
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 6,
      ry: (px - 0.5) * 6,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <motion.div
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 34, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.96 }}
      transition={{
        duration: reducedMotion ? 0 : 0.48,
        delay: reducedMotion ? 0 : 0.08 + index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="h-full"
    >
      <button
        type="button"
        onClick={() => onSelect(item.id)}
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        style={
          reducedMotion
            ? undefined
            : {
                transform: `perspective(1000px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
                transition: "transform 160ms ease-out, border-color 180ms ease, box-shadow 200ms ease, background-color 180ms ease",
              }
        }
        className="group relative w-full h-full min-h-[200px] sm:min-h-[220px] p-6 sm:p-7 rounded-2xl border border-[var(--border)] bg-[var(--bg-1)] hover:bg-[var(--bg-2)] hover:border-[var(--accent-border)] shadow-[0_14px_34px_-20px_rgba(0,0,0,0.55)] hover:shadow-[0_24px_48px_-22px_rgba(0,0,0,0.65)] text-left flex flex-col justify-between gap-6 focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
      >
        {/* Top Row: Icon + Arrow */}
        <div className="flex items-start justify-between gap-3 w-full">
          <div className="w-11 h-11 rounded-xl border border-[var(--border)] bg-[var(--bg-0)] group-hover:border-[var(--accent-border)] group-hover:bg-[var(--accent-soft)] flex items-center justify-center text-[var(--text-0)] group-hover:text-[var(--accent)] transition-colors">
            {item.icon}
          </div>

          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[var(--border)] text-[var(--text-2)] group-hover:border-[var(--accent-border)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
            <ArrowUpRight size={15} />
          </span>
        </div>

        {/* Bottom Copy */}
        <div className="space-y-2 w-full">
          <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-2)]">
            <span>0{index + 1}</span>
            <span className="group-hover:text-[var(--accent)] transition-colors">
              {item.meta}
            </span>
          </div>

          <h2 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-0)] group-hover:text-[var(--accent)] transition-colors">
            {item.title}
          </h2>

          <p className="text-xs sm:text-sm text-[var(--text-1)] leading-relaxed">
            {item.subtitle}
          </p>
        </div>
      </button>
    </motion.div>
  );
}
