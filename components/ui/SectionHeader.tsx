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
      initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mb-8 space-y-4"
    >
      {/* Thin animated axis-tick divider */}
      <div className="relative h-4 flex items-center" aria-hidden="true">
        <motion.div
          initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: reducedMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-[1px] origin-left bg-gradient-to-r from-[#00F5A0]/55 via-[#38BDF8]/35 to-transparent"
        />
        <div className="absolute inset-x-0 flex justify-between pointer-events-none">
          {Array.from({ length: 7 }, (_, i) => (
            <span
              key={i}
              className={`w-[1px] ${
                i === 0 ? "h-3 bg-[#00F5A0]" : "h-1.5 bg-[#38BDF8]/40"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[var(--green)] block mb-1.5 font-semibold">
            {`// ${index} — ${label}`}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-0)]">
            {title}
          </h2>
          {subtitle && (
            <p className="text-sm text-[var(--text-1)] mt-1.5 max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
        {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      </div>
    </motion.div>
  );
}
