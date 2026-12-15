"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, Database, Sparkles, BarChart2, FolderDown, X, FileText, ShieldCheck } from "lucide-react";
import projects, { Project } from "@/data/projects";
import { Panel } from "@/components/ui/Panel";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { personalInfo } from "@/data/resumeData";
import { Bar } from "@/components/charts/Bar";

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
const TOOL_FILTERS = ["Python", "Pandas", "NumPy", "Power BI", "React", "Recharts", "Seaborn"] as const;

const DATASET_FILENAMES: Record<string, string> = {
  "ola-uber-cancellation": "bookings_dataset.csv",
  "delhi-weather-aqi": "delhi_aqi_hourly.csv",
  "sports-footwear-sales": "footwear_orders.csv",
  "icc-t20-world-cup-2024": "t20_deliveries.csv",
};

export function Projects({
  selectedToolFilter,
  onClearToolFilter,
  onSelectToolFilter,
  onOpenCaseStudy,
  onOpenPlayground,
  onOpenResume,
  onOpenAtsScore,
}: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory = activeCategory === "All" || project.category === activeCategory;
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
      return matchesCategory && matchesTool && matchesSearch;
    });
  }, [activeCategory, selectedToolFilter, searchQuery]);

  return (
    <section id="projects" className="relative z-10 w-full max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-10">
      {/* Header + Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <span className="font-mono text-xs text-[#34D399] block mb-1.5">
            {"// 02_VERIFIED_PROJECTS"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Data Analytics &amp; Engineering Projects
          </h2>
          <p className="text-sm text-[var(--text-secondary)] mt-1.5 max-w-2xl">
            End-to-end analytical workflows packaged as dataset cards with verified counts, inline evidence charts, and notebook case studies.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            aria-label="Search projects"
            placeholder="Filter by title or stack..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-8 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] font-mono text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#22D3EE]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <X size={13} />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Bar + Tool Filter Pills */}
      <div className="flex flex-col gap-3 pb-6 mb-8 border-b border-[var(--border-subtle)]">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => (
            <Chip
              key={cat}
              active={activeCategory === cat}
              layoutId="project-category-pill"
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </Chip>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
          <span className="text-[var(--text-muted)] mr-1">TOOL FILTER:</span>
          {TOOL_FILTERS.map((tool) => {
            const isSelected = selectedToolFilter?.toLowerCase() === tool.toLowerCase();
            return (
              <Chip
                key={tool}
                tone={isSelected ? "cyan" : "neutral"}
                bracketed={isSelected}
                onClick={() => onSelectToolFilter(isSelected ? null : tool)}
                className={isSelected ? "border-[#22D3EE] bg-[#22D3EE]/15 text-[#22D3EE]" : ""}
              >
                {tool}
              </Chip>
            );
          })}
          {selectedToolFilter && (
            <button
              type="button"
              onClick={onClearToolFilter}
              className="ml-1 px-2 py-0.5 rounded text-[#FB7185] hover:underline font-mono text-[10px]"
            >
              Reset tool ({selectedToolFilter})
            </button>
          )}
        </div>
      </div>

      {/* Dataset Cards Grid */}
      {filteredProjects.length === 0 ? (
        <Panel title="query_result.log" status="0 MATCHES" statusTone="amber" bodyClassName="p-10 text-center font-mono text-xs text-[var(--text-muted)]">
          No projects match the current filter criteria. Clear filters to view all datasets.
        </Panel>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredProjects.map((project) => {
            const visual = project.caseStudy.visualEvidence?.[0];
            return (
              <motion.div
                key={project.id}
                layout
                className={project.featured ? "lg:col-span-2" : ""}
              >
                <Panel
                  title={DATASET_FILENAMES[project.id] ?? `${project.id}.csv`}
                  status={project.featured ? "★ FLAGSHIP" : project.category.toUpperCase()}
                  statusTone={project.featured ? "emerald" : "cyan"}
                  className={
                    project.featured
                      ? "border-[#22D3EE]/50 shadow-[0_0_32px_-16px_rgba(34,211,238,0.4)]"
                      : "hover:border-[#22D3EE]/45"
                  }
                  bodyClassName="p-5 sm:p-6 space-y-4"
                >
                  <div className={project.featured ? "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start" : "space-y-4"}>
                    <div className={project.featured ? "lg:col-span-7 space-y-4" : "space-y-4"}>
                      {/* Hero Record Count */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-[#34D399] tabular-nums flex items-center gap-1.5">
                          <Database size={13} />
                          {project.highlightMetric.value}
                        </span>
                        <span className="font-mono text-[10px] text-[var(--text-muted)]">
                          {project.highlightMetric.label}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-xl font-bold text-[var(--text-primary)] tracking-tight">
                          {project.title}
                        </h3>
                        <p className="font-mono text-xs text-[var(--text-muted)] mt-1">
                          {project.subtitle}
                        </p>
                      </div>

                      {/* Labelled Problem / Method / Finding Rows */}
                      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-3.5 space-y-2.5 text-xs">
                        <div className="flex items-start gap-2">
                          <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#FB7185]/15 text-[#FB7185] border border-[#FB7185]/30 shrink-0 font-semibold">
                            PROBLEM
                          </span>
                          <span className="text-[var(--text-secondary)] leading-snug">
                            {project.problemSummary}
                          </span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#22D3EE]/15 text-[#22D3EE] border border-[#22D3EE]/30 shrink-0 font-semibold">
                            METHOD
                          </span>
                          <span className="text-[var(--text-secondary)] leading-snug">
                            {project.methodSummary}
                          </span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#34D399]/15 text-[#34D399] border border-[#34D399]/30 shrink-0 font-semibold">
                            FINDING
                          </span>
                          <span className="text-[#34D399] font-medium leading-snug">
                            {project.findingSummary}
                          </span>
                        </div>
                      </div>

                      {/* Tools & Artifact Pills */}
                      <div className="flex flex-wrap items-center gap-1.5">
                        {project.toolsSummary.map((tool) => (
                          <Chip
                            key={tool}
                            tone={selectedToolFilter?.toLowerCase() === tool.toLowerCase() ? "cyan" : "neutral"}
                            onClick={() => onSelectToolFilter(tool)}
                            className="text-[10px] px-2 py-0.5"
                          >
                            {tool}
                          </Chip>
                        ))}
                        {project.downloads && project.downloads.length > 0 && (
                          <Chip tone="violet" className="text-[10px] px-2 py-0.5">
                            <FolderDown size={10} />
                            {project.downloads.length} Artifacts (.ipynb, .pbix, .csv)
                          </Chip>
                        )}
                      </div>

                      {/* Card Actions */}
                      <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => onOpenCaseStudy(project)}
                        >
                          <Sparkles size={13} />
                          Explore Case Study
                        </Button>

                        {project.github && (
                          <Button
                            variant="ghost"
                            size="sm"
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`GitHub repository for ${project.title}`}
                          >
                            <GithubIcon size={13} />
                            GitHub
                          </Button>
                        )}

                        {project.demo === "#playground" && (
                          <Button
                            variant="terminal"
                            size="sm"
                            onClick={onOpenPlayground}
                          >
                            <BarChart2 size={13} />
                            Data Lab
                          </Button>
                        )}
                      </div>
                    </div>

                    {/* Mini Inline Recharts Preview */}
                    {visual && (
                      <div className={project.featured ? "lg:col-span-5" : ""}>
                        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)]/80 p-3 space-y-2">
                          <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)]">
                            <span className="truncate font-semibold text-[var(--text-secondary)]">
                              {visual.title}
                            </span>
                            <span className="text-[#22D3EE] shrink-0">VERIFIED</span>
                          </div>
                          <Bar
                            data={visual.data.map((d, idx) => ({
                              label: d.label.split(" ")[0],
                              value: d.value,
                              color:
                                idx === 0
                                  ? "#34D399"
                                  : idx === 1
                                  ? "#FB7185"
                                  : idx === 2
                                  ? "#FBBF24"
                                  : "#22D3EE",
                            }))}
                            primaryLabel={visual.title}
                            height={project.featured ? 210 : 165}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </Panel>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Recruiter Action Bar */}
      <Panel
        title="recruiter_cta.sh"
        status="READY"
        statusTone="emerald"
        className="mt-10"
        bodyClassName="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h3 className="font-mono text-base sm:text-lg font-bold text-[var(--text-primary)]">
            Interested in my work?
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
            Actively seeking opportunities in data analytics, analytics engineering, AI/ML, and software engineering.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Button variant="ghost" size="sm" onClick={onOpenAtsScore}>
            <ShieldCheck size={13} className="text-[#34D399]" />
            ATS Score (94%)
          </Button>
          <Button variant="primary" size="sm" onClick={onOpenResume}>
            <FileText size={13} />
            View Resume
          </Button>
          <Button
            variant="ghost"
            size="sm"
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            <LinkedinIcon size={13} />
            LinkedIn
          </Button>
        </div>
      </Panel>
    </section>
  );
}
