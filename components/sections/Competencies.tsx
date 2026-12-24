"use client";

import React from "react";
import { motion } from "framer-motion";
import { Binary, BarChart3, LayoutDashboard, BrainCircuit, Check } from "lucide-react";
import { GlowCard } from "@/components/ui/GlowCard";
import { Badge, BadgeCategory } from "@/components/ui/Badge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useReducedMotionSafe } from "@/lib/hooks";

interface CompetenciesProps {
  onSelectToolFilter: (tool: string) => void;
}

interface NotebookCellCapability {
  cellIndex: number;
  category: string;
  title: string;
  icon: React.ReactNode;
  summary: string;
  bullets: string[];
  pills: Array<{ name: string; cat: BadgeCategory }>;
  visual: "histogram" | "heatmap" | "tree" | "matrix";
}

const CAPABILITIES: NotebookCellCapability[] = [
  {
    cellIndex: 1,
    category: "DATA ANALYTICS",
    title: "Data Analytics & EDA",
    icon: <Binary size={16} className="text-[#00F5A0]" />,
    summary:
      "Transforming raw, unstructured operational datasets into clean, validated tabular formats with actionable findings.",
    bullets: [
      "Missing-value auditing, categorical cleaning & datetime normalization",
      "Distribution analysis, outlier detection & correlation discovery",
      "Feature engineering: temporal derivations & turnaround metrics",
    ],
    pills: [
      { name: "Python", cat: "data" },
      { name: "Pandas", cat: "data" },
      { name: "NumPy", cat: "data" },
      { name: "SQL", cat: "data" },
      { name: "EDA", cat: "ml" },
    ],
    visual: "histogram",
  },
  {
    cellIndex: 2,
    category: "DATA VISUALIZATION",
    title: "Business Intelligence & Dashboards",
    icon: <BarChart3 size={16} className="text-[#38BDF8]" />,
    summary:
      "Architecting interactive multi-page dashboards and KPI scorecards that allow stakeholders to slice operational metrics.",
    bullets: [
      "Power BI report modeling with DAX measures & time-series slicing",
      "Statistical distribution plots, KDE distributions & correlation heatmaps",
      "Executive presentations summarizing data findings for operations teams",
    ],
    pills: [
      { name: "Power BI", cat: "data" },
      { name: "Matplotlib", cat: "data" },
      { name: "Seaborn", cat: "ml" },
      { name: "DAX", cat: "web" },
    ],
    visual: "heatmap",
  },
  {
    cellIndex: 3,
    category: "DATA APPLICATIONS",
    title: "Data Applications & Tools",
    icon: <LayoutDashboard size={16} className="text-[#38BDF8]" />,
    summary:
      "Developing interactive web-based data visualizers and exploratory tools using modern full-stack web technologies.",
    bullets: [
      "Client-side data explorers and parameter simulators (React & TypeScript)",
      "High-performance static rendering and responsive dashboard design",
      "Relational data schema definition and clean component architecture",
    ],
    pills: [
      { name: "React", cat: "web" },
      { name: "Next.js", cat: "web" },
      { name: "TypeScript", cat: "web" },
      { name: "Tailwind CSS", cat: "web" },
    ],
    visual: "tree",
  },
  {
    cellIndex: 4,
    category: "MACHINE LEARNING",
    title: "Applied Machine Learning",
    icon: <BrainCircuit size={16} className="text-[#00F5A0]" />,
    summary:
      "Constructing supervised classification baselines, preprocessing transformations, and diagnostic evaluation pipelines.",
    bullets: [
      "Feature scaling, categorical encoding & pipeline assembly (Scikit-learn)",
      "Customer churn risk classification and baseline trend forecasting",
      "Evaluation with precision, recall, F1 score & confusion matrices",
    ],
    pills: [
      { name: "Scikit-learn", cat: "ml" },
      { name: "Classification", cat: "ml" },
      { name: "Evaluation Metrics", cat: "data" },
    ],
    visual: "matrix",
  },
];

