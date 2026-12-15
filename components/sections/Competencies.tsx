"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Binary, BarChart3, LayoutDashboard, BrainCircuit, ChevronDown, ArrowUpRight } from "lucide-react";
import { Panel } from "@/components/ui/Panel";
import { Chip } from "@/components/ui/Chip";
import { useReducedMotionSafe } from "@/lib/hooks";

interface CompetenciesProps {
  onSelectToolFilter: (tool: string) => void;
}

interface ModuleCard {
  filename: string;
  title: string;
  category: string;
  tone: "cyan" | "emerald" | "violet" | "amber";
  icon: React.ReactNode;
  summary: string;
  bullets: string[];
  techPills: string[];
  visualType: "histogram" | "combo" | "tree" | "matrix";
}

const MODULES: ModuleCard[] = [
  {
    filename: "module_01_data_analytics.py",
    title: "Data Analytics & EDA",
    category: "DATA ANALYTICS",
    tone: "cyan",
    icon: <Binary className="text-[#22D3EE]" size={17} />,
    summary:
      "Transforming raw, unstructured operational datasets into clean, validated tabular formats with actionable findings.",
    bullets: [
      "Missing-value auditing, categorical cleaning & datetime normalization",
      "Distribution analysis, outlier detection & correlation discovery",
      "Feature engineering: temporal derivations & turnaround metrics",
    ],
    techPills: ["Python", "Pandas", "NumPy", "SQL", "EDA"],
    visualType: "histogram",
  },
  {
    filename: "module_02_bi_dashboards.pbix",
    title: "Business Intelligence & Dashboards",
    category: "DATA VISUALIZATION",
    tone: "emerald",
    icon: <BarChart3 className="text-[#34D399]" size={17} />,
    summary:
      "Architecting interactive multi-page dashboards and KPI scorecards that allow stakeholders to slice operational metrics.",
    bullets: [
      "Power BI report modeling with DAX measures & time-series slicing",
      "Statistical distribution plots, KDE distributions & correlation heatmaps",
      "Executive presentations summarizing data findings for operations teams",
    ],
    techPills: ["Power BI", "Matplotlib", "Seaborn", "DAX"],
    visualType: "combo",
  },
  {
    filename: "module_03_data_apps.tsx",
    title: "Data Applications & Tools",
    category: "DATA APPLICATIONS",
    tone: "violet",
    icon: <LayoutDashboard className="text-[#A78BFA]" size={17} />,
    summary:
      "Developing interactive web-based data visualizers and exploratory tools using modern full-stack web technologies.",
    bullets: [
      "Client-side data explorers and parameter simulators (React & TypeScript)",
      "High-performance static rendering and responsive dashboard design",
      "Relational data schema definition and clean component architecture",
    ],
    techPills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    visualType: "tree",
  },
  {
    filename: "module_04_applied_ml.ipynb",
    title: "Applied Machine Learning",
    category: "MACHINE LEARNING",
    tone: "amber",
    icon: <BrainCircuit className="text-[#FBBF24]" size={17} />,
    summary:
      "Constructing supervised classification baselines, preprocessing transformations, and diagnostic evaluation pipelines.",
    bullets: [
      "Feature scaling, categorical encoding & pipeline assembly (Scikit-learn)",
      "Customer churn risk classification and baseline trend forecasting",
      "Evaluation with precision, recall, F1 score & confusion matrices",
    ],
    techPills: ["Scikit-learn", "XGBoost", "Classification"],
    visualType: "matrix",
  },
];

