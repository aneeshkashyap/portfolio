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
  Network,
  ArrowRight,
  Workflow,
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
import { useReducedMotionSafe } from "@/lib/hooks";

interface StackProps {
  onOpenProject: (project: Project) => void;
}

interface GraphNode {
  id: string;
  label: string;
  x: number;
  y: number;
  group: "data" | "ml" | "web";
}

const GRAPH_NODES: GraphNode[] = [
  { id: "Python", label: "Python", x: 145, y: 120, group: "data" },
  { id: "Pandas", label: "Pandas", x: 245, y: 78, group: "data" },
  { id: "NumPy", label: "NumPy", x: 245, y: 162, group: "data" },
  { id: "Exploratory Data Analysis (EDA)", label: "EDA", x: 65, y: 65, group: "data" },
  { id: "Statistical Analysis", label: "Statistics", x: 65, y: 175, group: "ml" },
  { id: "Feature Engineering", label: "Features", x: 350, y: 46, group: "ml" },
  { id: "Power BI", label: "Power BI", x: 355, y: 120, group: "data" },
  { id: "Matplotlib & Seaborn", label: "Seaborn", x: 350, y: 194, group: "data" },
  { id: "React", label: "React", x: 145, y: 230, group: "web" },
  { id: "Next.js", label: "Next.js", x: 245, y: 230, group: "web" },
  { id: "Recharts", label: "Recharts", x: 350, y: 238, group: "ml" },
];

const GRAPH_EDGES: Array<[string, string]> = [
  ["Python", "Pandas"],
  ["Python", "NumPy"],
  ["Python", "Exploratory Data Analysis (EDA)"],
  ["Python", "Statistical Analysis"],
  ["Python", "Feature Engineering"],
  ["Pandas", "NumPy"],
  ["Pandas", "Feature Engineering"],
  ["Pandas", "Power BI"],
  ["Pandas", "Matplotlib & Seaborn"],
  ["NumPy", "Matplotlib & Seaborn"],
  ["Exploratory Data Analysis (EDA)", "Statistical Analysis"],
  ["Exploratory Data Analysis (EDA)", "Power BI"],
  ["Python", "React"],
  ["React", "Next.js"],
  ["Next.js", "Recharts"],
  ["Pandas", "Recharts"],
];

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
      return <Binary size={15} className="text-[var(--cyan)]" />;
    case "BarChart3":
      return <BarChart3 size={15} className="text-[var(--green)]" />;
    case "BrainCircuit":
      return <BrainCircuit size={15} className="text-[var(--blue)]" />;
    case "Code2":
      return <Code2 size={15} className="text-[var(--warn)]" />;
    case "Layout":
      return <Layout size={15} className="text-[var(--blue)]" />;
    case "Sparkles":
      return <Sparkles size={15} className="text-[var(--cyan)]" />;
    case "Bot":
      return <Bot size={15} className="text-[var(--green)]" />;
    default:
      return <Cpu size={15} className="text-[var(--cyan)]" />;
  }
}

function getLevelBadge(level: SkillItem["level"]): BadgeCategory {
  if (level === "Core") return "data";
  if (level === "Project Tested") return "ml";
  return "warn";
}

