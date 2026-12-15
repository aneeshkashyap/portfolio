"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Copy, Check, ExternalLink, BarChart2, FolderDown, Download, ShieldCheck } from "lucide-react";
import { Project } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";
import { Panel } from "@/components/ui/Panel";
import { useToast } from "@/components/ui/Toast";
import { Bar } from "@/components/charts/Bar";
import { GithubIcon } from "@/components/Icons";
import { useReducedMotionSafe } from "@/lib/hooks";

interface ProjectNotebookModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenPlayground?: () => void;
}

export function ProjectNotebookModal({
  project,
  onClose,
  onOpenPlayground,
}: ProjectNotebookModalProps) {
  const { pushToast } = useToast();
  const reducedMotion = useReducedMotionSafe();
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  const handleCopySnippet = (current: Project) => {
    const snippet = `# ${current.title}\ndataset = "${current.caseStudy.datasetStats.records}"\nsteps = ${JSON.stringify(
      current.caseStudy.edaMethodology,
      null,
      2
    )}`;
    navigator.clipboard.writeText(snippet);
    setCopiedSnippet(true);
    pushToast("copied analysis snippet to clipboard", "success");
    window.setTimeout(() => setCopiedSnippet(false), 2000);
  };

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-drawer-title"
          className="fixed inset-0 z-50 flex justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={reducedMotion ? { opacity: 0 } : { x: "100%" }}
            animate={reducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: reducedMotion ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-3xl h-full bg-[var(--bg-1)] border-l border-[var(--border)] shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Drawer Header */}
            <div className="p-4 sm:p-6 border-b border-[var(--border)] bg-[var(--bg-0)] space-y-3 shrink-0">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {project.featured && <Badge category="warn">FLAGSHIP</Badge>}
                    <Badge category="web">{project.category}</Badge>
                    <Badge category="data">{project.highlightMetric.value}</Badge>
                  </div>
                  <h3
                    id="case-study-drawer-title"
                    className="text-lg sm:text-2xl font-bold text-[var(--text-0)]"
                  >
                    {project.title}
                  </h3>
                  <p className="font-mono text-xs text-[var(--text-2)]">{project.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study drawer"
                  className="p-2 rounded-lg border border-[var(--border)] bg-[var(--bg-1)] text-[var(--text-2)] hover:text-[var(--text-0)]"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-1)] font-mono text-xs text-[var(--text-0)] hover:border-[var(--green)]"
                  >
                    <GithubIcon size={13} />
                    GitHub
                    <ExternalLink size={11} />
                  </a>
                )}
                {onOpenPlayground && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenPlayground();
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--green)]/40 bg-[var(--green)]/15 font-mono text-xs font-semibold text-[var(--green)]"
                  >
                    <BarChart2 size={13} />
                    Open in Data Lab
                  </button>
                )}
                {project.downloads && (
                  <span className="ml-auto hidden sm:inline-flex items-center gap-1 font-mono text-[11px] text-[var(--green)]">
                    <ShieldCheck size={13} />
                    {project.downloads.length} Artifacts
                  </span>
                )}
              </div>
            </div>

            {/* Scrollable Notebook Cells */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              <Panel title="cell_01_problem.md" status="[1] PROBLEM" statusTone="amber" bodyClassName="p-4">
                <p className="text-xs sm:text-sm text-[var(--text-1)] leading-relaxed">
                  {project.caseStudy.problemDescription ?? project.caseStudy.problemStatement}
                </p>
              </Panel>

              <Panel title="cell_02_data_audit.sql" status="[2] DATA AUDIT" statusTone="cyan" bodyClassName="p-4 space-y-3">
                <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                  <div className="p-2.5 rounded-lg bg-[var(--bg-0)] border border-[var(--border)]">
                    <span className="text-[10px] text-[var(--text-2)] block">Records</span>
                    <span className="font-bold text-[var(--text-0)]">{project.caseStudy.datasetStats.records}</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[var(--bg-0)] border border-[var(--border)]">
                    <span className="text-[10px] text-[var(--text-2)] block">Features</span>
                    <span className="font-bold text-[var(--text-0)]">{project.caseStudy.datasetStats.features}</span>
                  </div>
                </div>
                {project.caseStudy.datasetDetails?.keyFields && (
                  <div className="flex flex-wrap gap-1.5">
                    {project.caseStudy.datasetDetails.keyFields.map((f) => (
                      <Badge key={f} category="web">
                        {f}
                      </Badge>
                    ))}
                  </div>
                )}
              </Panel>

              <Panel
                title="cell_03_eda_methodology.py"
                status="[3] CLEANING & EDA"
                statusTone="emerald"
                rightSlot={
                  <button
                    type="button"
                    onClick={() => handleCopySnippet(project)}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-[var(--border)] font-mono text-[10px] text-[var(--text-1)] hover:text-[var(--green)]"
                  >
                    {copiedSnippet ? <Check size={11} className="text-[var(--green)]" /> : <Copy size={11} />}
                    {copiedSnippet ? "Copied" : "Copy"}
                  </button>
                }
                bodyClassName="p-4"
              >
                <ul className="space-y-2 text-xs text-[var(--text-1)]">
                  {(project.caseStudy.dataPreparationSteps ?? project.caseStudy.edaMethodology).map((s) => (
                    <li key={s} className="flex items-start gap-2">
                      <span className="text-[var(--green)] font-mono">✓</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </Panel>

              <Panel title="cell_04_visual_findings.ipynb" status="[4] FINDINGS" statusTone="emerald" bodyClassName="p-4 space-y-4">
                {project.caseStudy.verifiedFindings?.map((f) => (
                  <div
                    key={f.title}
                    className="p-3 rounded-lg border border-[var(--border)] bg-[var(--bg-0)] space-y-1"
                  >
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="font-bold text-[var(--text-0)]">{f.title}</span>
                      <span className="font-bold text-[var(--green)] tabular-nums">{f.stat}</span>
                    </div>
                    <p className="text-xs text-[var(--text-1)]">{f.finding}</p>
                    <p className="font-mono text-[10px] text-[var(--text-2)]">{f.evidence}</p>
                  </div>
                ))}

                {project.caseStudy.visualEvidence?.map((vis) => (
                  <div key={vis.title} className="space-y-2">
                    <h4 className="font-mono text-xs font-bold text-[var(--cyan)]">{vis.title}</h4>
                    <Bar
                      data={vis.data.map((d, idx) => ({
                        label: d.label,
                        value: d.value,
                        color:
                          idx === 0
                            ? "#10F5A0"
                            : idx === 1
                            ? "#3B82F6"
                            : idx === 2
                            ? "#22D3EE"
                            : "#F5B83D",
                      }))}
                      primaryLabel={vis.title}
                      height={200}
                    />
                  </div>
                ))}
              </Panel>

              {project.downloads && project.downloads.length > 0 && (
                <Panel title="cell_05_artifacts.sh" status="DOWNLOADS" statusTone="cyan" bodyClassName="p-4 space-y-2">
                  <div className="font-mono text-xs font-bold text-[var(--text-0)] flex items-center gap-1.5">
                    <FolderDown size={14} className="text-[var(--green)]" />
                    Verified Project Deliverables
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {project.downloads.map((dl) => (
                      <a
                        key={dl.filename}
                        href={dl.path}
                        download={dl.filename}
                        className="flex items-center justify-between gap-2 p-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-0)] hover:border-[var(--green)] transition-colors"
                      >
                        <div className="min-w-0">
                          <span className="font-mono text-xs font-semibold text-[var(--text-0)] block truncate">
                            {dl.filename}
                          </span>
                          <span className="font-mono text-[10px] text-[var(--text-2)]">
                            {dl.name} · {dl.size}
                          </span>
                        </div>
                        <Download size={14} className="text-[var(--green)] shrink-0" />
                      </a>
                    ))}
                  </div>
                </Panel>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
