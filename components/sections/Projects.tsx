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
  ExternalLink,
  Shield,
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
import { Bar } from "@/components/charts/Bar";
import { Line } from "@/components/charts/Line";
import { ProjectArchitectureExplorer } from "@/components/sections/ProjectArchitectureExplorer";
import { GitHubActivity } from "@/components/sections/GitHubActivity";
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

const CATEGORIES = ["All", "Software Engineering", "Data Analytics", "AI/ML"] as const;

function matchesProjectCategory(project: Project, category: string): boolean {
  if (category === "All") return true;
  if (category === "Data Analytics") {
    return (
      project.category === "Data Analytics" ||
      project.tags.some((t) =>
        ["EDA", "Pandas", "Statistical Analysis", "Data Analytics"].includes(t)
      )
    );
  }
  if (category === "Software Engineering") {
    return (
      project.category === "Interactive Dashboard" ||
      project.category === "Web Engineering" ||
      project.toolsSummary.some((t) => ["React", "TypeScript", "Next.js"].includes(t))
    );
  }
  if (category === "AI/ML") {
    return (
      project.category === "Machine Learning" ||
      project.tags.some((t) =>
        ["Machine Learning", "ML", "NLP", "AI", "GenAI", "Scikit-learn"].includes(t)
      )
    );
  }
  return project.category === category;
}

function getToolCategory(tool: string): BadgeCategory {
  if (["React", "Next.js", "TypeScript", "Tailwind CSS"].includes(tool)) return "web";
  if (["Recharts", "EDA", "Machine Learning"].includes(tool)) return "ml";
  return "data";
}

