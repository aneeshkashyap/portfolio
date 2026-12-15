"use client";

import React, { useState } from "react";
import {
  GitCommitHorizontal,
  GitBranch,
  GraduationCap,
  ChevronDown,
  ChevronRight,
  ShieldCheck,
  Building,
} from "lucide-react";
import {
  experienceCommits,
  education,
  verifiedAchievements,
} from "@/data/experience";
import { Panel } from "@/components/ui/Panel";
import { Chip } from "@/components/ui/Chip";

export function Experience() {
  const [expandedHashes, setExpandedHashes] = useState<Record<string, boolean>>({
    f9c4a12: true,
    "3b71e08": true,
    a2d904c: true,
  });

  const toggleCommit = (hash: string) => {
    setExpandedHashes((prev) => ({ ...prev, [hash]: !prev[hash] }));
  };

  return (
    <section
      id="experience"
      className="relative z-10 w-full max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-10"
    >
      <div className="mb-8">
        <span className="font-mono text-xs text-[#22D3EE] block mb-1.5">
          {"// 06_EXPERIENCE_AND_EDUCATION"}
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
          Internships, Education &amp; ACM
        </h2>
        <p className="text-sm text-[var(--text-secondary)] mt-1.5 max-w-2xl">
          Commit log of industry internships in ML and data analytics, student chapter leadership at SVCE ACM, and B.E. CSE academic progression.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Git-Log Timeline */}
        <div className="lg:col-span-7 space-y-4 relative before:content-[''] before:absolute before:left-4 before:top-4 before:bottom-4 before:w-[2px] before:bg-[var(--border-subtle)]">
          {experienceCommits.map((commit) => {
            const isOpen = !!expandedHashes[commit.hash];
            return (
              <div key={commit.hash} className="relative pl-10">
                {/* Commit Node Marker */}
                <span
                  aria-hidden="true"
                  className="absolute left-[9px] top-5 w-4 h-4 rounded-full bg-[var(--bg-base)] border-2 border-[#22D3EE] flex items-center justify-center"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE]" />
                </span>

                <Panel
                  title={`commit ${commit.hash} (${commit.branch})`}
                  status={commit.badge}
                  statusTone={commit.tone}
                  showTrafficLights={false}
                  rightSlot={
                    <button
                      type="button"
                      onClick={() => toggleCommit(commit.hash)}
                      aria-expanded={isOpen}
                      className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--text-muted)] hover:text-[#22D3EE]"
                    >
                      <ChevronDown
                        size={12}
                        className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
                      />
                      {isOpen ? "Collapse" : "Expand"}
                    </button>
                  }
                  bodyClassName="p-4 sm:p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-mono text-base sm:text-lg font-bold text-[var(--text-primary)]">
                        {commit.title}
                      </h3>
                      <div className="flex items-center gap-2 font-mono text-xs text-[#22D3EE] mt-0.5">
                        <Building size={13} />
                        <span>{commit.organization}</span>
                      </div>
                    </div>
                    <Chip tone="neutral" className="text-[10px]">
                      <GitBranch size={10} />
                      {commit.period}
                    </Chip>
                  </div>

                  {isOpen && (
                    <div className="space-y-3 pt-1">
                      <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                        {commit.summaryBullets.map((b) => (
                          <li key={b} className="flex items-start gap-2">
                            <GitCommitHorizontal size={14} className="text-[#34D399] shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Collapsible-style Diff Block for Deliverables */}
                      <div className="rounded-xl border border-[#34D399]/25 bg-[var(--bg-inset)] p-3 font-mono text-[11px] space-y-1.5">
                        <span className="text-[10px] text-[var(--text-muted)] block uppercase">
                          Deliverables Diff
                        </span>
                        {commit.deliverablesDiff.map((diff) => (
                          <div key={diff} className="flex items-start gap-2 text-[#34D399]">
                            <span className="font-bold select-none">+</span>
                            <span className="text-[var(--text-secondary)]">{diff}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {commit.techStack.map((tech) => (
                          <Chip key={tech} tone="neutral" className="text-[10px] px-2 py-0.5">
                            {tech}
                          </Chip>
                        ))}
                      </div>
                    </div>
                  )}
                </Panel>
              </div>
            );
          })}
        </div>

        {/* Right: Education Panel with Semester Progress Bar */}
        <div className="lg:col-span-5 space-y-6">
          <Panel
            title="education_transcript.json"
            status="SEMESTER 5 / 8"
            statusTone="emerald"
            bodyClassName="p-5 space-y-4"
          >
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl border border-[#34D399]/30 bg-[#34D399]/10 text-[#34D399]">
                <GraduationCap size={20} />
              </div>
              <div>
                <h3 className="font-mono text-base font-bold text-[var(--text-primary)]">
                  {education.degree}
                </h3>
                <p className="font-mono text-xs text-[var(--text-muted)] mt-0.5">
                  {education.college}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] font-mono tabular-nums">
              <div>
                <span className="text-[10px] text-[var(--text-muted)] block">Cumulative GPA</span>
                <span className="text-2xl font-bold text-[#34D399]">{education.cgpa}</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-[var(--text-muted)] block">Expected</span>
                <span className="text-sm font-bold text-[var(--text-primary)]">{education.graduation}</span>
              </div>
            </div>

            {/* Semester Progress Bar (5 of 8 = 62.5%) */}
            <div className="space-y-1.5 font-mono text-[11px]">
              <div className="flex items-center justify-between text-[var(--text-secondary)]">
                <span>{education.currentStatus}</span>
                <span className="text-[#22D3EE] font-bold tabular-nums">5 / 8</span>
              </div>
              <div className="h-2 w-full rounded-full bg-[var(--border-subtle)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#22D3EE] to-[#34D399]"
                  style={{ width: "62.5%" }}
                />
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <span className="font-mono text-[11px] text-[var(--text-muted)] block">
                Core CS Coursework:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {education.coursework.map((course) => (
                  <Chip key={course} tone="neutral" className="text-[10px] px-2 py-0.5">
                    {course}
                  </Chip>
                ))}
              </div>
            </div>
          </Panel>
        </div>
      </div>

      {/* Verified Credentials & Milestones */}
      <div className="mt-12 pt-8 border-t border-[var(--border-subtle)] space-y-5">
        <div className="flex items-center justify-between">
          <h3 className="font-mono text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
            <ShieldCheck size={18} className="text-[#22D3EE]" />
            Verified Credentials &amp; Milestones
          </h3>
          <span className="font-mono text-[11px] text-[var(--text-muted)] hidden sm:inline">
            Authentic &amp; Documented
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
                className={`p-4 rounded-xl border bg-[var(--bg-surface)]/80 flex flex-col justify-between transition-colors ${
                  isComp
                    ? "border-[#34D399]/40 hover:border-[#34D399] cursor-pointer"
                    : "border-[var(--border-subtle)]"
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <Chip tone="neutral" className="px-2 py-0.5">{ach.year}</Chip>
                    <span className={isComp ? "text-[#34D399] font-semibold" : "text-[#22D3EE]"}>
                      {ach.type}
                    </span>
                  </div>
                  <h4 className="font-mono text-xs font-bold text-[var(--text-primary)]">
                    {ach.name}
                  </h4>
                  <span className="font-mono text-[10px] text-[var(--text-muted)] block">
                    {ach.organization}
                  </span>
                  <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed pt-1">
                    {ach.context}
                  </p>
                </div>

                {isComp && (
                  <div className="mt-3 pt-2 border-t border-[var(--border-subtle)] flex items-center gap-1 font-mono text-[10px] text-[#34D399]">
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
