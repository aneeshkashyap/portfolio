"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Binary,
  BarChart3,
  BrainCircuit,
  Code2,
  Layout,
  Sparkles,
  Cpu,
  Bot,
  CheckCircle2,
  Compass,
  ExternalLink,
  X,
} from "lucide-react";
import {
  skillCategories,
  currentlyExploring,
  SKILL_PROJECT_LINKS,
  DOMAIN_DISTRIBUTION_RADAR,
  SkillItem,
} from "@/data/skills";
import projects, { Project } from "@/data/projects";
import { Panel } from "@/components/ui/Panel";
import { Chip } from "@/components/ui/Chip";
import { Radar } from "@/components/charts/Radar";
import { useReducedMotionSafe } from "@/lib/hooks";

interface StackProps {
  onOpenProject: (project: Project) => void;
}

function getCategoryIcon(iconName: string) {
  switch (iconName) {
    case "Binary":
      return <Binary size={16} className="text-[#22D3EE]" />;
    case "BarChart3":
      return <BarChart3 size={16} className="text-[#34D399]" />;
    case "BrainCircuit":
      return <BrainCircuit size={16} className="text-[#A78BFA]" />;
    case "Code2":
      return <Code2 size={16} className="text-[#FBBF24]" />;
    case "Layout":
      return <Layout size={16} className="text-[#22D3EE]" />;
    case "Sparkles":
      return <Sparkles size={16} className="text-[#FB7185]" />;
    case "Bot":
      return <Bot size={16} className="text-[#22D3EE]" />;
    default:
      return <Cpu size={16} className="text-[#22D3EE]" />;
  }
}

function getLevelTone(level: SkillItem["level"]) {
  switch (level) {
    case "Core":
      return "emerald" as const;
    case "Project Tested":
      return "cyan" as const;
    case "Working Knowledge":
      return "amber" as const;
    default:
      return "neutral" as const;
  }
}

