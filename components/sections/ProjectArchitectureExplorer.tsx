"use client";

import React, { useState } from "react";
import { ArrowRight, Layers } from "lucide-react";
import { GlowCard } from "@/components/ui/GlowCard";

interface ArchNode {
  id: string;
  step: string;
  title: string;
  tech: string;
  detail: string;
}

interface ArchSpec {
  id: string;
  label: string;
  summary: string;
  nodes: ArchNode[];
}

const ARCH_SPECS: ArchSpec[] = [
  {
    id: "pekka-guard",
    label: "PEKKA Guard",
    summary:
      "Pre-execution security proxy inspecting AI assistant tool calls across deterministic policies and local LLM checks.",
    nodes: [
      {
        id: "input",
        step: "01",
        title: "Tool Call Request",
        tech: "read_file / send_email / query_db / post_slack",
        detail: "Agent proposes a tool call after reading external documents, emails, or web inputs.",
      },
      {
        id: "proxy",
        step: "02",
        title: "FastAPI Guard Proxy",
        tech: "FastAPI · JWT / YAML",
        detail: "Intercepts tool execution before it runs and verifies role-based access policies.",
      },
      {
        id: "inspect",
        step: "03",
        title: "Injection & PII Check",
        tech: "Rules · Ollama (Llama 3.2)",
        detail: "Scans arguments for prompt-injection payloads, secrets, and PII masking with cross-session quarantine.",
      },
      {
        id: "score",
        step: "04",
        title: "Risk Score & Audit",
        tech: "0–100 Score · Keyed-Hash Log",
        detail: "Assigns a 0–100 risk score with origin proof, damage preview, and tamper-evident audit entry.",
      },
      {
        id: "ui",
        step: "05",
        title: "Security Dashboard",
        tech: "React · Vite · Tailwind CSS",
        detail: "Displays real-time call decisions and audit traces deployed at pekka-guard.vercel.app.",
      },
    ],
  },
  {
    id: "ola-uber",
    label: "Ola / Uber EDA",
    summary:
      "End-to-end exploratory analytics pipeline processing 103,024 ride-booking records from July 2024.",
    nodes: [
      {
        id: "raw",
        step: "01",
        title: "Raw Bookings CSV",
        tech: "103,024 rows · 19 cols",
        detail: "Anonymized July 2024 transactional trip logs covering 10 vehicle classes and 4 booking statuses.",
      },
      {
        id: "clean",
        step: "02",
        title: "Audit & Cleaning",
        tech: "Python · Pandas",
        detail: "Verified conditional nulls on cancellation reason columns, standardized vehicle classes, and parsed timestamps.",
      },
      {
        id: "feat",
        step: "03",
        title: "TAT & Time Features",
        tech: "NumPy · Datetime",
        detail: "Extracted hour-of-day, weekday indicators, and audited V_TAT / C_TAT turnaround distributions.",
      },
      {
        id: "eda",
        step: "04",
        title: "Cancellation Profiling",
        tech: "Matplotlib · Seaborn",
        detail: "Isolated 17.9% driver cancels vs 10.2% customer cancels (1.75x skew) and 39.5% wait-time friction.",
      },
      {
        id: "bi",
        step: "05",
        title: "Power BI Dashboard",
        tech: "Power BI (.pbix) · .pptx",
        detail: "Delivered interactive slices by vehicle type, booking status, and hourly demand windows.",
      },
    ],
  },
  {
    id: "t20",
    label: "T20 WC 2024 App",
    summary:
      "Full-stack sports analytics pipeline from raw ball-by-ball tournament records to an interactive React dashboard.",
    nodes: [
      {
        id: "data",
        step: "01",
        title: "Deliveries & Matches",
        tech: "12,850 balls · 55 matches",
        detail: "Open ball-by-ball tournament logs covering 20 teams across 9 USA and Caribbean stadium venues.",
      },
      {
        id: "parse",
        step: "02",
        title: "Tabular Parsing",
        tech: "Python · Pandas",
        detail: "Flattened nested delivery JSON into relational DataFrames and reconciled wides, no-balls, and leg byes.",
      },
      {
        id: "phase",
        step: "03",
        title: "Phase Aggregation",
        tech: "Powerplay / Middle / Death",
        detail: "Computed scoring acceleration (6.8 → 7.4 → 9.8 RPO) and 76% powerplay wicket-preservation win rate.",
      },
      {
        id: "web",
        step: "04",
        title: "React + TypeScript UI",
        tech: "React · Next.js · Tailwind",
        detail: "Component-based interface presenting phase comparisons, player metrics, and venue profiles.",
      },
      {
        id: "viz",
        step: "05",
        title: "Recharts Visualizers",
        tech: "Recharts",
        detail: "Interactive responsive bar and phase charts powered by aggregated tournament summaries.",
      },
    ],
  },
];

