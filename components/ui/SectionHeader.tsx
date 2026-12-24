"use client";

import React from "react";
import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/hooks";

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  subtitle?: string;
  rightSlot?: React.ReactNode;
}

export function SectionHeader({
  index,
  label,
  title,
  subtitle,
  rightSlot,
}: SectionHeaderProps) {
  const reducedMotion = useReducedMotionSafe();

  return (
    <motion.div
      initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 pt-8 border-t border-[var(--border)]"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="space-y-2.5 max-w-3xl">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-2)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
            <span>{index}</span>
            <span className="opacity-40">/</span>
            <span>{label}</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[var(--text-0)] leading-[1.08]">
            {title}
          </h2>
          {subtitle && (
            <p className="text-sm sm:text-base text-[var(--text-1)] leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
        {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      </div>
    </motion.div>
  );
}
