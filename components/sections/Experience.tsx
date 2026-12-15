"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  GitCommitHorizontal,
  GitBranch,
  GraduationCap,
  ChevronDown,
  ChevronRight,
  ShieldCheck,
  Building,
  CheckCircle2,
} from "lucide-react";
import {
  experienceCommits,
  education,
  verifiedAchievements,
} from "@/data/experience";
import { GlowCard } from "@/components/ui/GlowCard";
import { Badge } from "@/components/ui/Badge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useReducedMotionSafe } from "@/lib/hooks";

const COMMIT_NODE_COLOR: Record<string, { border: string; dot: string; text: string }> = {
  cyan: {
    border: "border-[#38BDF8]",
    dot: "bg-[#38BDF8]",
    text: "text-[#38BDF8]",
  },
  emerald: {
    border: "border-[#00F5A0]",
    dot: "bg-[#00F5A0]",
    text: "text-[#00F5A0]",
  },
  violet: {
    border: "border-[#2563EB]",
    dot: "bg-[#2563EB]",
    text: "text-[#38BDF8]",
  },
  amber: {
    border: "border-[#10B981]",
    dot: "bg-[#10B981]",
    text: "text-[#10B981]",
  },
};

const MILESTONE_FILTERS = ["All", "Academic", "Internship", "Competition", "Leadership"] as const;

