"use client";

import React from "react";
import { motion } from "framer-motion";
import { Binary, BarChart3, LayoutDashboard, BrainCircuit } from "lucide-react";
import { GlowCard } from "@/components/ui/GlowCard";
import { Badge, BadgeCategory } from "@/components/ui/Badge";
import { useReducedMotionSafe } from "@/lib/hooks";

interface CompetenciesProps {
  onSelectToolFilter: (tool: string) => void;
}

interface BentoCardData {
  category: string;
  title: string;
  icon: React.ReactNode;
  summary: string;
  bullets: string[];
  pills: Array<{ name: string; cat: BadgeCategory }>;
  visual: "histogram" | "heatmap" | "tree" | "matrix";
  spanClass: string;
}

const CAPABILITIES: BentoCardData[] = [
  {
    category: "DATA ANALYTICS",
    title: "Data Analytics & EDA",
    icon: <Binary size={18} className="text-[#10F5A0]" />,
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
    spanClass: "lg:col-span-7",
  },
  {
    category: "DATA VISUALIZATION",
    title: "Business Intelligence & Dashboards",
    icon: <BarChart3 size={18} className="text-[#22D3EE]" />,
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
      { name: "Seaborn", cat: "data" },
      { name: "DAX", cat: "ml" },
    ],
    visual: "heatmap",
    spanClass: "lg:col-span-5",
  },
  {
    category: "DATA APPLICATIONS",
    title: "Data Applications & Tools",
    icon: <LayoutDashboard size={18} className="text-[#3B82F6]" />,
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
    spanClass: "lg:col-span-5",
  },
  {
    category: "MACHINE LEARNING",
    title: "Applied Machine Learning",
    icon: <BrainCircuit size={18} className="text-[#10F5A0]" />,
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
      { name: "Evaluation Metrics", cat: "ml" },
    ],
    visual: "matrix",
    spanClass: "lg:col-span-7",
  },
];

function MiniVisual({ kind }: { kind: BentoCardData["visual"] }) {
  if (kind === "histogram") {
    const bars = [
      { h: 32, outlier: false },
      { h: 58, outlier: false },
      { h: 88, outlier: false },
      { h: 96, outlier: false },
      { h: 68, outlier: false },
      { h: 42, outlier: false },
      { h: 24, outlier: false },
      { h: 74, outlier: true },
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
              b.outlier ? "bg-[#F5B83D]" : "bg-[#10F5A0]/70"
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
                  ? "rgba(16, 245, 160, 0.55)"
                  : v > 0
                  ? "rgba(59, 130, 246, 0.4)"
                  : "rgba(245, 184, 61, 0.45)",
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
        className="h-14 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-0)]/85 font-mono text-[10px] text-[#3B82F6] flex flex-col justify-center leading-tight"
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
      <div className="rounded bg-[#10F5A0]/20 text-[#10F5A0] flex items-center justify-center font-bold">
        TP
      </div>
      <div className="rounded bg-[#F5B83D]/20 text-[#F5B83D] flex items-center justify-center">
        FP
      </div>
      <div className="rounded bg-[#3B82F6]/20 text-[#3B82F6] flex items-center justify-center">
        FN
      </div>
      <div className="rounded bg-[#22D3EE]/20 text-[#22D3EE] flex items-center justify-center font-bold">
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
      className="relative z-10 w-full max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-10"
    >
      <div className="mb-8">
        <span className="font-mono text-xs uppercase tracking-widest text-[var(--green)] block mb-1.5">
          {"// 01 CORE COMPETENCIES"}
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-0)]">
          What I Build
        </h2>
        <p className="text-sm text-[var(--text-1)] mt-1.5 max-w-2xl">
          Practical analytical capabilities and technical deliverables grounded in verified project experience.
        </p>
      </div>

      {/* Asymmetric Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {CAPABILITIES.map((card, idx) => (
          <motion.div
            key={card.category}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reducedMotion ? 0 : 0.45,
              delay: reducedMotion ? 0 : idx * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={card.spanClass}
          >
            <GlowCard className="h-full">
              <div className="p-5 sm:p-6 h-full flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--green)] font-semibold">
                      {card.category}
                    </span>
                    <div className="p-2 rounded-lg border border-[var(--border)] bg-[var(--bg-0)]/85">
                      {card.icon}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[var(--text-0)]">{card.title}</h3>
                    <p className="text-xs sm:text-sm text-[var(--text-1)] mt-1 leading-relaxed">
                      {card.summary}
                    </p>
                  </div>

                  <MiniVisual kind={card.visual} />

                  <ul className="space-y-1.5 pt-1 text-xs text-[var(--text-1)]">
                    {card.bullets.map((bullet, bIdx) => (
                      <motion.li
                        key={bullet}
                        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: -6 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: reducedMotion ? 0 : 0.3,
                          delay: reducedMotion ? 0 : bIdx * 0.06,
                        }}
                        className="flex items-start gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--green)] mt-1.5 shrink-0" />
                        <span>{bullet}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-[var(--border)] flex flex-wrap gap-1.5">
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
              </div>
            </GlowCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
