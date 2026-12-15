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
  FolderTree,
  Terminal,
} from "lucide-react";
import {
  experienceCommits,
  education,
  verifiedAchievements,
} from "@/data/experience";
import { GlowCard } from "@/components/ui/GlowCard";
import { Badge } from "@/components/ui/Badge";
import { useReducedMotionSafe } from "@/lib/hooks";

const COMMIT_NODE_COLOR: Record<string, { border: string; dot: string; text: string }> = {
  cyan: {
    border: "border-[#22D3EE]",
    dot: "bg-[#22D3EE]",
    text: "text-[#22D3EE]",
  },
  emerald: {
    border: "border-[#10F5A0]",
    dot: "bg-[#10F5A0]",
    text: "text-[#10F5A0]",
  },
  violet: {
    border: "border-[#3B82F6]",
    dot: "bg-[#3B82F6]",
    text: "text-[#3B82F6]",
  },
  amber: {
    border: "border-[#F5B83D]",
    dot: "bg-[#F5B83D]",
    text: "text-[#F5B83D]",
  },
};

export function Experience() {
  const reducedMotion = useReducedMotionSafe();
  const [expandedHashes, setExpandedHashes] = useState<Record<string, boolean>>({
    f9c4a12: true,
    "3b71e08": true,
    a2d904c: true,
    edu2028: true,
  });

  const toggleCommit = (hash: string) => {
    setExpandedHashes((prev) => ({ ...prev, [hash]: !prev[hash] }));
  };

  return (
    <section
      id="experience"
      className="relative z-10 w-full max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-10"
    >
      <motion.div
        initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: reducedMotion ? 0 : 0.45 }}
        className="mb-8"
      >
        <span className="font-mono text-xs uppercase tracking-widest text-[var(--green)] block mb-1.5">
          {"// 06 EXPERIENCE & EDUCATION"}
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-0)]">
          Internships, Education &amp; ACM
        </h2>
        <p className="text-sm text-[var(--text-1)] mt-1.5 max-w-2xl">
          Git-log history of ML and data analytics internships, SVCE ACM Student Chapter leadership, and B.E. CSE progression.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Git-Log Timeline */}
        <div className="lg:col-span-7 space-y-5 relative before:content-[''] before:absolute before:left-[15px] before:top-6 before:bottom-6 before:w-[2px] before:bg-gradient-to-b before:from-[#10F5A0]/70 before:via-[#3B82F6]/65 before:to-[#F5B83D]/55">
          {experienceCommits.map((commit) => {
            const isOpen = !!expandedHashes[commit.hash];
            const nodeStyle = COMMIT_NODE_COLOR[commit.tone] ?? COMMIT_NODE_COLOR.cyan;

            return (
              <div key={commit.hash} className="relative pl-10">
                {/* Color-coded Commit Node */}
                <span
                  aria-hidden="true"
                  className={`absolute left-[8px] top-6 w-4 h-4 rounded-full bg-[var(--bg-0)] border-2 ${nodeStyle.border} flex items-center justify-center`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${nodeStyle.dot}`} />
                </span>

                <GlowCard>
                  <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-0)]/80 font-mono text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className={`${nodeStyle.text} font-bold`}>commit {commit.hash}</span>
                      <span className="text-[var(--text-2)] truncate">({commit.branch})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge category={commit.tone === "emerald" ? "data" : commit.tone === "violet" ? "web" : "ml"} className="text-[10px] py-0.5 px-2">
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

                        {/* Key Deliverables File-Tree Block */}
                        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/90 p-3.5 font-mono text-[11px] space-y-1.5">
                          <div className="flex items-center gap-1.5 text-[10px] text-[var(--green)] uppercase tracking-wider">
                            <FolderTree size={12} />
                            <span>Key Deliverables</span>
                          </div>
                          <div className="space-y-1 pl-1">
                            {commit.deliverablesDiff.map((diff, idx) => {
                              const isLast = idx === commit.deliverablesDiff.length - 1;
                              return (
                                <div key={diff} className="flex items-start gap-2">
                                  <span className="text-[var(--blue)] select-none shrink-0">
                                    {isLast ? "└──" : "├──"}
                                  </span>
                                  <span className="text-[var(--green)] font-bold select-none">+</span>
                                  <span className="text-[var(--text-1)]">{diff}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {commit.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 rounded-md border border-[var(--border)] bg-[var(--bg-0)] font-mono text-[10px] text-[var(--text-1)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </GlowCard>
              </div>
            );
          })}

          {/* Education Commit Node on Git-Log */}
          <div className="relative pl-10">
            <span
              aria-hidden="true"
              className="absolute left-[8px] top-6 w-4 h-4 rounded-full bg-[var(--bg-0)] border-2 border-[#F5B83D] flex items-center justify-center"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#F5B83D]" />
            </span>

            <GlowCard>
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-0)]/80 font-mono text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-[var(--warn)] font-bold">commit edu2028</span>
                  <span className="text-[var(--text-2)]">(main/academics)</span>
                </div>
                <Badge category="warn" className="text-[10px] py-0.5 px-2">
                  2024–2028
                </Badge>
              </div>
              <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-mono text-sm sm:text-base font-bold text-[var(--text-0)]">
                    {education.degree}
                  </h3>
                  <p className="font-mono text-xs text-[var(--text-1)] mt-0.5">
                    {education.college} · {education.currentStatus}
                  </p>
                </div>
                <span className="font-mono text-sm font-bold text-[var(--green)] tabular-nums">
                  {education.cgpa} CGPA
                </span>
              </div>
            </GlowCard>
          </div>
        </div>

        {/* Right: Education Panel with Semester Progress Bar */}
        <div className="lg:col-span-5 space-y-6">
          <GlowCard>
            <div className="flex items-center justify-between gap-2 px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-0)]/80 font-mono text-xs">
              <span className="text-[var(--text-2)]">education_transcript.json</span>
              <span className="px-2 py-0.5 rounded border border-[var(--green)]/35 bg-[var(--green)]/10 text-[var(--green)] text-[10px] font-semibold">
                SEMESTER 5 / 8
              </span>
            </div>

            <div className="p-5 space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl border border-[var(--green)]/30 bg-[var(--green)]/10 text-[var(--green)]">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <h3 className="font-mono text-base font-bold text-[var(--text-0)]">
                    {education.degree}
                  </h3>
                  <p className="font-mono text-xs text-[var(--text-2)] mt-0.5">
                    {education.college}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/90 font-mono tabular-nums">
                <div>
                  <span className="text-[10px] text-[var(--text-2)] block">Cumulative GPA</span>
                  <span className="text-2xl font-bold text-[var(--green)]">{education.cgpa}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-[var(--text-2)] block">Expected</span>
                  <span className="text-sm font-bold text-[var(--text-0)]">{education.graduation}</span>
                </div>
              </div>

              {/* Semester Progress Bar (5 of 8 = 62.5%) */}
              <div className="space-y-1.5 font-mono text-[11px]">
                <div className="flex items-center justify-between text-[var(--text-1)]">
                  <span>{education.currentStatus}</span>
                  <span className="text-[var(--cyan)] font-bold tabular-nums">5 / 8</span>
                </div>
                <div className="h-2 w-full rounded-full bg-[var(--bg-2)] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-signature-gradient"
                    style={{ width: "62.5%" }}
                  />
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <span className="font-mono text-[11px] text-[var(--text-2)] block">
                  Core CS Coursework:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {education.coursework.map((course) => (
                    <span
                      key={course}
                      className="px-2 py-0.5 rounded-md border border-[var(--border)] bg-[var(--bg-0)] font-mono text-[10px] text-[var(--text-1)]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </GlowCard>
        </div>
      </div>

      {/* Verified Credentials & Milestones Log Grid */}
      <div className="mt-12 pt-8 border-t border-[var(--border)] space-y-5">
        <div className="flex items-center justify-between">
          <h3 className="font-mono text-base sm:text-lg font-bold text-[var(--text-0)] flex items-center gap-2">
            <ShieldCheck size={18} className="text-[var(--green)]" />
            Verified Credentials &amp; Milestones
          </h3>
          <span className="font-mono text-[11px] text-[var(--text-2)] hidden sm:inline">
            system.milestones.log
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {verifiedAchievements.map((ach) => {
            const isComp = ach.type === "Competition";
            return (
              <div
                key={ach.name}
                onClick={() => {
                  if (isComp) {
                    document.getElementById("certificates")?.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                role={isComp ? "button" : undefined}
                tabIndex={isComp ? 0 : undefined}
                onKeyDown={(e) => {
                  if (isComp && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    document.getElementById("certificates")?.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className={`p-4 rounded-xl border bg-[var(--bg-1)]/80 backdrop-blur-md flex flex-col justify-between transition-colors ${
                  isComp
                    ? "border-[var(--green)]/40 hover:border-[var(--green)] cursor-pointer"
                    : "border-[var(--border)]"
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between font-mono text-[10px] border-b border-[var(--border)] pb-1.5">
                    <span className="inline-flex items-center gap-1 text-[var(--cyan)] tabular-nums">
                      <Terminal size={10} />
                      [{ach.year}]
                    </span>
                    <span className={isComp ? "text-[var(--green)] font-semibold" : "text-[var(--blue)]"}>
                      {ach.type}
                    </span>
                  </div>
                  <h4 className="font-mono text-xs font-bold text-[var(--text-0)] pt-0.5">
                    {ach.name}
                  </h4>
                  <span className="font-mono text-[10px] text-[var(--text-2)] block">
                    {ach.organization}
                  </span>
                  <p className="text-[11px] text-[var(--text-1)] leading-relaxed pt-1">
                    {ach.context}
                  </p>
                </div>

                {isComp && (
                  <div className="mt-3 pt-2 border-t border-[var(--border)] flex items-center gap-1 font-mono text-[10px] text-[var(--green)]">
                    <span>Inspect Certificate</span>
                    <ChevronRight size={11} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