export function Stack({ onOpenProject }: StackProps) {
  const reducedMotion = useReducedMotionSafe();
  const [selectedCatIdx, setSelectedCatIdx] = useState(0);
  const [activeSkillName, setActiveSkillName] = useState<string>(
    skillCategories[0]?.skills[0]?.name ?? ""
  );
  const [hoveredGraphNode, setHoveredGraphNode] = useState<string | null>(null);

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

  const connectedToHovered = useMemo(() => {
    if (!hoveredGraphNode) return new Set<string>();
    const set = new Set<string>([hoveredGraphNode]);
    for (const [a, b] of GRAPH_EDGES) {
      if (a === hoveredGraphNode) set.add(b);
      if (b === hoveredGraphNode) set.add(a);
    }
    return set;
  }, [hoveredGraphNode]);

  const handleSelectGraphNode = (nodeId: string) => {
    for (let i = 0; i < skillCategories.length; i++) {
      const found = skillCategories[i].skills.find((s) => s.name === nodeId);
      if (found) {
        setSelectedCatIdx(i);
        setActiveSkillName(found.name);
        return;
      }
    }
  };

  return (
    <section
      id="skills"
      className="relative z-10 w-full max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-10"
    >
      {/* Header */}
      <motion.div
        initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: reducedMotion ? 0 : 0.45 }}
        className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-4"
      >
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[var(--green)] block mb-1.5">
            {"// 04 TECHNICAL STACK"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-0)]">
            Technical Stack &amp; Evidence
          </h2>
          <p className="text-sm text-[var(--text-1)] mt-1.5 max-w-2xl">
            Competencies mapped directly to project evidence and verified repositories. No arbitrary percentage bars—every skill card documents how it was applied.
          </p>
        </div>

        <Badge category="data">
          <CheckCircle2 size={12} className="text-[var(--green)]" />
          Evidence-Backed Competency
        </Badge>
      </motion.div>

      {/* Main Split: Left Vertical Category Tabs + Right Skill Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Vertical Category Tabs */}
        <div
          role="tablist"
          aria-label="Technical skill categories"
          className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2"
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
                className={`relative flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-left transition-colors ${
                  active
                    ? "border-[var(--green)]/60 bg-[var(--bg-1)] text-[var(--text-0)]"
                    : "border-[var(--border)] bg-[var(--bg-1)]/55 text-[var(--text-1)] hover:border-[var(--cyan)]/45 hover:bg-[var(--bg-2)]/65"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="stack-vertical-tab"
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 32 }
                    }
                    className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-signature-gradient"
                  />
                )}
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="p-1.5 rounded-lg bg-[var(--bg-0)] border border-[var(--border)] shrink-0">
                    {getCategoryIcon(cat.iconName)}
                  </span>
                  <span className="font-mono text-xs font-semibold truncate">
                    {cat.category}
                  </span>
                </div>
                <span
                  className={`font-mono text-[11px] tabular-nums px-2 py-0.5 rounded-md border shrink-0 ${
                    active
                      ? "border-[var(--green)]/40 bg-[var(--green)]/12 text-[var(--green)] font-bold"
                      : "border-[var(--border)] bg-[var(--bg-0)] text-[var(--text-2)]"
                  }`}
                >
                  {cat.skills.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Panel: Skill Cards */}
        <div className="lg:col-span-8 space-y-5">
          <GlowCard>
            <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-0)]/80">
              <div className="flex items-center gap-2 min-w-0">
                {getCategoryIcon(currentCategory.iconName)}
                <span className="font-mono text-xs text-[var(--text-0)] font-semibold truncate">
                  {currentCategory.category}
                </span>
              </div>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded border border-[var(--green)]/35 bg-[var(--green)]/10 text-[var(--green)]">
                Evidence-Backed Competency
              </span>
            </div>

            <div className="p-4 sm:p-5 space-y-4">
              <p className="text-xs sm:text-sm text-[var(--text-1)]">
                {currentCategory.description}
              </p>

              {/* Skill Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentCategory.skills.map((skill) => {
                  const isSelected = activeSkill?.name === skill.name;
                  const projectIds = SKILL_PROJECT_LINKS[skill.name] ?? [];
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onClick={() => setActiveSkillName(skill.name)}
                      className={`p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between gap-2.5 ${
                        isSelected
                          ? "border-[var(--green)]/65 bg-[var(--bg-2)]/90 shadow-[0_0_24px_-10px_rgba(16,245,160,0.45)]"
                          : "border-[var(--border)] bg-[var(--bg-0)]/75 hover:border-[var(--cyan)]/45"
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
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--cyan)] block">
                          Evidence-Backed Competency
                        </span>
                        <p className="text-xs text-[var(--text-1)] leading-relaxed">
                          {skill.evidence}
                        </p>
                      </div>

                      {projectIds.length > 0 && (
                        <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between font-mono text-[10px] text-[var(--text-2)] w-full">
                          <span>Verified across projects</span>
                          <span className="text-[var(--green)] tabular-nums">
                            {projectIds.length} linked
                          </span>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Linked Projects Bar for Active Skill */}
              {activeSkill && linkedProjects.length > 0 && (
                <div className="p-3.5 rounded-xl border border-[var(--blue)]/30 bg-[var(--bg-0)]/85 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[var(--text-1)]">
                    Projects applying{" "}
                    <strong className="text-[var(--green)]">{activeSkill.name}</strong>:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {linkedProjects.map((proj) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => onOpenProject(proj)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--green)]/35 bg-[var(--green)]/10 hover:bg-[var(--green)]/20 font-mono text-[11px] text-[var(--green)] transition-colors"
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

          {/* Decorative Skill-Relationship Graph */}
          <GlowCard>
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-0)]/80 font-mono text-xs">
              <div className="flex items-center gap-2 text-[var(--text-0)]">
                <Network size={14} className="text-[var(--blue)]" />
                <span>skill_relationship_graph.svg</span>
              </div>
              <span className="text-[10px] text-[var(--text-2)]">
                Co-usage across portfolio projects (hover or click node)
              </span>
            </div>

            <div className="p-4">
              <svg
                viewBox="0 0 430 270"
                className="w-full h-auto max-h-[250px] overflow-visible"
                role="img"
                aria-label="Interactive graph showing how skills connect across projects"
              >
                {/* Edges */}
                {GRAPH_EDGES.map(([fromId, toId]) => {
                  const a = GRAPH_NODES.find((n) => n.id === fromId);
                  const b = GRAPH_NODES.find((n) => n.id === toId);
                  if (!a || !b) return null;
                  const isHighlighted =
                    hoveredGraphNode !== null &&
                    (fromId === hoveredGraphNode || toId === hoveredGraphNode);
                  const isDimmed = hoveredGraphNode !== null && !isHighlighted;
                  return (
                    <line
                      key={`${fromId}-${toId}`}
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke={isHighlighted ? "#10F5A0" : "#3B82F6"}
                      strokeWidth={isHighlighted ? 2 : 1}
                      strokeOpacity={isDimmed ? 0.12 : isHighlighted ? 0.9 : 0.35}
                      className="transition-all duration-150"
                    />
                  );
                })}

                {/* Nodes */}
                {GRAPH_NODES.map((node) => {
                  const active = hoveredGraphNode === node.id;
                  const connected = connectedToHovered.has(node.id);
                  const dimmed = hoveredGraphNode !== null && !connected;
                  const nodeColor =
                    node.group === "data"
                      ? "#10F5A0"
                      : node.group === "ml"
                      ? "#22D3EE"
                      : "#3B82F6";

                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y})`}
                      onMouseEnter={() => setHoveredGraphNode(node.id)}
                      onMouseLeave={() => setHoveredGraphNode(null)}
                      onClick={() => handleSelectGraphNode(node.id)}
                      className="cursor-pointer"
                      style={{ opacity: dimmed ? 0.3 : 1, transition: "opacity 150ms" }}
                    >
                      <circle
                        r={active ? 19 : 15}
                        fill="var(--bg-0)"
                        stroke={nodeColor}
                        strokeWidth={active || connected ? 2 : 1.25}
                      />
                      <circle r={4} cx={0} cy={-4} fill={nodeColor} />
                      <text
                        y={9}
                        textAnchor="middle"
                        fill="var(--text-0)"
                        className="font-mono text-[8.5px] font-semibold select-none"
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </GlowCard>
        </div>
      </div>

      {/* Currently Exploring Roadmap / Kanban */}
      <GlowCard className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-0)]/80">
          <div className="flex items-center gap-2">
            <Compass size={15} className="text-[var(--green)]" />
            <h3 className="font-mono text-xs sm:text-sm font-bold text-[var(--text-0)]">
              Currently Exploring · Learning Roadmap
            </h3>
          </div>
          <span className="font-mono text-[10px] text-[var(--text-2)]">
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
        <div className="px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-0)]/80 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <div className="flex items-center gap-2 text-[var(--cyan)]">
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
