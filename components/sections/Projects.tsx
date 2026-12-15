"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Sparkles,
  BarChart2,
  FileCode2,
  FileSpreadsheet,
  Database,
  Presentation,
  X,
  FileText,
  ShieldCheck,
} from "lucide-react";
import projects, { Project } from "@/data/projects";
import { GlowCard } from "@/components/ui/GlowCard";
import { Badge, BadgeCategory } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { personalInfo } from "@/data/resumeData";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tooltip } from "@/components/ui/Tooltip";
import { useReducedMotionSafe } from "@/lib/hooks";

interface ProjectsProps {
  selectedToolFilter: string | null;
  onClearToolFilter: () => void;
  onSelectToolFilter: (tool: string | null) => void;
  onOpenCaseStudy: (project: Project) => void;
  onOpenPlayground: () => void;
  onOpenResume: () => void;
  onOpenAtsScore: () => void;
}

const CATEGORIES = ["All", "Data Analytics", "Interactive Dashboard", "Web Engineering"] as const;

function getToolCategory(tool: string): BadgeCategory {
  if (["React", "Next.js", "TypeScript", "Tailwind CSS"].includes(tool)) return "web";
  if (["Recharts", "EDA", "Machine Learning"].includes(tool)) return "ml";
  return "data";
}

