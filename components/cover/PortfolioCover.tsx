"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";
import { personalInfo } from "@/data/resumeData";
import { useMounted, useReducedMotionSafe } from "@/lib/hooks";

interface PortfolioCoverProps {
  onExplore: () => void;
}

export function PortfolioCover({ onExplore }: PortfolioCoverProps) {
  const reducedMotion = useReducedMotionSafe();
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onExplore();
    }
  };

  return (
    <motion.section
      key="portfolio-cover"
      role="button"
      tabIndex={0}
      aria-label="Explore Aneesh Kashyap Portfolio"
      onClick={onExplore}
      onKeyDown={handleKeyDown}
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
      exit={
        reducedMotion
          ? { opacity: 0 }
          : {
              opacity: 0,
              y: -52,
              scale: 0.9,
              rotateX: 12,
              transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] },
            }
      }
      transition={{ duration: reducedMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1400, transformOrigin: "50% 42%" }}
      className="fixed inset-0 z-40 flex items-center justify-center p-4 sm:p-8 lg:p-12 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-[-6px]"
    >
      {/* Editorial Poster Sheet */}
      <div className="relative w-full max-w-5xl min-h-[min(86vh,680px)] rounded-[28px] border border-[var(--border-strong)] bg-[var(--bg-1)] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.65)] overflow-hidden flex flex-col justify-between p-7 sm:p-12 lg:p-14 transition-colors duration-300">
        {/* Top Editorial Masthead */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--text-2)]">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
            <span>Personal Portfolio · 2024–2028</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--text-2)]">
              Chennai, IN
            </span>
            {mounted && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setTheme(resolvedTheme === "dark" ? "light" : "dark");
                }}
                aria-label="Toggle color theme"
                className="p-2 rounded-full border border-[var(--border)] bg-[var(--bg-0)] text-[var(--text-1)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] transition-colors"
              >
                {resolvedTheme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
              </button>
            )}
          </div>
        </div>

        {/* Center Poster Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center my-8 lg:my-0">
          {/* Left Typography Block */}
          <div className="lg:col-span-8 space-y-5 text-left">
            <div className="font-mono text-xs sm:text-sm tracking-[0.12em] uppercase text-[var(--accent)] font-medium">
              Software Engineer | Data Analyst | AI/ML Enthusiast
            </div>

            <h1 className="font-heading text-4xl sm:text-6xl lg:text-[4.6rem] font-bold tracking-[-0.04em] leading-[0.98] text-[var(--text-0)]">
              ANEESH
              <br />
              KASHYAP <span className="text-[var(--accent)]">K S</span>
            </h1>

            <p className="text-sm sm:text-base text-[var(--text-1)] leading-[1.7] max-w-xl">
              Third-year Computer Science student at SVCE Chennai focused on Python,
              SQL, exploratory data analysis, interactive BI dashboards, and
              AI-assisted software engineering—backed by 198,434 analyzed records
              and dual 2025 internships.
            </p>
          </div>

          {/* Right Portrait Column */}
          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="relative p-2 rounded-[26px] border border-[var(--border-strong)] bg-[var(--bg-0)] shadow-[0_18px_40px_-20px_rgba(0,0,0,0.55)]">
              <div className="w-36 h-36 sm:w-44 sm:h-44 lg:w-52 lg:h-52 rounded-[20px] overflow-hidden bg-[var(--bg-2)]">
                <Image
                  src="/profile/aneesh-kashyap.png"
                  alt={personalInfo.name}
                  width={402}
                  height={402}
                  priority
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="pt-3 px-1.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-2)]">
                <span>8.1 CGPA</span>
                <span className="text-[var(--accent)]">ACM Chair</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Interactive Explore Cue */}
        <div className="pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="font-mono text-[11px] text-[var(--text-2)] tracking-wide">
            Click anywhere on the cover to reveal 6 interactive sections
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onExplore();
            }}
            className="group inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-[var(--accent)] text-[var(--on-accent)] font-mono text-xs sm:text-sm font-bold tracking-[0.12em] uppercase transition-all duration-200 hover:brightness-105 hover:-translate-y-0.5 active:scale-[0.98]"
          >
            <span>Explore Portfolio</span>
            <ArrowRight
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </button>
        </div>
      </div>
    </motion.section>
  );
}