function MiniVisual({ kind }: { kind: NotebookCellCapability["visual"] }) {
  if (kind === "histogram") {
    const bars = [
      { h: 32, peak: false },
      { h: 58, peak: false },
      { h: 88, peak: false },
      { h: 96, peak: false },
      { h: 68, peak: false },
      { h: 42, peak: false },
      { h: 24, peak: false },
      { h: 74, peak: true },
    ];
    return (
      <div
        aria-hidden="true"
        className="h-14 flex items-end gap-1.5 px-2.5 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg-0)]/85"
      >
        {bars.map((b, i) => (
          <div
            key={i}
            style={{ height: `${b.h}%` }}
            className={`flex-1 rounded-t ${
              b.peak ? "bg-[#38BDF8]" : "bg-[#00F5A0]/70"
            }`}
          />
        ))}
      </div>
    );
  }

  if (kind === "heatmap") {
    const cells = [
      0.9, 0.4, -0.6, 0.2,
      0.4, 0.9, -0.3, 0.7,
      -0.6, -0.3, 0.9, -0.5,
      0.2, 0.7, -0.5, 0.9,
    ];
    return (
      <div
        aria-hidden="true"
        className="h-14 grid grid-cols-4 gap-1 p-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-0)]/85"
      >
        {cells.map((v, i) => (
          <div
            key={i}
            className="rounded-sm"
            style={{
              backgroundColor:
                v > 0.5
                  ? "rgba(0, 245, 160, 0.55)"
                  : v > 0
                  ? "rgba(56, 189, 248, 0.45)"
                  : "rgba(37, 99, 235, 0.45)",
            }}
          />
        ))}
      </div>
    );
  }

  if (kind === "tree") {
    return (
      <div
        aria-hidden="true"
        className="h-14 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-0)]/85 font-mono text-[10px] text-[#38BDF8] flex flex-col justify-center leading-tight"
      >
        <span>&lt;WorkstationApp /&gt;</span>
        <span className="pl-3 text-[var(--text-1)]">├─ &lt;DataLab /&gt;</span>
        <span className="pl-3 text-[var(--text-2)]">└─ &lt;RechartsGrid /&gt;</span>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="h-14 grid grid-cols-2 gap-1 p-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-0)]/85 font-mono text-[10px] tabular-nums"
    >
      <div className="rounded bg-[#00F5A0]/20 text-[#00F5A0] flex items-center justify-center font-bold">
        TP
      </div>
      <div className="rounded bg-[#2563EB]/25 text-[#38BDF8] flex items-center justify-center">
        FP
      </div>
      <div className="rounded bg-[#2563EB]/25 text-[#38BDF8] flex items-center justify-center">
        FN
      </div>
      <div className="rounded bg-[#10B981]/20 text-[#10B981] flex items-center justify-center font-bold">
        TN
      </div>
    </div>
  );
}

export function Competencies({ onSelectToolFilter }: CompetenciesProps) {
  const reducedMotion = useReducedMotionSafe();

  return (
    <section
      id="what-i-build"
      className="relative z-10 w-full py-16 px-4 sm:px-6 lg:px-8 xl:pl-8 xl:pr-16 2xl:pl-10 2xl:pr-20"
    >
      <SectionHeader
        index="01"
        label="WHAT I BUILD"
        title="Core Competencies"
        subtitle="Notebook-cell modules grounded in verified analytical pipelines, BI dashboards, and full-stack software deliverables."
      />

      {/* 4 Jupyter Notebook Cell Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {CAPABILITIES.map((card, idx) => (
          <motion.div
            key={card.category}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reducedMotion ? 0 : 0.45,
              delay: reducedMotion ? 0 : idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <GlowCard className="h-full">
              <div className="flex h-full group/cell">
                {/* Notebook Cell Gutter */}
                <div
                  aria-hidden="true"
                  className="hidden sm:flex flex-col items-center py-5 px-3 border-r border-[var(--border)] bg-[var(--bg-0)]/75 font-mono text-[11px] text-[var(--blue)] select-none shrink-0"
                >
                  <span>In [{card.cellIndex}]:</span>
                  <div className="w-[1px] flex-1 mt-3 bg-gradient-to-b from-[#00F5A0]/40 to-transparent" />
                </div>

                {/* Cell Content */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--green)] font-semibold">
                        <span className="sm:hidden mr-1.5 text-[var(--blue)]">In [{card.cellIndex}]:</span>
                        {card.category}
                      </span>
                      <div className="p-2 rounded-lg border border-[var(--border)] bg-[var(--bg-0)]/85">
                        {card.icon}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-mono text-lg font-bold text-[var(--text-0)]">
                        {card.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--text-1)] mt-1 leading-relaxed">
                        {card.summary}
                      </p>
                    </div>

                    <MiniVisual kind={card.visual} />

                    <ul className="space-y-1.5 pt-1 text-xs text-[var(--text-1)]">
                      {card.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--green)] mt-1.5 shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-[var(--border)] space-y-2.5">
                    <div className="flex flex-wrap gap-1.5">
                      {card.pills.map((pill) => (
                        <button
                          key={pill.name}
                          type="button"
                          onClick={() => onSelectToolFilter(pill.name)}
                          className="text-left"
                          title={`Filter projects using ${pill.name}`}
                        >
                          <Badge category={pill.cat}>{pill.name}</Badge>
                        </button>
                      ))}
                    </div>

                    {/* Execution status line fading in on hover */}
                    <div className="flex items-center justify-between font-mono text-[10px] text-[var(--green)] opacity-75 sm:opacity-0 sm:group-hover/cell:opacity-100 transition-opacity duration-200">
                      <span className="inline-flex items-center gap-1">
                        <Check size={11} />
                        ✓ executed in 0.02s
                      </span>
                      <span className="text-[var(--text-2)]">Out[{card.cellIndex}] ready</span>
                    </div>
                  </div>
                </div>
              </div>
            </GlowCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
