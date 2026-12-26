"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  User,
  FolderKanban,
  BarChart3,
  Cpu,
  Award,
  Briefcase,
  ArrowLeft,
  Mail,
  FileText,
  Sun,
  Moon,
  Terminal,
} from "lucide-react";
import { useTheme } from "next-themes";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { personalInfo } from "@/data/resumeData";
import { NavigationCard, NavCardItem } from "./NavigationCard";
import { useMounted, useReducedMotionSafe } from "@/lib/hooks";

interface NavigationCardGridProps {
  onSelectSection: (section: NavCardItem["id"] | "contact") => void;
  onBackToCover: () => void;
  onOpenResume: () => void;
  onOpenTerminal: () => void;
}

const NAV_CARDS: NavCardItem[] = [
  {
    id: "overview",
    title: "Overview",
    subtitle: "Profile summary, key KPIs, cross-dataset snapshot & core competencies.",
    meta: "8.1 CGPA",
    icon: <User size={20} />,
  },
  {
    id: "projects",
    title: "Projects",
    subtitle: "Bento case studies across Software Engineering, Data Analytics & BI.",
    meta: "4 Studies",
    icon: <FolderKanban size={20} />,
  },
  {
    id: "data-lab",
    title: "Data Lab",
    subtitle: "Interactive EDA workbench with charts, sortable tables & SQL views.",
    meta: "198K Rows",
    icon: <BarChart3 size={20} />,
  },
  {
    id: "skills",
    title: "Skills",
    subtitle: "Evidence-backed stack, DataFrame view & skill-to-project matrix.",
    meta: "Verified",
    icon: <Cpu size={20} />,
  },
  {
    id: "certificates",
    title: "Certificates",
    subtitle: "Hackathons, Clash of Commits (PEKKA Guard), Tata GenAI & Deloitte.",
    meta: "Credentials",
    icon: <Award size={20} />,
  },
  {
    id: "experience",
    title: "Experience",
    subtitle: "2025 internships, B.E. CSE education & ACM Chair leadership.",
    meta: "Timeline",
    icon: <Briefcase size={20} />,
  },
];

export function NavigationCardGrid({
  onSelectSection,
  onBackToCover,
  onOpenResume,
  onOpenTerminal,
}: NavigationCardGridProps) {
  const reducedMotion = useReducedMotionSafe();
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();

  return (
    <motion.section
      key="navigation-grid"
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
      transition={{ duration: reducedMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 min-h-screen w-full flex flex-col justify-between px-4 sm:px-8 lg:px-12 py-6 sm:py-8 pb-14"
    >
      {/* Minimal Top Utility Bar */}
      <div className="w-full max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToCover}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[var(--border)] bg-[var(--bg-1)] hover:border-[var(--accent-border)] font-mono text-xs text-[var(--text-1)] hover:text-[var(--text-0)] transition-colors"
        >
          <ArrowLeft size={13} />
          <span>Cover</span>
        </button>

        <div className="flex items-center gap-2">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="hidden sm:inline-flex p-2 rounded-full border border-[var(--border)] bg-[var(--bg-1)] text-[var(--text-1)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] transition-colors"
          >
            <GithubIcon size={14} />
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="hidden sm:inline-flex p-2 rounded-full border border-[var(--border)] bg-[var(--bg-1)] text-[var(--text-1)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] transition-colors"
          >
            <LinkedinIcon size={14} />
          </a>

          <button
            type="button"
            onClick={onOpenTerminal}
            aria-label="Open Developer Terminal"
            title="Developer Terminal (`)"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-[var(--border)] bg-[var(--bg-1)] hover:border-[var(--accent-border)] font-mono text-xs text-[var(--text-1)] hover:text-[var(--accent)] transition-colors"
          >
            <Terminal size={13} />
            <span>CLI</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectSection("contact")}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[var(--border)] bg-[var(--bg-1)] hover:border-[var(--accent-border)] font-mono text-xs text-[var(--text-1)] hover:text-[var(--accent)] transition-colors"
          >
            <Mail size={13} />
            <span>Contact</span>
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] font-mono text-xs font-semibold text-[var(--accent)] transition-colors"
          >
            <FileText size={13} />
            <span className="hidden sm:inline">Resume ·</span>
            <span>94%</span>
          </button>

          {mounted && (
            <button
              type="button"
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              aria-label="Toggle color theme"
              className="p-2 rounded-full border border-[var(--border)] bg-[var(--bg-1)] text-[var(--text-1)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] transition-colors"
            >
              {resolvedTheme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          )}
        </div>
      </div>

      {/* Centered 3 × 2 Elevating Bento Navigation Grid */}
      <div className="w-full max-w-6xl mx-auto my-8 sm:my-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="space-y-1">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
              Select a Section
            </span>
            <h1 className="font-heading text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-0)]">
              Aneesh Kashyap K S
            </h1>
          </div>
          <span className="font-mono text-xs text-[var(--text-2)]">
            Software Engineer · Data Analyst · AI/ML
          </span>
        </div>

        <div
          aria-label="Portfolio navigation cards"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch"
        >
          {NAV_CARDS.map((item, idx) => (
            <NavigationCard
              key={item.id}
              item={item}
              index={idx}
              onSelect={(id) => onSelectSection(id)}
            />
          ))}
        </div>
      </div>

      {/* Quiet Bottom Footer Line */}
      <div className="w-full max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-2)]">
        <span>Click any card to open its section</span>
        <span>Press ⌘K for quick search</span>
      </div>
    </motion.section>
  );
}
