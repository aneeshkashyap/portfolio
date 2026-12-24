"use client";

import React from "react";
import { motion } from "framer-motion";
import { Binary, BarChart3, LayoutDashboard, BrainCircuit, Check } from "lucide-react";
import { GlowCard } from "@/components/ui/GlowCard";
import { Badge } from "@/components/ui/Badge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useReducedMotionSafe } from "@/lib/hooks";

interface CompetenciesProps {
  onSelectToolFilter: (tool: string) => void;
}

interface CapabilityCard {
  index: string;
  category: string;
  title: string;
  icon: React.ReactNode;
  summary: string;
  bullets: string[];
  pills: string[];
  visual: "histogram" | "heatmap" | "tree" | "matrix";
}

const CAPABILITIES: CapabilityCard[] = [
  {
    index: "01",
    category: "Data Analytics",
    title: "Data Analytics & EDA",
    icon: <Binary size={16} className="text-[var(--accent)]" />,
    summary:
      "Transforming raw, unstructured operational datasets into clean, validated tabular formats with actionable findings.",
    bullets: [
      "Missing-value auditing, categorical cleaning & datetime normalization",
      "Distribution analysis, outlier detection & correlation discovery",
      "Feature engineering: temporal derivations & turnaround metrics",
    ],
    pills: ["Python", "Pandas", "NumPy", "SQL", "EDA"],
    visual: "histogram",
  },
  {
    index: "02",
    category: "Visualization",
    title: "Business Intelligence & Dashboards",
    icon: <BarChart3 size={16} className="text-[var(--accent)]" />,
    summary:
      "Architecting interactive multi-page dashboards and KPI scorecards that allow stakeholders to slice operational metrics.",
    bullets: [
      "Power BI report modeling with DAX measures & time-series slicing",
      "Statistical distribution plots, KDE distributions & correlation heatmaps",
      "Executive presentations summarizing data findings for operations teams",
    ],
    pills: ["Power BI", "Matplotlib", "Seaborn", "DAX"],
    visual: "heatmap",
  },
  {
    index: "03",
    category: "Engineering",
    title: "Data Applications & Tools",
    icon: <LayoutDashboard size={16} className="text-[var(--accent)]" />,
    summary:
      "Developing interactive web-based data visualizers and exploratory tools using modern full-stack web technologies.",
    bullets: [
      "Client-side data explorers and parameter simulators (React & TypeScript)",
      "High-performance static rendering and responsive dashboard design",
      "Relational data schema definition and clean component architecture",
    ],
    pills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    visual: "tree",
  },
  {
    index: "04",
    category: "Machine Learning",
    title: "Applied Machine Learning",
    icon: <BrainCircuit size={16} className="text-[var(--accent)]" />,
    summary:
      "Constructing supervised classification baselines, preprocessing transformations, and diagnostic evaluation pipelines.",
    bullets: [
      "Feature scaling, categorical encoding & pipeline assembly (Scikit-learn)",
      "Customer churn risk classification and baseline trend forecasting",
      "Evaluation with precision, recall, F1 score & confusion matrices",
    ],
    pills: ["Scikit-learn", "Classification", "Evaluation Metrics"],
    visual: "matrix",
  },
];

function MiniVisual({ kind }: { kind: CapabilityCard["visual"] }) {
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
        className="h-14 flex items-end gap-1.5 px-3 py-2 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]"
      >
        {bars.map((b, i) => (
          <div
            key={i}
            style={{
              height: `${b.h}%`,
              backgroundColor: b.peak ? "var(--accent)" : "var(--series-soft)",
            }}
            className="flex-1 rounded-t"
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
        className="h-14 grid grid-cols-4 gap-1 p-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]"
      >
        {cells.map((v, i) => (
          <div
            key={i}
            className="rounded-sm"
            style={{
              backgroundColor:
                v > 0.6
                  ? "var(--accent)"
                  : v > 0
                  ? "var(--series-muted)"
                  : "var(--series-soft)",
              opacity: v > 0.6 ? 0.8 : v > 0 ? 0.55 : 0.45,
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
        className="h-14 px-3.5 py-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)] font-mono text-[10px] flex flex-col justify-center leading-tight"
      >
        <span className="text-[var(--accent)]">&lt;PortfolioApp /&gt;</span>
        <span className="pl-3 text-[var(--text-1)]">├─ &lt;DataLab /&gt;</span>
        <span className="pl-3 text-[var(--text-2)]">└─ &lt;RechartsGrid /&gt;</span>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="h-14 grid grid-cols-2 gap-1 p-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)] font-mono text-[10px] tabular-nums"
    >
      <div className="rounded bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center font-bold">
        TP
      </div>
      <div className="rounded bg-[var(--bg-2)] text-[var(--text-2)] flex items-center justify-center">
        FP
      </div>
      <div className="rounded bg-[var(--bg-2)] text-[var(--text-2)] flex items-center justify-center">
        FN
      </div>
      <div className="rounded bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center font-bold">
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
        label="What I Build"
        title="Core Competencies"
        subtitle="Practical software engineering, machine learning, and analytical capabilities grounded in verified project deliverables."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {CAPABILITIES.map((card, idx) => (
          <motion.div
            key={card.category}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reducedMotion ? 0 : 0.45,
              delay: reducedMotion ? 0 : idx * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <GlowCard className="h-full">
              <div className="p-6 sm:p-7 h-full flex flex-col justify-between gap-5 group/cell">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-2)]">
                      <span className="text-[var(--accent)] font-semibold mr-2">{card.index}</span>
                      {card.category}
                    </span>
                    <div className="p-2 rounded-lg border border-[var(--border)] bg-[var(--bg-0)]">
                      {card.icon}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-heading text-xl font-semibold text-[var(--text-0)]">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[var(--text-1)] mt-1.5 leading-relaxed">
                      {card.summary}
                    </p>
                  </div>

                  <MiniVisual kind={card.visual} />

                  <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-1)]">
                    {card.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {card.pills.map((pill) => (
                      <button
                        key={pill}
                        type="button"
                        onClick={() => onSelectToolFilter(pill)}
                        title={`Filter projects using ${pill}`}
                      >
                        <Badge category="neutral">{pill}</Badge>
                      </button>
                    ))}
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[10px] text-[var(--accent)] opacity-0 group-hover/cell:opacity-100 transition-opacity">
                    <Check size={11} />
                    Verified
                  </span>
                </div>
              </div>
            </GlowCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
