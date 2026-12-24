"use client";

import React from "react";
import { motion } from "framer-motion";

interface SplitDoorOverlayProps {
  isOpening: boolean;
  progress: number;
  duration?: number;
  zIndexClass?: string;
  role?: "dialog" | "status";
  ariaLabel: string;
  onDismiss: () => void;
  children: React.ReactNode;
}

export function SplitDoorOverlay({
  isOpening,
  progress,
  duration = 0.72,
  zIndexClass = "z-[100]",
  role = "status",
  ariaLabel,
  onDismiss,
  children,
}: SplitDoorOverlayProps) {
  const unlocked = progress >= 92 || isOpening;

  return (
    <div
      onClick={onDismiss}
      role={role}
      aria-modal={role === "dialog" ? "true" : undefined}
      aria-live={role === "status" ? "polite" : undefined}
      aria-label={ariaLabel}
      className={`fixed inset-0 ${zIndexClass} flex overflow-hidden cursor-pointer select-none`}
      style={{ pointerEvents: isOpening ? "none" : "auto" }}
    >
      {/* Left Architectural Door Panel */}
      <motion.div
        aria-hidden="true"
        initial={{ x: "0%" }}
        animate={{ x: isOpening ? "-102%" : "0%" }}
        transition={{ duration, ease: [0.76, 0, 0.24, 1] }}
        className="relative w-1/2 h-full overflow-hidden border-r border-[var(--border-strong)]"
        style={{
          background:
            "linear-gradient(115deg, var(--bg-1) 0%, var(--bg-0) 58%, var(--bg-1) 100%)",
          boxShadow: isOpening ? "24px 0 60px rgba(0,0,0,0.45)" : "inset -1px 0 0 rgba(255,255,255,0.06)",
        }}
      >
        {/* Brushed directional ambient sheen */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 90% 60% at 88% 50%, var(--accent-soft), transparent 65%)",
            opacity: unlocked ? 0.65 : 0.28,
            transition: "opacity 280ms ease",
          }}
        />

        {/* Recessed beveled architectural inner frame */}
        <div className="absolute inset-5 sm:inset-8 lg:inset-11 rounded-sm border border-[var(--border)] shadow-[inset_0_1px_0_rgba(255,255,255,0.05),inset_0_-1px_0_rgba(0,0,0,0.3)] pointer-events-none">
          {/* Outer corner registration ticks */}
          <span className="absolute -top-px -left-px w-4 h-4 border-t border-l border-[var(--border-strong)]" />
          <span className="absolute -bottom-px -left-px w-4 h-4 border-b border-l border-[var(--border-strong)]" />
        </div>

        {/* Fine vertical panel seam line */}
        <div className="hidden sm:block absolute inset-y-11 right-16 w-px bg-[var(--border)] opacity-60 pointer-events-none" />

        {/* Vertical machined door handle (left leaf) */}
        <div className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2 pointer-events-none">
          <div className="w-[3px] h-16 sm:h-24 rounded-full bg-[var(--border-strong)] shadow-[0_0_0_1px_rgba(0,0,0,0.2)] relative overflow-hidden">
            <div
              className="absolute inset-x-0 bottom-0 transition-all duration-300"
              style={{
                height: `${Math.min(100, progress)}%`,
                backgroundColor: "var(--accent)",
              }}
            />
          </div>
          <span
            className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 ${
              unlocked ? "bg-[var(--accent)]" : "bg-[var(--border-strong)]"
            }`}
          />
        </div>

        {/* Interlocking lime unlock edge seam */}
        <div
          className={`absolute right-0 inset-y-0 w-[1.5px] transition-opacity duration-200 ${
            unlocked ? "bg-[var(--accent)] opacity-100" : "opacity-0"
          }`}
          style={
            unlocked ? { boxShadow: "0 0 18px var(--accent)" } : undefined
          }
        />

        {/* Subtle bottom-left edition engraving */}
        <div className="hidden md:flex items-center gap-2 absolute left-11 bottom-11 font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--text-2)]/70">
          <span>AK</span>
          <span className="w-6 h-px bg-[var(--border-strong)]" />
          <span>Portfolio</span>
        </div>
      </motion.div>

      {/* Right Architectural Door Panel */}
      <motion.div
        aria-hidden="true"
        initial={{ x: "0%" }}
        animate={{ x: isOpening ? "102%" : "0%" }}
        transition={{ duration, ease: [0.76, 0, 0.24, 1] }}
        className="relative w-1/2 h-full overflow-hidden border-l border-[var(--border-strong)]"
        style={{
          background:
            "linear-gradient(245deg, var(--bg-1) 0%, var(--bg-0) 58%, var(--bg-1) 100%)",
          boxShadow: isOpening ? "-24px 0 60px rgba(0,0,0,0.45)" : "inset 1px 0 0 rgba(255,255,255,0.06)",
        }}
      >
        {/* Brushed directional ambient sheen */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 90% 60% at 12% 50%, var(--accent-soft), transparent 65%)",
            opacity: unlocked ? 0.65 : 0.28,
            transition: "opacity 280ms ease",
          }}
        />

        {/* Recessed beveled architectural inner frame */}
        <div className="absolute inset-5 sm:inset-8 lg:inset-11 rounded-sm border border-[var(--border)] shadow-[inset_0_1px_0_rgba(255,255,255,0.05),inset_0_-1px_0_rgba(0,0,0,0.3)] pointer-events-none">
          {/* Outer corner registration ticks */}
          <span className="absolute -top-px -right-px w-4 h-4 border-t border-r border-[var(--border-strong)]" />
          <span className="absolute -bottom-px -right-px w-4 h-4 border-b border-r border-[var(--border-strong)]" />
        </div>

        {/* Fine vertical panel seam line */}
        <div className="hidden sm:block absolute inset-y-11 left-16 w-px bg-[var(--border)] opacity-60 pointer-events-none" />

        {/* Vertical machined door handle (right leaf) */}
        <div className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2 pointer-events-none">
          <div className="w-[3px] h-16 sm:h-24 rounded-full bg-[var(--border-strong)] shadow-[0_0_0_1px_rgba(0,0,0,0.2)] relative overflow-hidden">
            <div
              className="absolute inset-x-0 bottom-0 transition-all duration-300"
              style={{
                height: `${Math.min(100, progress)}%`,
                backgroundColor: "var(--accent)",
              }}
            />
          </div>
          <span
            className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 ${
              unlocked ? "bg-[var(--accent)]" : "bg-[var(--border-strong)]"
            }`}
          />
        </div>

        {/* Interlocking lime unlock edge seam */}
        <div
          className={`absolute left-0 inset-y-0 w-[1.5px] transition-opacity duration-200 ${
            unlocked ? "bg-[var(--accent)] opacity-100" : "opacity-0"
          }`}
          style={
            unlocked ? { boxShadow: "0 0 18px var(--accent)" } : undefined
          }
        />

        {/* Subtle bottom-right status engraving */}
        <div className="hidden md:flex items-center gap-2 absolute right-11 bottom-11 font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--text-2)]/70">
          <span>{unlocked ? "Unlocked" : "Sealed"}</span>
          <span
            className={`w-1.5 h-1.5 rounded-full transition-colors ${
              unlocked ? "bg-[var(--accent)]" : "bg-[var(--border-strong)]"
            }`}
          />
        </div>
      </motion.div>

      {/* Centered Frosted Display Plate */}
      <motion.div
        initial={{ opacity: 1, scale: 1 }}
        animate={{ opacity: isOpening ? 0 : 1, scale: isOpening ? 0.96 : 1 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="fixed inset-0 flex items-center justify-center p-6 pointer-events-none"
      >
        <div className="w-full max-w-md px-6 py-6 sm:px-8 sm:py-7 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-0)]/90 backdrop-blur-md shadow-[var(--elevated-shadow)] pointer-events-auto">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