function MiniVisual({ type }: { type: ModuleCard["visualType"] }) {
  if (type === "histogram") {
    const heights = [28, 52, 82, 96, 70, 44, 24];
    return (
      <div className="h-14 flex items-end gap-1 px-2 py-1.5 rounded-lg bg-[var(--bg-inset)] border border-[var(--border-subtle)]" aria-hidden="true">
        {heights.map((h, i) => (
          <div
            key={i}
            style={{ height: `${h}%` }}
            className="flex-1 rounded-t bg-[#22D3EE]/70"
          />
        ))}
      </div>
    );
  }

  if (type === "combo") {
    return (
      <svg viewBox="0 0 140 48" className="w-full h-14 rounded-lg bg-[var(--bg-inset)] border border-[var(--border-subtle)] p-1.5" aria-hidden="true">
        {[18, 28, 22, 34, 30, 40].map((h, i) => (
          <rect
            key={i}
            x={8 + i * 21}
            y={44 - h}
            width="12"
            height={h}
            rx="2"
            fill="#34D399"
            fillOpacity="0.4"
          />
        ))}
        <path
          d="M14 28 L35 18 L56 24 L77 12 L98 16 L119 6"
          fill="none"
          stroke="#22D3EE"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === "tree") {
    return (
      <div className="h-14 px-3 py-1.5 rounded-lg bg-[var(--bg-inset)] border border-[var(--border-subtle)] font-mono text-[10px] text-[#A78BFA] flex flex-col justify-center leading-tight" aria-hidden="true">
        <span>&lt;Workstation /&gt;</span>
        <span className="pl-3 text-[var(--text-muted)]">├─ &lt;DataLab /&gt;</span>
        <span className="pl-3 text-[var(--text-muted)]">└─ &lt;ChartGrid /&gt;</span>
      </div>
    );
  }

  return (
    <div className="h-14 grid grid-cols-2 gap-1 p-1.5 rounded-lg bg-[var(--bg-inset)] border border-[var(--border-subtle)] font-mono text-[9px] tabular-nums" aria-hidden="true">
      <div className="rounded bg-[#34D399]/20 text-[#34D399] flex items-center justify-center font-bold">TP</div>
      <div className="rounded bg-[#FB7185]/15 text-[#FB7185] flex items-center justify-center">FP</div>
      <div className="rounded bg-[#FBBF24]/15 text-[#FBBF24] flex items-center justify-center">FN</div>
      <div className="rounded bg-[#22D3EE]/20 text-[#22D3EE] flex items-center justify-center font-bold">TN</div>
    </div>
  );
}

export function Competencies({ onSelectToolFilter }: CompetenciesProps) {
  const reducedMotion = useReducedMotionSafe();
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);

  return (
    <section
      id="what-i-build"
      className="relative z-10 w-full max-w-7xl mx-auto py-14 px-4 sm:px-6 lg:px-10"
    >
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs text-[#22D3EE] block mb-1.5">
            {"// 01_CORE_COMPETENCIES"}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            What I Build
          </h2>
          <p className="text-sm text-[var(--text-secondary)] mt-1 max-w-2xl">
            Practical analytical modules grounded in verified project experience. Click any tool chip to highlight matching projects below.
          </p>
        </div>
        <span className="font-mono text-[11px] text-[var(--text-muted)]">
          Hover or expand any module to inspect deliverables
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {MODULES.map((mod, idx) => {
          const isExpanded = expandedIdx === idx;
          return (
            <motion.div
              key={mod.filename}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: reducedMotion ? 0 : 0.3, delay: reducedMotion ? 0 : idx * 0.06 }}
              onMouseEnter={() => setExpandedIdx(idx)}
              onMouseLeave={() => setExpandedIdx((cur) => (cur === idx ? null : cur))}
              className="group"
            >
              <Panel
                title={mod.filename}
                status={mod.category}
                statusTone={mod.tone}
                showTrafficLights={false}
                className="h-full flex flex-col justify-between hover:border-[#22D3EE]/50"
                bodyClassName="p-4 flex flex-col justify-between h-full gap-3"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="p-2 rounded-lg bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
                      {mod.icon}
                    </div>
                    <button
                      type="button"
                      onClick={() => setExpandedIdx(isExpanded ? null : idx)}
                      aria-expanded={isExpanded}
                      aria-label={`Toggle details for ${mod.title}`}
                      className="p-1.5 rounded-lg border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[#22D3EE] transition-colors"
                    >
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                      />
                    </button>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[var(--text-primary)] group-hover:text-[#22D3EE] transition-colors">
                      {mod.title}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                      {mod.summary}
                    </p>
                  </div>

                  <MiniVisual type={mod.visualType} />

                  {/* Expandable Bullets */}
                  <ul
                    className={`space-y-1.5 border-t border-[var(--border-subtle)] pt-2.5 text-[11px] text-[var(--text-secondary)] transition-all ${
                      isExpanded ? "block" : "hidden sm:block"
                    }`}
                  >
                    {mod.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-1.5 leading-snug">
                        <span className="w-1 h-1 rounded-full bg-[#22D3EE] mt-1.5 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Cross-linked Interactive Tool Chips */}
                <div className="pt-2.5 border-t border-[var(--border-subtle)] flex flex-wrap gap-1.5">
                  {mod.techPills.map((tool) => (
                    <Chip
                      key={tool}
                      tone={mod.tone}
                      onClick={() => onSelectToolFilter(tool)}
                      title={`Filter projects using ${tool}`}
                      className="text-[10px] px-2 py-0.5"
                    >
                      <span>{tool}</span>
                      <ArrowUpRight size={10} className="opacity-70" />
                    </Chip>
                  ))}
                </div>
              </Panel>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
