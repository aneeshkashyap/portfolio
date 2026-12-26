"use client";

import React, { useMemo, useState } from "react";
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
  LayoutGrid,
  Table as TableIcon,
  ArrowUpDown,
  ArrowRight,
  Workflow,
  Grid3X3,
} from "lucide-react";
import {
  skillCategories,
  currentlyExploring,
  SKILL_PROJECT_LINKS,
  SkillItem,
} from "@/data/skills";
import projects, { Project } from "@/data/projects";
import { GlowCard } from "@/components/ui/GlowCard";
import { Badge, BadgeCategory } from "@/components/ui/Badge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useReducedMotionSafe } from "@/lib/hooks";

interface StackProps {
  onOpenProject: (project: Project) => void;
}

type StackView = "cards" | "dataframe";
type DfSortKey = "name" | "category" | "level";

const MATRIX_SKILLS = Object.keys(SKILL_PROJECT_LINKS);

const AI_WORKFLOW_STEPS = [
  { step: "01", title: "Prompt", detail: "Structured context & schema constraints" },
  { step: "02", title: "Generate", detail: "Rapid UI & pipeline scaffolding (Claude Code / Antigravity)" },
  { step: "03", title: "Review", detail: "Manual logic, type & edge-case inspection" },
  { step: "04", title: "Test", detail: "Metric validation, lint & runtime checks" },
  { step: "05", title: "Ship", detail: "Iterative production builds on Vercel" },
];

function getCategoryIcon(iconName: string) {
  switch (iconName) {
    case "Binary":
      return <Binary size={14} className="text-[var(--accent)]" />;
    case "BarChart3":
      return <BarChart3 size={14} className="text-[var(--accent)]" />;
    case "BrainCircuit":
      return <BrainCircuit size={14} className="text-[var(--accent)]" />;
    case "Code2":
      return <Code2 size={14} className="text-[var(--text-1)]" />;
    case "Layout":
      return <Layout size={14} className="text-[var(--text-1)]" />;
    case "Sparkles":
      return <Sparkles size={14} className="text-[var(--accent)]" />;
    case "Bot":
      return <Bot size={14} className="text-[var(--accent)]" />;
    default:
      return <Cpu size={14} className="text-[var(--text-1)]" />;
  }
}

function getLevelBadge(level: SkillItem["level"]): BadgeCategory {
  if (level === "Core") return "data";
  if (level === "Project Tested") return "ml";
  return "web";
}