function ProjectInlineVisual({ projectId }: { projectId: string }) {
  if (projectId === "ola-uber-cancellation") {
    const items = [
      { label: "Driver", val: 17.9, color: "#00F5A0" },
      { label: "Customer", val: 10.2, color: "#38BDF8" },
      { label: "No Driver", val: 9.8, color: "#2563EB" },
    ];
    return (
      <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-0)]/90 p-3 space-y-2">
        <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-2)]">
          <span>Cancellation Split (37.9% total)</span>
          <span className="text-[var(--green)]">1.75x driver skew</span>
        </div>
        <div className="space-y-1.5 font-mono text-[10px] tabular-nums">
          {items.map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <span className="w-16 text-[var(--text-1)]">{item.label}</span>
              <div className="flex-1 h-2 rounded-full bg-[var(--bg-2)] overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${(item.val / 20) * 100}%`, backgroundColor: item.color }}
                />
              </div>
              <span className="w-10 text-right font-bold" style={{ color: item.color }}>
                {item.val}%
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (projectId === "delhi-weather-aqi") {
    return (
      <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-0)]/90 p-3 space-y-1.5">
        <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-2)]">
          <span>Temp vs PM2.5 Inverse Trend (r = -0.78)</span>
          <span className="text-[#38BDF8]">illustrative</span>
        </div>
        <svg viewBox="0 0 220 56" className="w-full h-14" aria-hidden="true">
          <path
            d="M10 46 L55 36 L100 22 L145 14 L190 18 L210 42"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2"
          />
          <path
            d="M10 10 L55 20 L100 38 L145 46 L190 40 L210 12"
            fill="none"
            stroke="#00F5A0"
            strokeWidth="2"
          />
        </svg>
        <div className="flex justify-between font-mono text-[9px] text-[var(--text-2)]">
          <span className="text-[#00F5A0]">— PM2.5 / AQI</span>
          <span className="text-[#38BDF8]">— Surface Temp</span>
        </div>
      </div>
    );
  }

  if (projectId === "sports-footwear-sales") {
    const shares = [
      { label: "Running", pct: 36, highlight: true },
      { label: "Lifestyle", pct: 30, highlight: false },
      { label: "Training", pct: 18, highlight: false },
      { label: "Basketball", pct: 16, highlight: false },
    ];
    return (
      <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-0)]/90 p-3 space-y-2">
        <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-2)]">
          <span>Category Share ($3.45M Running)</span>
          <span className="text-[var(--green)]">30,000 orders</span>
        </div>
        <div className="grid grid-cols-4 gap-2 items-end h-14 font-mono text-[9px] tabular-nums">
          {shares.map((s) => (
            <div key={s.label} className="flex flex-col items-center justify-end h-full gap-1">
              <div
                style={{ height: `${(s.pct / 36) * 100}%` }}
                className={`w-full rounded-t ${
                  s.highlight ? "bg-[#00F5A0]" : "bg-[#38BDF8]/55"
                }`}
              />
              <span className={s.highlight ? "text-[#00F5A0] font-bold" : "text-[var(--text-2)]"}>
                {s.label} {s.pct}%
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // T20 World Cup
  const phases = [
    { label: "Powerplay", rpo: 6.8, max: false },
    { label: "Middle", rpo: 7.4, max: false },
    { label: "Death", rpo: 9.8, max: true },
  ];
  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-0)]/90 p-3 space-y-2">
      <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-2)]">
        <span>Phase Run-Rate (RPO)</span>
        <span className="text-[var(--green)]">76% PP win corr.</span>
      </div>
      <div className="grid grid-cols-3 gap-2 items-end h-14 font-mono text-[9px] tabular-nums">
        {phases.map((p) => (
          <div key={p.label} className="flex flex-col items-center justify-end h-full gap-1">
            <div
              style={{ height: `${(p.rpo / 10) * 100}%` }}
              className={`w-full rounded-t ${p.max ? "bg-[#00F5A0]" : "bg-[#38BDF8]/55"}`}
            />
            <span className={p.max ? "text-[#00F5A0] font-bold" : "text-[var(--text-2)]"}>
              {p.label} {p.rpo}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function renderGreenMetrics(text: string): React.ReactNode {
  const tokenRegex =
    /(37\.9%|17\.9%|10\.2%|39\.5%|r = -0\.78|74%|\$3\.45M|9\.8 RPO|76%|103,024|52,560|30,000|12,850)/g;
  const parts = text.split(tokenRegex);
  return parts.map((part, idx) =>
    tokenRegex.test(part) ? (
      <span key={idx} className="font-mono font-bold text-[var(--green)] tabular-nums">
        {part}
      </span>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

export function Projects({
  selectedToolFilter,
  onClearToolFilter,
  onSelectToolFilter,
  onOpenCaseStudy,
  onOpenPlayground,
  onOpenResume,
  onOpenAtsScore,
}: ProjectsProps) {
  const reducedMotion = useReducedMotionSafe();
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [tiltCard, setTiltCard] = useState<{ id: string; rx: number; ry: number } | null>(null);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCat = activeCategory === "All" || project.category === activeCategory;
      const matchesTool =
        !selectedToolFilter ||
        project.toolsSummary.some((t) => t.toLowerCase() === selectedToolFilter.toLowerCase()) ||
        project.tags.some((t) => t.toLowerCase().includes(selectedToolFilter.toLowerCase()));
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesTool && matchesSearch;
    });
  }, [activeCategory, selectedToolFilter, searchQuery]);

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>, id: string) => {
    if (reducedMotion) return;
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTiltCard({ id, rx: (0.5 - py) * 4, ry: (px - 0.5) * 4 });
  };

  return (
    <section
      id="projects"
      className="relative z-10 w-full max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-10"
    >
      <SectionHeader
        index="02"
        label="PROJECTS"
        title="Data Analytics & Engineering Projects"
        subtitle="Mini-dashboard notebook cells encapsulating verified exploratory workflows, inline visuals, and downloadable artifacts."
        rightSlot={
          <div className="relative w-full md:w-72">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-2)]" />
            <input
              type="text"
              aria-label="Search projects"
              placeholder="Query projects or tools..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-8 py-2 rounded-xl border border-[var(--border)] bg-[var(--bg-1)] font-mono text-xs text-[var(--text-0)] placeholder:text-[var(--text-2)] focus:outline-none focus:border-[var(--blue)]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear project search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-2)] hover:text-[var(--text-0)]"
              >
                <X size={13} />
              </button>
            )}
          </div>
        }
      />

      {/* SQL Query Toggle Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-7 border-b border-[var(--border)]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-[var(--blue)] hidden sm:inline">
            WHERE category =
          </span>
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl border border-[var(--border)] bg-[var(--bg-1)]">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-3 py-1.5 rounded-lg font-mono text-xs transition-colors ${
                    active ? "text-[#030712] font-bold" : "text-[var(--text-1)] hover:text-[var(--text-0)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-query-tab"
                      transition={
                        reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }
                      }
                      className="absolute inset-0 rounded-lg bg-signature-gradient"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {selectedToolFilter && (
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="text-[var(--text-2)]">AND tool =</span>
            <Badge category="data">{selectedToolFilter}</Badge>
            <button
              type="button"
              onClick={onClearToolFilter}
              className="text-[var(--blue)] hover:text-[var(--green)] hover:underline text-[11px]"
            >
              Clear
            </button>
          </div>
        )}
      </div>

      {/* Jupyter Notebook Cells */}
      <div className="space-y-6">
        {filteredProjects.map((project, idx) => {
          const isTilted = tiltCard?.id === project.id;
          return (
            <motion.div
              key={project.id}
              layout
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
              data-cursor="project"
              onMouseMove={(e) => handleCardMove(e, project.id)}
              onMouseLeave={() => setTiltCard(null)}
              style={
                isTilted && !reducedMotion
                  ? {
                      transform: `perspective(1200px) rotateX(${tiltCard.rx.toFixed(2)}deg) rotateY(${tiltCard.ry.toFixed(2)}deg)`,
                      transition: "transform 120ms ease-out",
                    }
                  : {
                      transform: "perspective(1200px) rotateX(0deg) rotateY(0deg)",
                      transition: "transform 250ms ease-out",
                    }
              }
            >
              <GlowCard className={project.featured ? "shadow-[0_0_32px_-8px_rgba(0,245,160,0.28)]" : undefined}>
                <div className="flex flex-col sm:flex-row">
                  {/* Jupyter Left Gutter */}
                  <div className="sm:w-20 shrink-0 px-4 py-3 sm:py-5 border-b sm:border-b-0 sm:border-r border-[var(--border)] bg-[var(--bg-0)]/85 font-mono text-xs text-[var(--green)] font-bold flex sm:flex-col items-center sm:items-start justify-between sm:justify-start gap-2">
                    <span>In [{idx + 1}]:</span>
                    <span className="text-[10px] text-[var(--text-2)] font-normal">
                      {project.category}
                    </span>
                  </div>

                  {/* Notebook Cell Output */}
                  <div className="flex-1 p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                    <div className="lg:col-span-7 space-y-4">
                      <div className="flex flex-wrap items-center gap-2">
                        {project.featured && (
                          <span className="px-2.5 py-0.5 rounded-full bg-signature-gradient text-[#030712] font-mono text-[10px] font-bold tracking-wider">
                            FLAGSHIP
                          </span>
                        )}
                        <Badge category="data">{project.highlightMetric.value}</Badge>
                        {project.id === "ola-uber-cancellation" && (
                          <span className="font-mono text-[11px] text-[var(--green)] font-bold">
                            <CountUp end={103024} suffix=" bookings" />
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-0)] tracking-tight">
                          {project.title}
                        </h3>
                        <p className="font-mono text-xs text-[var(--text-2)] mt-1">
                          {project.subtitle}
                        </p>
                      </div>

                      {/* PROBLEM / METHOD / KEY FINDING */}
                      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/75 p-3.5 space-y-2.5 text-xs">
                        <div className="flex items-start gap-2 pl-2.5 border-l-2 border-[#2563EB]">
                          <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#2563EB]/20 text-[#38BDF8] border border-[#2563EB]/40 shrink-0 font-bold">
                            PROBLEM
                          </span>
                          <span className="text-[var(--text-1)] leading-snug">
                            {renderGreenMetrics(project.problemSummary)}
                          </span>
                        </div>
                        <div className="flex items-start gap-2 pl-2.5 border-l-2 border-[#38BDF8]">
                          <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#38BDF8]/15 text-[#38BDF8] border border-[#38BDF8]/30 shrink-0 font-bold">
                            METHOD
                          </span>
                          <span className="text-[var(--text-1)] leading-snug">
                            {renderGreenMetrics(project.methodSummary)}
                          </span>
                        </div>
                        <div className="flex items-start gap-2 pl-2.5 border-l-2 border-[#00F5A0]">
                          <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#00F5A0]/15 text-[#00F5A0] border border-[#00F5A0]/30 shrink-0 font-bold">
                            KEY FINDING
                          </span>
                          <span className="text-[var(--text-0)] leading-snug">
                            {renderGreenMetrics(project.findingSummary)}
                          </span>
                        </div>
                      </div>

                      {/* Artifact Chips + Tool Badges */}
                      <div className="flex flex-wrap items-center gap-1.5">
                        {project.downloads?.map((dl) => (
                          <a
                            key={dl.filename}
                            href={dl.path}
                            download={dl.filename}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-[var(--border)] bg-[var(--bg-0)] font-mono text-[10px] text-[var(--text-1)] hover:border-[var(--green)]/50 hover:text-[var(--green)] transition-colors"
                          >
                            {dl.type === "notebook" && <FileCode2 size={11} className="text-[#10B981]" />}
                            {dl.type === "powerbi" && <FileSpreadsheet size={11} className="text-[#38BDF8]" />}
                            {dl.type === "dataset" && <Database size={11} className="text-[#00F5A0]" />}
                            {dl.type === "presentation" && <Presentation size={11} className="text-[#2563EB]" />}
                            <span>{dl.filename}</span>
                          </a>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {project.toolsSummary.map((tool) => (
                          <button
                            key={tool}
                            type="button"
                            onClick={() => onSelectToolFilter(tool)}
                          >
                            <Badge category={getToolCategory(tool)}>{tool}</Badge>
                          </button>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        <Button
                          variant="primary"
                          size="sm"
                          showArrow
                          onClick={() => onOpenCaseStudy(project)}
                        >
                          <Sparkles size={13} />
                          Explore Case Study
                        </Button>

                        {project.github && (
                          <Tooltip content="Open repository on GitHub">
                            <Button
                              variant="secondary"
                              size="sm"
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`GitHub repository for ${project.title}`}
                            >
                              <GithubIcon size={13} />
                              GitHub
                            </Button>
                          </Tooltip>
                        )}

                        {project.demo === "#playground" && (
                          <Button variant="command" size="sm" onClick={onOpenPlayground}>
                            <BarChart2 size={13} />
                            open_data_lab
                          </Button>
                        )}
                      </div>
                    </div>

                    {/* Right: Inline Verified Mini-Chart */}
                    <div className="lg:col-span-5">
                      <ProjectInlineVisual projectId={project.id} />
                    </div>
                  </div>
                </div>
              </GlowCard>
            </motion.div>
          );
        })}
      </div>

      {/* Post-Projects Recruiter Bar */}
      <GlowCard className="mt-8">
        <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-mono text-base font-bold text-[var(--text-0)]">
              Interested in my work?
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-1)] mt-1">
              Actively seeking internship opportunities in data analytics, analytics engineering, AI/ML, and software engineering.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Button variant="secondary" size="sm" onClick={onOpenAtsScore}>
              <ShieldCheck size={13} className="text-[var(--green)]" />
              ATS Score (94%)
            </Button>
            <Button variant="primary" size="sm" onClick={onOpenResume}>
              <FileText size={13} />
              View Resume
            </Button>
            <Button
              variant="ghost"
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <LinkedinIcon size={13} />
              LinkedIn
            </Button>
          </div>
        </div>
      </GlowCard>
    </section>
  );
}