export function Experience() {
  const reducedMotion = useReducedMotionSafe();
  const [expandedHashes, setExpandedHashes] = useState<Record<string, boolean>>({
    f9c4a12: true,
    "3b71e08": true,
    a2d904c: true,
  });
  const [milestoneFilter, setMilestoneFilter] = useState<string>("All");

  const toggleCommit = (hash: string) => {
    setExpandedHashes((prev) => ({ ...prev, [hash]: !prev[hash] }));
  };

  const cgpaRadius = 38;
  const cgpaCirc = 2 * Math.PI * cgpaRadius;
  const cgpaOffset = cgpaCirc * (1 - 8.1 / 10);

  const filteredMilestones = verifiedAchievements.filter(
    (ach) => milestoneFilter === "All" || ach.type === milestoneFilter
  );

  return (
    <section
      id="experience"
      className="relative z-10 w-full max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-10"
    >
      <SectionHeader
        index="06"
        label="EXPERIENCE & EDUCATION"
        title="Internships, Education & ACM"
        subtitle="Timeline of ML and data analytics internships, SVCE ACM Student Chapter leadership, 8.1 CGPA academic standing, and verified credentials."
      />

      {/* Alternating Vertical Timeline with Glowing Spine */}
      <div className="relative space-y-8 before:content-[''] before:absolute before:left-4 lg:before:left-1/2 lg:before:-translate-x-1/2 before:top-4 before:bottom-4 before:w-[2px] before:bg-gradient-to-b before:from-[#00F5A0] before:via-[#38BDF8] before:to-[#2563EB]">
        {experienceCommits.map((commit, idx) => {
          const isOpen = !!expandedHashes[commit.hash];
          const isRight = idx % 2 === 1;
          const nodeStyle = COMMIT_NODE_COLOR[commit.tone] ?? COMMIT_NODE_COLOR.cyan;

          return (
            <motion.div
              key={commit.hash}
              initial={
                reducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 24, x: isRight ? 18 : -18 }
              }
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
              className={`relative pl-10 lg:pl-0 lg:w-[calc(50%-1.5rem)] ${
                isRight ? "lg:ml-auto" : "lg:mr-auto"
              }`}
            >
              {/* Illuminated Commit Node on Central Spine */}
              <span
                aria-hidden="true"
                className={`absolute left-[9px] top-6 w-4 h-4 rounded-full bg-[var(--bg-0)] border-2 ${
                  nodeStyle.border
                } flex items-center justify-center shadow-[0_0_12px_rgba(0,245,160,0.45)] ${
                  isRight ? "lg:-left-[calc(1.5rem+8px)]" : "lg:left-auto lg:-right-[calc(1.5rem+8px)]"
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${nodeStyle.dot}`} />
              </span>

              <GlowCard>
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-1)]/90 font-mono text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className={`${nodeStyle.text} font-bold`}>commit {commit.hash}</span>
                    <span className="text-[var(--text-2)] truncate">({commit.branch})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge category={commit.tone === "emerald" ? "data" : "web"} className="text-[10px] py-0.5 px-2">
                      {commit.badge}
                    </Badge>
                    <button
                      type="button"
                      onClick={() => toggleCommit(commit.hash)}
                      aria-expanded={isOpen}
                      className="inline-flex items-center gap-1 text-[10px] text-[var(--text-2)] hover:text-[var(--green)]"
                    >
                      <ChevronDown
                        size={12}
                        className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
                      />
                      {isOpen ? "Hide" : "Expand"}
                    </button>
                  </div>
                </div>

                <div className="p-4 sm:p-5 space-y-3.5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-mono text-base sm:text-lg font-bold text-[var(--text-0)]">
                        {commit.title}
                      </h3>
                      <div className={`flex items-center gap-2 font-mono text-xs mt-0.5 ${nodeStyle.text}`}>
                        <Building size={13} />
                        <span>{commit.organization}</span>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[var(--border)] bg-[var(--bg-0)] font-mono text-[10px] text-[var(--text-1)] tabular-nums">
                      <GitBranch size={10} className="text-[var(--blue)]" />
                      {commit.period}
                    </span>
                  </div>

                  {isOpen && (
                    <div className="space-y-3.5 pt-1">
                      <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-1)]">
                        {commit.summaryBullets.map((b) => (
                          <li key={b} className="flex items-start gap-2">
                            <GitCommitHorizontal size={14} className={`${nodeStyle.text} shrink-0 mt-0.5`} />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Deliverables Checklist Rows */}
                      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/90 p-3.5 font-mono text-[11px] space-y-1.5">
                        <span className="text-[10px] text-[var(--green)] uppercase tracking-wider block">
                          Deliverables Checklist
                        </span>
                        {commit.deliverablesDiff.map((diff) => (
                          <div key={diff} className="flex items-start gap-2">
                            <CheckCircle2 size={12} className="text-[var(--green)] shrink-0 mt-0.5" />
                            <span className="text-[var(--text-1)]">{diff}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {commit.techStack.map((tech) => (
                          <Badge key={tech} category="neutral" className="text-[10px] py-0.5 px-2">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </GlowCard>
            </motion.div>
          );
        })}

        {/* Alternating Right/Left Education Node with Radial 8.1 CGPA Gauge */}
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24, x: 18 }}
          whileInView={{ opacity: 1, y: 0, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative pl-10 lg:pl-0 lg:w-[calc(50%-1.5rem)] lg:ml-auto"
        >
          <span
            aria-hidden="true"
            className="absolute left-[9px] top-6 w-4 h-4 rounded-full bg-[var(--bg-0)] border-2 border-[#00F5A0] flex items-center justify-center shadow-[0_0_12px_rgba(0,245,160,0.45)] lg:-left-[calc(1.5rem+8px)]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#00F5A0]" />
          </span>

          <GlowCard>
            <div className="flex items-center justify-between gap-2 px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-1)]/90 font-mono text-xs">
              <span className="text-[var(--text-2)]">education_transcript.json</span>
              <Badge category="data" className="text-[10px] py-0.5">
                SEMESTER 5 / 8
              </Badge>
            </div>

            <div className="p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl border border-[#00F5A0]/30 bg-[#00F5A0]/10 text-[var(--green)]">
                    <GraduationCap size={20} />
                  </div>
                  <div>
                    <h3 className="font-mono text-base font-bold text-[var(--text-0)]">
                      {education.degree}
                    </h3>
                    <p className="font-mono text-xs text-[var(--text-2)] mt-0.5">
                      {education.college}
                    </p>
                    <p className="font-mono text-[11px] text-[var(--blue)] mt-1">
                      Expected: {education.graduation} · {education.currentStatus}
                    </p>
                  </div>
                </div>

                {/* Radial 8.1 / 10 CGPA Gauge */}
                <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
                  <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96" aria-label="8.1 CGPA out of 10 radial gauge">
                    <circle
                      cx="48"
                      cy="48"
                      r={cgpaRadius}
                      fill="none"
                      stroke="var(--bg-2)"
                      strokeWidth="6"
                    />
                    <motion.circle
                      cx="48"
                      cy="48"
                      r={cgpaRadius}
                      fill="none"
                      stroke="url(#cgpaGaugeGrad)"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray={cgpaCirc}
                      initial={{ strokeDashoffset: reducedMotion ? cgpaOffset : cgpaCirc }}
                      whileInView={{ strokeDashoffset: cgpaOffset }}
                      viewport={{ once: true }}
                      transition={{ duration: reducedMotion ? 0 : 1.0, ease: [0.22, 1, 0.36, 1] }}
                    />
                    <defs>
                      <linearGradient id="cgpaGaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#00F5A0" />
                        <stop offset="100%" stopColor="#38BDF8" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center font-mono tabular-nums">
                    <span className="text-base font-bold text-[var(--green)] leading-none">
                      8.1
                    </span>
                    <span className="text-[9px] text-[var(--text-2)] mt-0.5">CGPA / 10</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-[var(--border)]">
                <span className="font-mono text-[11px] text-[var(--text-2)] block">
                  Coursework Tag Cloud:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {education.coursework.map((course, cIdx) => (
                    <Badge
                      key={course}
                      category={cIdx % 2 === 0 ? "data" : "web"}
                      className="text-[10px] px-2 py-0.5"
                    >
                      {course}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </GlowCard>
        </motion.div>
      </div>

      {/* Verified Credentials & Milestones Filterable Table/Log */}
      <GlowCard className="mt-12">
        <div className="px-4 sm:px-5 py-3 border-b border-[var(--border)] bg-[var(--bg-1)]/90 flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-mono text-sm sm:text-base font-bold text-[var(--text-0)] flex items-center gap-2">
            <ShieldCheck size={16} className="text-[var(--green)]" />
            Verified Credentials &amp; Milestones Log
          </h3>

          <div className="flex flex-wrap items-center gap-1 font-mono text-[11px]">
            {MILESTONE_FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setMilestoneFilter(filter)}
                className={`px-2.5 py-1 rounded-lg border transition-colors ${
                  milestoneFilter === filter
                    ? "border-[#00F5A0]/50 bg-[#00F5A0]/15 text-[#00F5A0] font-bold"
                    : "border-[var(--border)] bg-[var(--bg-0)] text-[var(--text-2)] hover:text-[var(--text-0)]"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 overflow-x-auto">
          <table className="w-full text-left border-collapse font-mono text-xs tabular-nums">
            <thead>
              <tr className="border-b border-[var(--border)] text-[var(--text-2)] text-[10px] uppercase">
                <th className="py-2 px-3">Year</th>
                <th className="py-2 px-3">Type</th>
                <th className="py-2 px-3">Milestone &amp; Organization</th>
                <th className="py-2 px-3">Context</th>
                <th className="py-2 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredMilestones.map((ach, idx) => {
                const isComp = ach.type === "Competition";
                return (
                  <tr
                    key={ach.name}
                    onClick={() => {
                      if (isComp) {
                        document.getElementById("certificates")?.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className={`border-b border-[var(--border)]/60 transition-colors hover:bg-[var(--bg-2)]/70 ${
                      idx % 2 === 1 ? "bg-[var(--bg-0)]/55" : ""
                    } ${isComp ? "cursor-pointer" : ""}`}
                  >
                    <td className="py-2.5 px-3 text-[var(--blue)] whitespace-nowrap">{ach.year}</td>
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <Badge category={isComp ? "data" : "web"} className="text-[10px] py-0.5 px-2">
                        {ach.type}
                      </Badge>
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="font-bold text-[var(--text-0)] block">{ach.name}</span>
                      <span className="text-[10px] text-[var(--text-2)]">{ach.organization}</span>
                    </td>
                    <td className="py-2.5 px-3 font-sans text-[var(--text-1)] min-w-[220px]">
                      {ach.context}
                    </td>
                    <td className="py-2.5 px-3 text-right whitespace-nowrap">
                      {isComp ? (
                        <span className="inline-flex items-center gap-1 text-[11px] text-[var(--green)]">
                          Inspect <ChevronRight size={12} />
                        </span>
                      ) : (
                        <span className="text-[10px] text-[var(--text-2)]">Verified</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </GlowCard>
    </section>
  );
}