export function ProjectArchitectureExplorer() {
  const [selectedArchId, setSelectedArchId] = useState<string>(ARCH_SPECS[0].id);
  const [selectedNodeId, setSelectedNodeId] = useState<string>(ARCH_SPECS[0].nodes[0].id);

  const arch = ARCH_SPECS.find((a) => a.id === selectedArchId) ?? ARCH_SPECS[0];
  const node = arch.nodes.find((n) => n.id === selectedNodeId) ?? arch.nodes[0];

  const handleSelectArch = (spec: ArchSpec) => {
    setSelectedArchId(spec.id);
    setSelectedNodeId(spec.nodes[0].id);
  };

  return (
    <div className="mt-10 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">
            <Layers size={12} />
            <span>Interactive Data Flow</span>
          </div>
          <h3 className="font-heading text-xl font-bold text-[var(--text-0)]">
            Project Architecture Explorer
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl border border-[var(--border)] bg-[var(--bg-1)]">
          {ARCH_SPECS.map((spec) => {
            const active = spec.id === arch.id;
            return (
              <button
                key={spec.id}
                type="button"
                onClick={() => handleSelectArch(spec)}
                className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-colors ${
                  active
                    ? "bg-[var(--accent)] text-[var(--on-accent)] font-bold"
                    : "text-[var(--text-1)] hover:text-[var(--text-0)]"
                }`}
              >
                {spec.label}
              </button>
            );
          })}
        </div>
      </div>

      <GlowCard>
        <div className="p-5 sm:p-6 space-y-5">
          <p className="text-xs sm:text-sm text-[var(--text-1)]">
            {arch.summary}
          </p>

          {/* Interactive Node Flow */}
          <div className="flex flex-col lg:flex-row items-stretch gap-2">
            {arch.nodes.map((n, idx) => {
              const isSelected = n.id === node.id;
              return (
                <React.Fragment key={n.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedNodeId(n.id)}
                    className={`flex-1 p-3.5 rounded-xl border text-left transition-all ${
                      isSelected
                        ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                        : "border-[var(--border)] bg-[var(--bg-0)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <span className="font-mono text-[10px] text-[var(--accent)] font-semibold block">
                      STEP {n.step}
                    </span>
                    <span className="font-heading text-xs sm:text-sm font-bold text-[var(--text-0)] block mt-1">
                      {n.title}
                    </span>
                    <span className="font-mono text-[10px] text-[var(--text-2)] block mt-1 truncate">
                      {n.tech}
                    </span>
                  </button>
                  {idx < arch.nodes.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="hidden lg:flex items-center justify-center text-[var(--accent)]/70 shrink-0"
                    >
                      <ArrowRight size={14} />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Selected Node Detail Inspector */}
          <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-0)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="font-mono text-[11px] text-[var(--accent)] font-semibold">
                Stage {node.step} · {node.title}
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-1)] leading-relaxed">
                {node.detail}
              </p>
            </div>
            <span className="font-mono text-[10px] px-2.5 py-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-1)] text-[var(--text-0)] whitespace-nowrap self-start sm:self-center shrink-0">
              {node.tech}
            </span>
          </div>
        </div>
      </GlowCard>
    </div>
  );
}