export function Stack({ onOpenProject }: StackProps) {
  const reducedMotion = useReducedMotionSafe();
  const [selectedCatIdx, setSelectedCatIdx] = useState(0);
  const [activeSkill, setActiveSkill] = useState<SkillItem | null>(
    skillCategories[0].skills[0] ?? null
  );

  const currentCategory = skillCategories[selectedCatIdx];
  const linkedProjects = activeSkill
    ? (SKILL_PROJECT_LINKS[activeSkill.name] ?? [])
        .map((id) => projects.find((p) => p.id === id))
        .filter((p): p is Project => p !== undefined)
    : [];

  return (
    <section
      id="skills"
      className="relative z-10 w-full max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-10"
    >
      <div className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs text-[#22D3EE] block mb-1.5">
            {"// 04_TECHNICAL_STACK"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Technical Stack &amp; Evidence
          </h2>
          <p className="text-sm text-[var(--text-secondary)] mt-1.5 max-w-2xl">
            Competencies mapped directly to project evidence and repositories. Click any skill chip to inspect its evidence and linked projects—no arbitrary percentage bars.
          </p>
        </div>
        <Chip tone="emerald">
          <CheckCircle2 size={12} />
          Evidence-Backed Matrix
        </Chip>
      </div>

      {/* Category Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 mb-6">
        {skillCategories.map((cat, idx) => {
          const active = idx === selectedCatIdx;
          return (
            <button
              key={cat.category}
              type="button"
              onClick={() => {
                setSelectedCatIdx(idx);
                setActiveSkill(cat.skills[0] ?? null);
              }}
              className={`relative p-3 rounded-xl border text-left transition-colors ${
                active
                  ? "border-[#22D3EE] bg-[var(--bg-surface)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 hover:border-[var(--border-strong)]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="stack-category-tab"
                  transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-[#22D3EE]/10 pointer-events-none"
                />
              )}
              <div className="relative z-10 space-y-1.5">
                {getCategoryIcon(cat.iconName)}
                <span className="font-mono text-[11px] font-semibold text-[var(--text-primary)] block leading-tight">
                  {cat.category}
                </span>
                <span className="font-mono text-[10px] text-[var(--text-muted)] block tabular-nums">
                  {cat.skills.length} skills
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Split: Skill Matrix + Evidence Popover Inspector + Domain Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <Panel
            title={`stack_${currentCategory.category.toLowerCase().replace(/[^a-z0-9]+/g, "_")}.json`}
            status={`${currentCategory.skills.length} ITEMS`}
            statusTone="cyan"
            bodyClassName="p-5 space-y-5"
          >
            <div className="flex items-start gap-3 pb-4 border-b border-[var(--border-subtle)]">
              <div className="p-2 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
                {getCategoryIcon(currentCategory.iconName)}
              </div>
              <div>
                <h3 className="font-mono text-lg font-bold text-[var(--text-primary)]">
                  {currentCategory.category}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                  {currentCategory.description}
                </p>
              </div>
            </div>

            {/* Interactive Skill Chips */}
            <div className="flex flex-wrap gap-2">
              {currentCategory.skills.map((skill) => {
                const isSelected = activeSkill?.name === skill.name;
                return (
                  <button
                    key={skill.name}
                    type="button"
                    onClick={() => setActiveSkill(skill)}
                    className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border font-mono text-xs transition-all ${
                      isSelected
                        ? "border-[#22D3EE] bg-[#22D3EE]/15 text-[#22D3EE] font-bold shadow-sm"
                        : "border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-primary)] hover:border-[#22D3EE]/50"
                    }`}
                  >
                    <span>{skill.name}</span>
                    <Chip tone={getLevelTone(skill.level)} className="text-[9px] px-1.5 py-0">
                      {skill.level}
                    </Chip>
                  </button>
                );
              })}
            </div>

            {/* Active Skill Evidence Popover Card */}
            {activeSkill && (
              <div className="p-4 rounded-xl border border-[#22D3EE]/35 bg-[var(--bg-inset)] space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-bold text-[var(--text-primary)]">
                      {activeSkill.name}
                    </span>
                    <Chip tone={getLevelTone(activeSkill.level)}>{activeSkill.level}</Chip>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveSkill(null)}
                    aria-label="Close skill evidence inspector"
                    className="text-[var(--text-muted)] hover:text-[var(--text-primary)] p-1"
                  >
                    <X size={13} />
                  </button>
                </div>

                <p className="font-mono text-xs text-[var(--text-secondary)] leading-relaxed">
                  <span className="text-[#22D3EE] font-semibold">Evidence: </span>
                  {activeSkill.evidence}
                </p>

                {linkedProjects.length > 0 && (
                  <div className="pt-2 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">
                      LINKED PROJECTS:
                    </span>
                    {linkedProjects.map((proj) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => onOpenProject(proj)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[#34D399]/60 font-mono text-[11px] text-[#34D399] transition-colors"
                      >
                        <span>{proj.title}</span>
                        <ExternalLink size={10} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </Panel>
        </div>

        {/* Skill Count Distribution Radar (purely factual count per category) */}
        <div className="lg:col-span-4">
          <Panel
            title="domain_breadth.svg"
            status="COUNT BY DOMAIN"
            statusTone="violet"
            bodyClassName="p-4 space-y-2"
          >
            <p className="font-mono text-[10px] text-[var(--text-muted)]">
              Count of verified skills per domain (reflects catalog size, not proficiency scores).
            </p>
            <Radar
              data={DOMAIN_DISTRIBUTION_RADAR}
              primaryLabel="Skills Count"
              primaryColor="#22D3EE"
              height={250}
            />
          </Panel>
        </div>
      </div>

      {/* Currently Exploring Roadmap Board */}
      <Panel
        title="currently_exploring.md"
        status="ACTIVE LEARNING"
        statusTone="amber"
        className="mt-8"
        bodyClassName="p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Compass size={16} className="text-[#22D3EE]" />
            <h3 className="font-mono text-base font-bold text-[var(--text-primary)]">
              Currently Exploring
            </h3>
          </div>
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            Active Learning &amp; Technical Direction (No Claims of Mastery)
          </span>
        </div>

        {/* Animated roadmap progress line */}
        <div className="h-1 w-full rounded-full bg-[var(--border-subtle)] overflow-hidden">
          <motion.div
            initial={reducedMotion ? { width: "100%" } : { width: "0%" }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: reducedMotion ? 0 : 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="h-full bg-gradient-to-r from-[#22D3EE] via-[#34D399] to-[#A78BFA]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {currentlyExploring.map((topic, idx) => (
            <div
              key={topic.title}
              className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] flex flex-col justify-between space-y-3"
            >
              <div className="space-y-1.5">
                <span className="font-mono text-[10px] text-[var(--text-muted)]">
                  TRACK 0{idx + 1}
                </span>
                <h4 className="font-mono text-xs font-bold text-[var(--text-primary)]">
                  {topic.title}
                </h4>
                <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                  {topic.description}
                </p>
              </div>
              <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between">
                <span className="font-mono text-[10px] text-[var(--text-muted)]">Status</span>
                <Chip tone="cyan" className="text-[10px] px-2 py-0.5">
                  {topic.status}
                </Chip>
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </section>
  );
}
