"use client";

import React, { useState } from "react";
import {
  Copy,
  Check,
  X,
  ExternalLink,
  BarChart2,
  FolderDown,
  Download,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Project } from "@/data/projects";
import { Modal } from "@/components/ui/Modal";
import { Chip } from "@/components/ui/Chip";
import { Panel } from "@/components/ui/Panel";
import { useToast } from "@/components/ui/Toast";
import { Bar } from "@/components/charts/Bar";
import { GithubIcon } from "@/components/Icons";

interface ProjectNotebookModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenPlayground?: () => void;
}

const TOC_ITEMS = [
  { id: "cell-1", label: "[1] Problem" },
  { id: "cell-2", label: "[2] Data Audit" },
  { id: "cell-3", label: "[3] Cleaning" },
  { id: "cell-4", label: "[4] EDA" },
  { id: "cell-5", label: "[5] Findings" },
  { id: "cell-6", label: "[6] Recommendations" },
];

export function ProjectNotebookModal({
  project,
  onClose,
  onOpenPlayground,
}: ProjectNotebookModalProps) {
  const { pushToast } = useToast();
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  if (!project) return null;

  const { caseStudy, downloads } = project;

  const methodSnippet = `# ${project.title} — Method Summary\ndataset = "${caseStudy.datasetStats.records}"\npipeline = [\n${caseStudy.edaMethodology
    .map((step) => `  "${step.replace(/"/g, "'")}",`)
    .join("\n")}\n]`;

  const handleCopySnippet = () => {
    navigator.clipboard.writeText(methodSnippet);
    setCopiedSnippet(true);
    pushToast("copied analysis snippet to clipboard", "success");
    window.setTimeout(() => setCopiedSnippet(false), 2000);
  };

  return (
    <Modal
      isOpen={!!project}
      onClose={onClose}
      labelledBy="notebook-modal-title"
      maxWidthClass="max-w-5xl"
    >
      {/* Top Notebook Header */}
      <div className="p-4 sm:p-6 border-b border-[var(--border-subtle)] bg-[var(--bg-inset)] flex flex-col gap-3 shrink-0">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              {project.featured && (
                <Chip tone="amber">
                  <Sparkles size={11} />
                  FLAGSHIP
                </Chip>
              )}
              <Chip tone="cyan">{project.category}</Chip>
              <Chip tone="emerald">{project.highlightMetric.value}</Chip>
            </div>
            <h3
              id="notebook-modal-title"
              className="text-lg sm:text-2xl font-bold text-[var(--text-primary)] tracking-tight"
            >
              {project.title}
            </h3>
            <p className="font-mono text-xs text-[var(--text-muted)]">{project.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="p-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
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
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[#22D3EE]/50 font-mono text-xs text-[var(--text-primary)] transition-colors"
            >
              <GithubIcon size={13} />
              GitHub Repo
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
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#22D3EE]/40 bg-[#22D3EE]/15 hover:bg-[#22D3EE]/25 font-mono text-xs font-semibold text-[#22D3EE] transition-colors"
            >
              <BarChart2 size={13} />
              Open in Data Lab
            </button>
          )}
          {downloads && downloads.length > 0 && (
            <span className="ml-auto hidden sm:inline-flex items-center gap-1 font-mono text-[11px] text-[#34D399]">
              <ShieldCheck size={13} />
              {downloads.length} verified artifacts
            </span>
          )}
        </div>
      </div>

      {/* Notebook Body: Sticky Mini TOC + Numbered Cells */}
      <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
        {/* Sticky Mini TOC */}
        <aside className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] bg-[var(--bg-inset)]/60 p-3 sm:p-4 lg:sticky lg:top-0 lg:self-start">
          <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] mb-2">
            Notebook Cells
          </div>
          <nav aria-label="Case study sections" className="flex lg:flex-col gap-1.5 overflow-x-auto">
            {TOC_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="px-2.5 py-1.5 rounded-lg border border-transparent hover:border-[var(--border-subtle)] hover:bg-[var(--bg-surface)] font-mono text-xs text-[var(--text-secondary)] hover:text-[#22D3EE] whitespace-nowrap transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </aside>

        {/* Notebook Cells */}
        <div className="lg:col-span-9 p-4 sm:p-6 space-y-5">
          {/* [1] Problem */}
          <div id="cell-1">
            <Panel title="cell_01_problem.md" status="[1] PROBLEM" statusTone="rose" bodyClassName="p-4 space-y-2">
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {caseStudy.problemDescription ?? caseStudy.problemStatement}
              </p>
            </Panel>
          </div>

          {/* [2] Data Audit + Schema Preview Table */}
          <div id="cell-2">
            <Panel title="cell_02_data_audit.sql" status="[2] DATA AUDIT" statusTone="cyan" bodyClassName="p-4 space-y-3">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs">
                <div className="p-2.5 rounded-lg bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
                  <span className="text-[10px] text-[var(--text-muted)] block">Records</span>
                  <span className="font-bold text-[var(--text-primary)]">{caseStudy.datasetStats.records}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
                  <span className="text-[10px] text-[var(--text-muted)] block">Features</span>
                  <span className="font-bold text-[var(--text-primary)]">{caseStudy.datasetStats.features}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
                  <span className="text-[10px] text-[var(--text-muted)] block">Timeline</span>
                  <span className="font-bold text-[var(--text-primary)]">{caseStudy.datasetStats.timeline}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
                  <span className="text-[10px] text-[var(--text-muted)] block">Source</span>
                  <span className="font-bold text-[var(--text-primary)] truncate block">{caseStudy.datasetStats.source}</span>
                </div>
              </div>

              {caseStudy.datasetDetails?.keyFields && (
                <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)]">
                  <table className="w-full text-left font-mono text-[11px]">
                    <thead className="bg-[var(--bg-inset)] text-[var(--text-muted)] border-b border-[var(--border-subtle)]">
                      <tr>
                        <th className="px-3 py-2">#</th>
                        <th className="px-3 py-2">Schema Column</th>
                        <th className="px-3 py-2">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-subtle)]/60">
                      {caseStudy.datasetDetails.keyFields.map((field, idx) => (
                        <tr key={field}>
                          <td className="px-3 py-1.5 text-[var(--text-muted)] tabular-nums">{idx + 1}</td>
                          <td className="px-3 py-1.5 text-[#22D3EE]">{field}</td>
                          <td className="px-3 py-1.5 text-[#34D399]">indexed</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Panel>
          </div>

          {/* [3] Cleaning */}
          <div id="cell-3">
            <Panel title="cell_03_cleaning.py" status="[3] CLEANING" statusTone="amber" bodyClassName="p-4">
              <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                {(caseStudy.dataPreparationSteps ?? caseStudy.edaMethodology).map((step) => (
                  <li key={step} className="flex items-start gap-2">
                    <span className="text-[#FBBF24] font-mono">✓</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </Panel>
          </div>

          {/* [4] EDA + Copyable Method Snippet */}
          <div id="cell-4">
            <Panel
              title="cell_04_eda.py"
              status="[4] EDA"
              statusTone="violet"
              rightSlot={
                <button
                  type="button"
                  onClick={handleCopySnippet}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] font-mono text-[10px] text-[var(--text-secondary)] hover:text-[#22D3EE]"
                >
                  {copiedSnippet ? <Check size={11} className="text-[#34D399]" /> : <Copy size={11} />}
                  {copiedSnippet ? "Copied" : "Copy Snippet"}
                </button>
              }
              lineNumbers={4}
              bodyClassName="p-4 space-y-3"
            >
              <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                {(caseStudy.analyticalMethods ?? caseStudy.edaMethodology).map((m) => (
                  <li key={m} className="flex items-start gap-2">
                    <span className="text-[#A78BFA] font-mono">&gt;</span>
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </Panel>
          </div>

          {/* [5] Findings + Recharts Visual Evidence */}
          <div id="cell-5" className="space-y-4">
            <Panel title="cell_05_findings.ipynb" status="[5] FINDINGS" statusTone="emerald" bodyClassName="p-4 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(caseStudy.verifiedFindings ?? []).map((f) => (
                  <div
                    key={f.title}
                    className="p-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[var(--text-primary)]">{f.title}</span>
                      <span className="font-mono text-xs font-bold text-[#34D399] tabular-nums">{f.stat}</span>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)]">{f.finding}</p>
                    <p className="font-mono text-[10px] text-[var(--text-muted)]">{f.evidence}</p>
                  </div>
                ))}
              </div>

              {caseStudy.visualEvidence?.map((vis) => (
                <div
                  key={vis.title}
                  className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)]/70 space-y-2"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h4 className="font-mono text-xs font-bold text-[#22D3EE]">{vis.title}</h4>
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">{vis.subtitle}</span>
                  </div>
                  <Bar
                    data={vis.data.map((d, idx) => ({
                      label: d.label,
                      value: d.value,
                      color:
                        idx === 0
                          ? "#22D3EE"
                          : idx === 1
                          ? "#34D399"
                          : idx === 2
                          ? "#FBBF24"
                          : "#FB7185",
                    }))}
                    primaryLabel={vis.title}
                    height={210}
                  />
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">{vis.caption}</p>
                </div>
              ))}
            </Panel>
          </div>

          {/* [6] Recommendations & Artifacts */}
          <div id="cell-6" className="space-y-4">
            <Panel title="cell_06_recommendations.md" status="[6] RECOMMENDATIONS" statusTone="cyan" bodyClassName="p-4 space-y-3">
              <div className="space-y-2">
                {(caseStudy.interpretations ?? []).map((item) => (
                  <div
                    key={item.headline}
                    className="p-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] space-y-1"
                  >
                    <span
                      className={`font-mono text-[10px] font-bold ${
                        item.type === "OBSERVED"
                          ? "text-[#34D399]"
                          : item.type === "INFERRED"
                          ? "text-[#FBBF24]"
                          : "text-[#22D3EE]"
                      }`}
                    >
                      [{item.type}]
                    </span>
                    <div className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                      {item.headline}
                    </div>
                    <p className="text-xs text-[var(--text-secondary)]">{item.detail}</p>
                  </div>
                ))}
              </div>

              {downloads && downloads.length > 0 && (
                <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2">
                  <div className="font-mono text-xs font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                    <FolderDown size={14} className="text-[#22D3EE]" />
                    Downloadable Project Artifacts
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {downloads.map((dl) => (
                      <a
                        key={dl.filename}
                        href={dl.path}
                        download={dl.filename}
                        className="flex items-center justify-between gap-2 p-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] hover:border-[#22D3EE]/50 transition-colors"
                      >
                        <div className="min-w-0">
                          <span className="font-mono text-xs font-semibold text-[var(--text-primary)] block truncate">
                            {dl.filename}
                          </span>
                          <span className="font-mono text-[10px] text-[var(--text-muted)]">
                            {dl.name} · {dl.size}
                          </span>
                        </div>
                        <Download size={14} className="text-[#22D3EE] shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </Panel>
          </div>
        </div>
      </div>
    </Modal>
  );
}