function ProjectInlineVisual({ projectId }: { projectId: string }) {
  if (projectId === "ola-uber-cancellation") {
    return (
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-0)] p-4 space-y-2">
        <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-2)]">
          <span>Cancellation Split (37.9% total)</span>
          <span className="text-[var(--accent)] font-semibold">1.75x driver skew</span>
        </div>
        <Bar
          data={[
            { label: "Driver", value: 17.9, color: "var(--accent)" },
            { label: "Customer", value: 10.2, color: "var(--series-muted)" },
            { label: "No Driver", value: 9.8, color: "var(--series-soft)" },
          ]}
          primaryLabel="Share %"
          unitSuffix="%"
          horizontal
          height={165}
        />
      </div>
    );
  }

  if (projectId === "delhi-weather-aqi") {
    return (
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-0)] p-4 space-y-1.5">
        <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-2)]">
          <span>Temp vs PM2.5 Trend (r = -0.78)</span>
          <span>illustrative</span>
        </div>
        <Line
          data={[
            { label: "Jan", value: 280, secondary: 13 },
            { label: "Mar", value: 140, secondary: 24 },
            { label: "May", value: 95, secondary: 36 },
            { label: "Jul", value: 55, secondary: 32 },
            { label: "Oct", value: 185, secondary: 26 },
            { label: "Nov", value: 340, secondary: 19 },
            { label: "Dec", value: 310, secondary: 14 },
          ]}
          primaryLabel="PM2.5"
          secondaryLabel="Temp °C"
          primaryColor="var(--accent)"
          secondaryColor="var(--series-muted)"
          height={165}
        />
      </div>
    );
  }

  if (projectId === "sports-footwear-sales") {
    return (
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-0)] p-4 space-y-2">
        <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-2)]">
          <span>Category Share ($3.45M Running)</span>
          <span className="text-[var(--accent)] font-semibold">30,000 orders</span>
        </div>
        <Bar
          data={[
            { label: "Running", value: 36, color: "var(--accent)" },
            { label: "Lifestyle", value: 30, color: "var(--series-muted)" },
            { label: "Training", value: 18, color: "var(--series-soft)" },
            { label: "Basketball", value: 16, color: "var(--series-soft)" },
          ]}
          primaryLabel="Share %"
          unitSuffix="%"
          height={165}
        />
      </div>
    );
  }

  if (projectId === "pekka-guard") {
    const stages = [
      { n: "01", label: "Role Policy" },
      { n: "02", label: "Injection Detect" },
      { n: "03", label: "PII Masking" },
      { n: "04", label: "Quarantine" },
      { n: "05", label: "Risk Score" },
    ];
    return (
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-0)] p-4 space-y-3">
        <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-2)]">
          <span className="inline-flex items-center gap-1.5 text-[var(--accent)] font-semibold">
            <Shield size={11} />
            5-Stage Pre-Execution Proxy
          </span>
          <span>0–100 score</span>
        </div>
        <div className="grid grid-cols-5 gap-1.5 font-mono text-[9px]">
          {stages.map((st) => (
            <div
              key={st.n}
              className="p-2 rounded-lg border border-[var(--border)] bg-[var(--bg-1)] text-center"
            >
              <span className="text-[var(--accent)] block">{st.n}</span>
              <span className="text-[var(--text-0)] block mt-0.5 leading-tight">
                {st.label}
              </span>
            </div>
          ))}
        </div>
        <div className="pt-1 font-mono text-[10px] text-[var(--text-2)] flex items-center justify-between">
          <span>FastAPI · LangGraph · Ollama</span>
          <span className="text-[var(--text-1)]">24-hr sprint</span>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-0)] p-4 space-y-2">
      <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-2)]">
        <span>Phase Run-Rate (RPO)</span>
        <span className="text-[var(--accent)] font-semibold">76% PP win corr.</span>
      </div>
      <Bar
        data={[
          { label: "Powerplay", value: 6.8, color: "var(--series-soft)" },
          { label: "Middle", value: 7.4, color: "var(--series-muted)" },
          { label: "Death", value: 9.8, color: "var(--accent)" },
        ]}
        primaryLabel="Run Rate"
        unitSuffix="RPO"
        height={165}
      />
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

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCat = matchesProjectCategory(project, activeCategory);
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

  return (
    <section
      id="projects"
      className="relative z-10 w-full py-16 px-4 sm:px-6 lg:px-8 xl:pl-8 xl:pr-16 2xl:pl-10 2xl:pr-20"
    >
      <SectionHeader
        index="02"
        label="PROJECTS"
        title="Selected Work"
        subtitle="Bento-grid case studies across software engineering, exploratory data analysis, and interactive dashboards with downloadable artifacts."
        rightSlot={
          <div className="relative w-full md:w-72">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-2)]" />
            <input
              type="text"
              aria-label="Search projects"
              placeholder="Search projects or tools..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-8 py-2 rounded-xl border border-[var(--border)] bg-[var(--bg-1)] font-mono text-xs text-[var(--text-0)] placeholder:text-[var(--text-2)] focus:outline-none focus:border-[var(--accent)]"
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

      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-7 border-b border-[var(--border)]">
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl border border-[var(--border)] bg-[var(--bg-1)]">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative px-3 py-1.5 rounded-lg font-mono text-xs transition-colors ${
                  active ? "text-[var(--on-accent)] font-bold" : "text-[var(--text-1)] hover:text-[var(--text-0)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-query-tab"
                    transition={
                      reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-lg bg-[var(--accent)]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {selectedToolFilter && (
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="text-[var(--text-2)]">Filtered by:</span>
            <Badge category="data">{selectedToolFilter}</Badge>
            <button
              type="button"
              onClick={onClearToolFilter}
              className="text-[var(--accent)] hover:underline text-[11px]"
            >
              Clear
            </button>
          </div>
        )}
      </div>

      {/* Bento Grid */}
      {filteredProjects.length === 0 ? (
        <GlowCard>
          <div className="p-8 text-center space-y-3">
            <h3 className="font-heading text-lg font-semibold text-[var(--text-0)]">
              {activeCategory === "AI/ML"
                ? "AI/ML Work Lives in Experience & Verified Credentials"
                : "No projects match the current filter"}
            </h3>
            <p className="text-sm text-[var(--text-1)] max-w-xl mx-auto">
              {activeCategory === "AI/ML"
                ? "My verified Machine Learning pipelines (Customer Churn Prediction, Sales Forecasting, and Semantic Support Bot) were completed during my Machine Learning Internship at Future Interns, alongside my Tata GenAI Data Analytics simulation."
                : "Try clearing the active search query or switching back to All projects."}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
              {activeCategory === "AI/ML" && (
                <>
                  <Button variant="primary" size="sm" href="/experience">
                    View ML Internship
                  </Button>
                  <Button variant="secondary" size="sm" href="/certificates">
                    View GenAI Credentials
                  </Button>
                </>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setActiveCategory("All");
                  setSearchQuery("");
                  onClearToolFilter();
                }}
              >
                Show All Projects
              </Button>
            </div>
          </div>
        </GlowCard>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
          {filteredProjects.map((project) => {
            const isFeatured = Boolean(project.featured && activeCategory === "All" && !searchQuery && !selectedToolFilter);
            return (
              <motion.div
                key={project.id}
                layout
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: reducedMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={isFeatured ? "lg:col-span-2 flex" : "flex"}
              >
                <GlowCard className="w-full h-full transition-transform duration-200 hover:-translate-y-0.5">
                  <div
                    className={`h-full p-5 sm:p-6 ${
                      isFeatured
                        ? "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                        : "flex flex-col gap-5"
                    }`}
                  >
                    <div className={isFeatured ? "lg:col-span-7 flex flex-col gap-4 h-full" : "flex flex-col gap-4 flex-1"}>
                      <div className="flex flex-wrap items-center gap-2">
                        {project.featured && (
                          <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent)] text-[var(--on-accent)] font-mono text-[10px] font-bold tracking-wider">
                            FEATURED
                          </span>
                        )}
                        <Badge category="data">{project.highlightMetric.value}</Badge>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-2)]">
                          {project.category}
                        </span>
                        {project.id === "ola-uber-cancellation" && (
                          <span className="font-mono text-[11px] text-[var(--accent)] font-semibold ml-auto">
                            <CountUp end={103024} suffix=" bookings" />
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="font-heading text-xl sm:text-2xl font-bold text-[var(--text-0)] tracking-tight">
                          {project.title}
                        </h3>
                        <p className="font-mono text-xs text-[var(--text-2)] mt-1">
                          {project.subtitle}
                        </p>
                      </div>

                      {/* Clean Editorial Rows */}
                      <div className="space-y-2.5 text-xs sm:text-sm">
                        <div className="pl-3 border-l border-[var(--border-strong)] space-y-0.5">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-2)] block">
                            Problem
                          </span>
                          <span className="text-[var(--text-1)] leading-relaxed block">
                            {renderGreenMetrics(project.problemSummary)}
                          </span>
                        </div>
                        <div className="pl-3 border-l border-[var(--border-strong)] space-y-0.5">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-2)] block">
                            Contribution &amp; Method
                          </span>
                          <span className="text-[var(--text-1)] leading-relaxed block">
                            {renderGreenMetrics(project.methodSummary)}
                          </span>
                        </div>
                        <div className="pl-3 border-l-2 border-[var(--accent)] space-y-0.5">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)] font-semibold block">
                            Result
                          </span>
                          <span className="text-[var(--text-0)] leading-relaxed block">
                            {renderGreenMetrics(project.findingSummary)}
                          </span>
                        </div>
                      </div>

                      {!isFeatured && (
                        <div className="mt-1">
                          <ProjectInlineVisual projectId={project.id} />
                        </div>
                      )}

                      {/* Artifact Chips + Tool Badges */}
                      <div className="flex flex-wrap items-center gap-1.5 mt-auto pt-1">
                        {project.downloads?.slice(0, isFeatured ? 4 : 2).map((dl) => (
                          <a
                            key={dl.filename}
                            href={dl.path}
                            download={dl.filename}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-[var(--border)] bg-[var(--bg-0)] font-mono text-[10px] text-[var(--text-1)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] transition-colors"
                          >
                            {dl.type === "notebook" && <FileCode2 size={11} className="text-[var(--text-2)]" />}
                            {dl.type === "powerbi" && <FileSpreadsheet size={11} className="text-[var(--text-2)]" />}
                            {dl.type === "dataset" && <Database size={11} className="text-[var(--accent)]" />}
                            {dl.type === "presentation" && <Presentation size={11} className="text-[var(--text-2)]" />}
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

                      <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[var(--border)]">
                        <Button
                          variant="primary"
                          size="sm"
                          showArrow
                          onClick={() => onOpenCaseStudy(project)}
                        >
                          <Sparkles size={13} />
                          Case Study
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

                        {project.demo && project.demo.startsWith("http") && (
                          <Button
                            variant="secondary"
                            size="sm"
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Live demo for ${project.title}`}
                          >
                            <ExternalLink size={13} />
                            Live Demo
                          </Button>
                        )}

                        {project.demo === "#playground" && (
                          <Button variant="ghost" size="sm" onClick={onOpenPlayground}>
                            <BarChart2 size={13} />
                            Data Lab
                          </Button>
                        )}
                      </div>
                    </div>

                    {isFeatured && (
                      <div className="lg:col-span-5 lg:pt-8">
                        <ProjectInlineVisual projectId={project.id} />
                      </div>
                    )}
                  </div>
                </GlowCard>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Interactive Project Architecture Explorer */}
      <ProjectArchitectureExplorer />

      {/* Live Public GitHub Repositories */}
      <GitHubActivity />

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