export function Stack({ onOpenProject }: StackProps) {
  const reducedMotion = useReducedMotionSafe();
  const [selectedCatIdx, setSelectedCatIdx] = useState(0);
  const [viewMode, setViewMode] = useState<StackView>("cards");
  const [dfSortKey, setDfSortKey] = useState<DfSortKey>("category");
  const [dfSortAsc, setDfSortAsc] = useState(true);
  const [activeSkillName, setActiveSkillName] = useState<string>(
    skillCategories[0]?.skills[0]?.name ?? ""
  );
  const [hoveredMatrixRow, setHoveredMatrixRow] = useState<string | null>(null);
  const [hoveredMatrixCol, setHoveredMatrixCol] = useState<string | null>(null);

  const currentCategory = skillCategories[selectedCatIdx];

  const activeSkill = useMemo(() => {
    return (
      currentCategory.skills.find((s) => s.name === activeSkillName) ??
      currentCategory.skills[0] ??
      null
    );
  }, [currentCategory, activeSkillName]);

  const linkedProjects = useMemo(() => {
    if (!activeSkill) return [];
    return (SKILL_PROJECT_LINKS[activeSkill.name] ?? [])
      .map((id) => projects.find((p) => p.id === id))
      .filter((p): p is Project => p !== undefined);
  }, [activeSkill]);

  const flatDataFrameRows = useMemo(() => {
    const all = skillCategories.flatMap((cat) =>
      cat.skills.map((s) => ({
        name: s.name,
        category: cat.category,
        level: s.level,
        evidence: s.evidence,
      }))
    );
    all.sort((a, b) => {
      const cmp = a[dfSortKey].localeCompare(b[dfSortKey]);
      return dfSortAsc ? cmp : -cmp;
    });
    return all;
  }, [dfSortKey, dfSortAsc]);

  const toggleDfSort = (key: DfSortKey) => {
    if (dfSortKey === key) setDfSortAsc((v) => !v);
    else {
      setDfSortKey(key);
      setDfSortAsc(true);
    }
  };

  return (
    <section
      id="skills"
      className="relative z-10 w-full py-16 px-4 sm:px-6 lg:px-8 xl:pl-8 xl:pr-16 2xl:pl-10 2xl:pr-20"
    >
      <SectionHeader
        index="04"
        label="TECHNICAL STACK"
        title="Technical Stack & Evidence"
        subtitle="Switch between interactive Cards and Pandas DataFrame output, or inspect the skill-to-project evidence matrix below—zero arbitrary percentages."
        rightSlot={
          <div className="flex items-center gap-1 p-1 rounded-xl border border-[var(--border)] bg-[var(--bg-1)] font-mono text-xs">
            {[
              { id: "cards" as const, label: "Cards", icon: <LayoutGrid size={12} /> },
              { id: "dataframe" as const, label: "DataFrame", icon: <TableIcon size={12} /> },
            ].map((mode) => {
              const active = viewMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setViewMode(mode.id)}
                  className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors ${
                    active ? "text-[var(--on-accent)] font-bold" : "text-[var(--text-1)] hover:text-[var(--text-0)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="stack-view-toggle"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 32 }
                      }
                      className="absolute inset-0 rounded-lg bg-signature-gradient"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {mode.icon}
                    {mode.label}
                  </span>
                </button>
              );
            })}
          </div>
        }
      />

      {viewMode === "cards" ? (
        <div className="space-y-6">
          {/* Category Pill Tabs */}
          <div
            role="tablist"
            aria-label="Technical skill categories"
            className="flex flex-wrap gap-2"
          >
            {skillCategories.map((cat, idx) => {
              const active = idx === selectedCatIdx;
              return (
                <button
                  key={cat.category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCatIdx(idx);
                    setActiveSkillName(cat.skills[0]?.name ?? "");
                  }}
                  className={`relative inline-flex items-center gap-2 px-3 py-2 rounded-xl border font-mono text-xs transition-colors ${
                    active
                      ? "border-[var(--green)]/60 text-[var(--on-accent)] font-bold"
                      : "border-[var(--border)] bg-[var(--bg-1)] text-[var(--text-1)] hover:border-[var(--blue)]/50"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="stack-cat-pill"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 32 }
                      }
                      className="absolute inset-0 rounded-xl bg-signature-gradient"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {!active && getCategoryIcon(cat.iconName)}
                    <span>{cat.category}</span>
                    <span className={`text-[10px] tabular-nums ${active ? "text-[var(--on-accent)]/80" : "text-[var(--text-2)]"}`}>
                      ({cat.skills.length})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Cards Panel */}
          <GlowCard>
            <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-1)]/90 font-mono text-xs">
              <div className="flex items-center gap-2 min-w-0">
                {getCategoryIcon(currentCategory.iconName)}
                <span className="text-[var(--text-0)] font-bold truncate">
                  {currentCategory.category}
                </span>
              </div>
              <Badge category="data" className="text-[10px] py-0.5">
                <CheckCircle2 size={10} />
                Evidence-Backed Competency
              </Badge>
            </div>

            <div className="p-5 space-y-4">
              <p className="text-xs sm:text-sm text-[var(--text-1)]">
                {currentCategory.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {currentCategory.skills.map((skill) => {
                  const isSelected = activeSkill?.name === skill.name;
                  const projIds = SKILL_PROJECT_LINKS[skill.name] ?? [];
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onClick={() => setActiveSkillName(skill.name)}
                      className={`group/skill p-4 rounded-xl border text-left transition-all flex flex-col justify-between gap-2.5 ${
                        isSelected
                          ? "border-[var(--accent-border)] bg-[var(--bg-2)]"
                          : "border-[var(--border)] bg-[var(--bg-0)]/80 hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <div className="space-y-1.5 w-full">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs sm:text-sm font-bold text-[var(--text-0)]">
                            {skill.name}
                          </span>
                          <Badge category={getLevelBadge(skill.level)} className="text-[10px] py-0.5 px-2">
                            {skill.level}
                          </Badge>
                        </div>
                        <p className="text-xs text-[var(--text-1)] leading-relaxed">
                          {skill.evidence}
                        </p>
                      </div>

                      {projIds.length > 0 && (
                        <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between font-mono text-[10px] text-[var(--text-2)] w-full">
                          <span>Evidence Projects</span>
                          <span className="text-[var(--green)] tabular-nums">{projIds.length} linked</span>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {activeSkill && linkedProjects.length > 0 && (
                <div className="p-3.5 rounded-xl border border-[var(--blue)]/30 bg-[var(--bg-0)]/85 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[var(--text-1)]">
                    Projects applying <strong className="text-[var(--green)]">{activeSkill.name}</strong>:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {linkedProjects.map((proj) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => onOpenProject(proj)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] font-mono text-[11px] text-[var(--accent)] transition-colors"
                      >
                        <span>{proj.title}</span>
                        <ExternalLink size={10} />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </GlowCard>
        </div>
      ) : (
        /* Pandas DataFrame View */
        <GlowCard>
          <div className="px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-1)]/90 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
            <span className="text-[var(--green)] font-bold">skills_df.head({flatDataFrameRows.length})</span>
            <span className="text-[10px] text-[var(--text-2)]">
              shape: ({flatDataFrameRows.length}, 4) · click column headers to sort
            </span>
          </div>

          <div className="p-4 overflow-x-auto">
            <table className="w-full text-left border-collapse font-mono text-xs tabular-nums">
              <thead>
                <tr className="border-b border-[var(--border)] text-[var(--blue)] text-[11px]">
                  <th className="py-2.5 px-3 text-[var(--text-2)]">idx</th>
                  {(
                    [
                      { key: "name", label: "skill" },
                      { key: "category", label: "category" },
                      { key: "level", label: "level" },
                    ] as const
                  ).map((col) => (
                    <th key={col.key} className="py-2.5 px-3">
                      <button
                        type="button"
                        onClick={() => toggleDfSort(col.key)}
                        className="inline-flex items-center gap-1 font-bold hover:text-[var(--green)]"
                      >
                        {col.label}
                        <ArrowUpDown size={11} />
                      </button>
                    </th>
                  ))}
                  <th className="py-2.5 px-3 font-bold">evidence</th>
                </tr>
              </thead>
              <tbody>
                {flatDataFrameRows.map((row, rIdx) => (
                  <tr
                    key={`${row.category}-${row.name}`}
                    className={`border-b border-[var(--border)]/60 hover:bg-[var(--bg-2)]/70 transition-colors ${
                      rIdx % 2 === 1 ? "bg-[var(--bg-0)]/55" : ""
                    }`}
                  >
                    <td className="py-2.5 px-3 text-[var(--text-2)]">{rIdx}</td>
                    <td className="py-2.5 px-3 font-bold text-[var(--text-0)] whitespace-nowrap">
                      {row.name}
                    </td>
                    <td className="py-2.5 px-3 text-[var(--blue)] whitespace-nowrap">
                      {row.category}
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <Badge category={getLevelBadge(row.level)} className="text-[10px] py-0.5 px-2">
                        {row.level}
                      </Badge>
                    </td>
                    <td className="py-2.5 px-3 font-sans text-[var(--text-1)] min-w-[240px]">
                      {row.evidence}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-[var(--border)] bg-[var(--bg-0)]/90 text-[11px] text-[var(--green)]">
                  <td className="py-2.5 px-3 font-bold">df.describe()</td>
                  <td className="py-2.5 px-3">count: {flatDataFrameRows.length}</td>
                  <td className="py-2.5 px-3">unique: {skillCategories.length} categories</td>
                  <td className="py-2.5 px-3">top: Core</td>
                  <td className="py-2.5 px-3 text-[var(--text-1)]">100% project &amp; coursework verified</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </GlowCard>
      )}

      {/* Skill-to-Project Heatmap Matrix */}
      <GlowCard className="mt-8">
        <div className="px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-1)]/90 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <div className="flex items-center gap-2 text-[var(--text-0)] font-bold">
            <Grid3X3 size={14} className="text-[var(--green)]" />
            <span>Skill-to-Project Evidence Matrix</span>
          </div>
          <span className="text-[10px] text-[var(--text-2)]">
            Green cells = verified production usage in repository (click header to inspect project)
          </span>
        </div>

        <div className="p-4 sm:p-5 overflow-x-auto">
          <div className="min-w-[620px]">
            <div
              className="grid gap-1.5 font-mono text-[11px]"
              style={{
                gridTemplateColumns: `190px repeat(${projects.length}, minmax(95px, 1fr))`,
              }}
            >
              <div className="text-[10px] text-[var(--text-2)] py-2">SKILL \ PROJECT</div>
              {projects.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onMouseEnter={() => setHoveredMatrixCol(p.id)}
                  onMouseLeave={() => setHoveredMatrixCol(null)}
                  onClick={() => onOpenProject(p)}
                  className={`py-2 px-2 rounded-lg border text-center transition-colors truncate ${
                    hoveredMatrixCol === p.id
                      ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                      : "border-[var(--border)] bg-[var(--bg-0)]/80 text-[var(--text-0)] hover:border-[var(--border-strong)]"
                  }`}
                  title={`Open case study: ${p.title}`}
                >
                  {p.title.split(" ").slice(0, 2).join(" ")}
                </button>
              ))}

              {MATRIX_SKILLS.map((skillName) => {
                const linked = SKILL_PROJECT_LINKS[skillName] ?? [];
                const isRowHovered = hoveredMatrixRow === skillName;
                return (
                  <React.Fragment key={skillName}>
                    <div
                      onMouseEnter={() => setHoveredMatrixRow(skillName)}
                      onMouseLeave={() => setHoveredMatrixRow(null)}
                      className={`py-2 px-2.5 rounded-lg flex items-center text-[11px] truncate transition-colors ${
                        isRowHovered
                          ? "bg-[var(--bg-2)] text-[#00F5A0] font-bold"
                          : "text-[var(--text-1)]"
                      }`}
                    >
                      {skillName}
                    </div>
                    {projects.map((p) => {
                      const used = linked.includes(p.id);
                      const highlighted = isRowHovered || hoveredMatrixCol === p.id;
                      return (
                        <div
                          key={`${skillName}-${p.id}`}
                          onMouseEnter={() => {
                            setHoveredMatrixRow(skillName);
                            setHoveredMatrixCol(p.id);
                          }}
                          onMouseLeave={() => {
                            setHoveredMatrixRow(null);
                            setHoveredMatrixCol(null);
                          }}
                          className={`h-8 rounded-lg border flex items-center justify-center transition-all ${
                            used
                              ? highlighted
                                ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-bold"
                                : "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                              : highlighted
                              ? "border-[var(--border-strong)] bg-[var(--bg-2)]/60 text-[var(--text-2)]"
                              : "border-[var(--border)]/50 bg-[var(--bg-0)]/55 text-[var(--text-2)]/40"
                          }`}
                        >
                          {used ? "✓" : "·"}
                        </div>
                      );
                    })}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </GlowCard>

      {/* Currently Exploring Roadmap */}
      <GlowCard className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-1)]/90 font-mono text-xs">
          <div className="flex items-center gap-2 text-[var(--text-0)] font-bold">
            <Compass size={15} className="text-[var(--green)]" />
            <span>Currently Exploring · Learning Roadmap</span>
          </div>
          <span className="text-[10px] text-[var(--text-2)]">
            Active Practice &amp; Technical Direction (No Claims of Mastery)
          </span>
        </div>

        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {currentlyExploring.map((topic, idx) => (
            <div
              key={topic.title}
              className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/80 flex flex-col justify-between space-y-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-2)]">
                  <span>TRACK 0{idx + 1}</span>
                  <span className="inline-flex items-center gap-1.5 text-[var(--green)]">
                    <span
                      className={`w-1.5 h-1.5 rounded-full bg-[var(--green)] ${
                        reducedMotion ? "" : "animate-pulse"
                      }`}
                    />
                    Active
                  </span>
                </div>
                <h4 className="font-mono text-xs font-bold text-[var(--text-0)]">
                  {topic.title}
                </h4>
                <p className="text-[11px] text-[var(--text-1)] leading-relaxed">
                  {topic.description}
                </p>
              </div>
              <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between">
                <span className="font-mono text-[10px] text-[var(--text-2)]">Status</span>
                <Badge category="ml" className="text-[10px] px-2 py-0.5">
                  {topic.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </GlowCard>

      {/* Modern AI-Assisted Workflow Banner */}
      <GlowCard className="mt-6">
        <div className="px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-1)]/90 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <div className="flex items-center gap-2 text-[var(--blue)]">
            <Workflow size={14} />
            <span className="font-bold text-[var(--text-0)]">Modern AI-Assisted Workflow</span>
          </div>
          <span className="text-[10px] text-[var(--text-2)]">
            Claude Code &amp; Antigravity · Rapid Prototyping &amp; Verification
          </span>
        </div>

        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {AI_WORKFLOW_STEPS.map((stage, idx) => (
            <div key={stage.step} className="relative flex items-stretch gap-2">
              <div className="flex-1 p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/85 space-y-1">
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-[var(--blue)] font-bold">STAGE {stage.step}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--green)]" />
                </div>
                <h4 className="font-mono text-sm font-bold text-[var(--text-0)]">
                  {stage.title}
                </h4>
                <p className="text-[11px] text-[var(--text-1)] leading-relaxed">
                  {stage.detail}
                </p>
              </div>
              {idx < AI_WORKFLOW_STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden lg:flex items-center justify-center text-[var(--green)]/70"
                >
                  <ArrowRight size={14} />
                </div>
              )}
            </div>
          ))}
        </div>
      </GlowCard>
    </section>
  );
}
