"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  Database,
  BarChart3,
  PieChart,
  TrendingUp,
} from "lucide-react";
import { GlowCard } from "@/components/ui/GlowCard";
import { CountUp } from "@/components/ui/CountUp";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Bar } from "@/components/charts/Bar";
import { useToast } from "@/components/ui/Toast";
import { useReducedMotionSafe } from "@/lib/hooks";

interface DatasetSummary {
  id: string;
  label: string;
  records: string;
  finding: string;
  sql: string;
}

const DATASET_SUMMARIES: DatasetSummary[] = [
  {
    id: "ola-uber",
    label: "Ola / Uber",
    records: "103,024 rows",
    finding:
      "62.1% completion rate; driver cancellations (17.9%) outnumber customer cancellations (10.2%) by 1.75x.",
    sql: `SELECT booking_status,
       COUNT(*) AS trips,
       ROUND(100.0 * COUNT(*) / 103024, 1) AS share_pct
FROM ride_bookings
GROUP BY booking_status
ORDER BY trips DESC;`,
  },
  {
    id: "delhi-aqi",
    label: "Delhi AQI",
    records: "52,560 rows",
    finding:
      "Mean AQI 287.4; winter temperature drops strongly correlate with PM2.5 surges (r = -0.78), 74% under < 5 km/h wind.",
    sql: `SELECT season,
       ROUND(AVG(aqi_index), 1) AS mean_aqi,
       ROUND(AVG(pm2_5), 1) AS mean_pm25
FROM delhi_air_quality_hourly
GROUP BY season
ORDER BY mean_aqi DESC;`,
  },
  {
    id: "footwear",
    label: "Footwear Sales",
    records: "30,000 rows",
    finding:
      "Gross turnover $9.08M; Running shoes lead volume (36%, $3.45M) with 10–15% discounts optimal for velocity.",
    sql: `SELECT category,
       ROUND(100.0 * COUNT(*) / 30000, 1) AS order_share_pct,
       ROUND(SUM(revenue_usd), 0) AS total_revenue
FROM footwear_orders
GROUP BY category
ORDER BY order_share_pct DESC;`,
  },
  {
    id: "t20",
    label: "T20 WC 24",
    records: "12,850 rows",
    finding:
      "Death overs accelerate to 9.8 RPO (vs 6.8 RPO powerplay); losing <= 1 powerplay wicket links to 76% win rate.",
    sql: `SELECT match_phase,
       ROUND(SUM(runs_total) * 6.0 / COUNT(*), 1) AS run_rate_rpo
FROM t20_wc24_deliveries
GROUP BY match_phase
ORDER BY run_rate_rpo ASC;`,
  },
];

const WORKFLOW_STEPS = [
  { num: "01", title: "Ingest", detail: "CSV, JSON & relational schemas" },
  { num: "02", title: "Clean", detail: "Null audits, types & outlier checks" },
  { num: "03", title: "Analyze", detail: "SQL, Pandas & correlation EDA" },
  { num: "04", title: "Visualize", detail: "Power BI & interactive Recharts" },
  { num: "05", title: "Deliver", detail: "Executive findings & recommendations" },
];

export function AnalystSnapshot() {
  const reducedMotion = useReducedMotionSafe();
  const { pushToast } = useToast();
  const [selectedId, setSelectedId] = useState<string>(DATASET_SUMMARIES[0].id);
  const [copied, setCopied] = useState(false);

  const selected =
    DATASET_SUMMARIES.find((d) => d.id === selectedId) ?? DATASET_SUMMARIES[0];

  const handleCopySql = () => {
    navigator.clipboard.writeText(selected.sql);
    setCopied(true);
    pushToast("SQL query copied to clipboard", "success");
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="analytics-snapshot"
      className="relative z-10 w-full py-12 px-4 sm:px-6 lg:px-8 xl:pl-8 xl:pr-16 2xl:pl-10 2xl:pr-20"
    >
      <SectionHeader
        index="01"
        label="ANALYTICS OVERVIEW"
        title="Cross-Dataset Portfolio Snapshot"
        subtitle="Executive BI summary of 198,434 verified records analyzed across four real-world exploratory projects."
        rightSlot={
          <Link
            href="/data-lab"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] font-mono text-xs font-semibold transition-colors whitespace-nowrap"
          >
            Open Full Data Lab
            <ArrowRight size={13} />
          </Link>
        }
      />

      {/* 5-Stage Data Analyst Workflow Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-6">
        {WORKFLOW_STEPS.map((step) => (
          <div
            key={step.num}
            className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-1)] flex flex-col gap-1"
          >
            <span className="font-mono text-[10px] text-[var(--accent)] font-semibold">
              {step.num} · {step.title.toUpperCase()}
            </span>
            <span className="text-xs text-[var(--text-1)] leading-snug">
              {step.detail}
            </span>
          </div>
        ))}
      </div>

      {/* 2x2 BI Executive Bento Grid */}
      <motion.div
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reducedMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-5"
      >
        {/* Chart 1: Portfolio Record Volume */}
        <GlowCard>
          <div className="p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-0.5">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-2)]">
                  <Database size={12} className="text-[var(--accent)]" />
                  Total Portfolio Footprint
                </span>
                <div className="font-heading text-2xl font-bold text-[var(--text-0)] tabular-nums">
                  <CountUp end={198434} suffix=" records" />
                </div>
              </div>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                4 datasets
              </span>
            </div>

            <Bar
              data={[
                { label: "Ola/Uber", value: 103024, color: "var(--accent)" },
                { label: "Delhi AQI", value: 52560, color: "var(--series-muted)" },
                { label: "Footwear", value: 30000, color: "var(--series-soft)" },
                { label: "T20 WC 24", value: 12850, color: "var(--series-soft)" },
              ]}
              primaryLabel="Verified Rows"
              height={190}
            />
          </div>
        </GlowCard>

        {/* Chart 2: Ola / Uber Fulfillment Audit */}
        <GlowCard>
          <div className="p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-0.5">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-2)]">
                  <PieChart size={12} className="text-[var(--accent)]" />
                  Ola / Uber Booking Outcomes
                </span>
                <div className="font-heading text-2xl font-bold text-[var(--text-0)] tabular-nums">
                  62.1% <span className="text-sm font-mono font-normal text-[var(--text-2)]">completed</span>
                </div>
              </div>
              <span className="font-mono text-[10px] text-[var(--text-2)]">
                103,024 rows
              </span>
            </div>

            <Bar
              data={[
                { label: "Success", value: 62.1, color: "var(--accent)" },
                { label: "Driver Cancel", value: 17.9, color: "var(--series-muted)" },
                { label: "Cust Cancel", value: 10.2, color: "var(--series-soft)" },
                { label: "No Driver", value: 9.8, color: "var(--series-soft)" },
              ]}
              primaryLabel="Share %"
              unitSuffix="%"
              horizontal
              height={190}
            />
          </div>
        </GlowCard>

        {/* Chart 3: Sports Footwear Category Share */}
        <GlowCard>
          <div className="p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-0.5">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-2)]">
                  <BarChart3 size={12} className="text-[var(--accent)]" />
                  Footwear Category Volume Share
                </span>
                <div className="font-heading text-2xl font-bold text-[var(--text-0)] tabular-nums">
                  $9.08M <span className="text-sm font-mono font-normal text-[var(--text-2)]">gross revenue</span>
                </div>
              </div>
              <span className="font-mono text-[10px] text-[var(--text-2)]">
                30,000 orders
              </span>
            </div>

            <Bar
              data={[
                { label: "Running", value: 36, color: "var(--accent)" },
                { label: "Lifestyle", value: 30, color: "var(--series-muted)" },
                { label: "Training", value: 18, color: "var(--series-soft)" },
                { label: "Basketball", value: 16, color: "var(--series-soft)" },
              ]}
              primaryLabel="Order Share %"
              unitSuffix="%"
              height={190}
            />
          </div>
        </GlowCard>

        {/* Chart 4: T20 World Cup Phase Run-Rate */}
        <GlowCard>
          <div className="p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-0.5">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-2)]">
                  <TrendingUp size={12} className="text-[var(--accent)]" />
                  ICC T20 WC 2024 Scoring Velocity
                </span>
                <div className="font-heading text-2xl font-bold text-[var(--text-0)] tabular-nums">
                  9.8 RPO <span className="text-sm font-mono font-normal text-[var(--text-2)]">death overs</span>
                </div>
              </div>
              <span className="font-mono text-[10px] text-[var(--text-2)]">
                12,850 balls
              </span>
            </div>

            <Bar
              data={[
                { label: "Powerplay (1-6)", value: 6.8, color: "var(--series-soft)" },
                { label: "Middle (7-15)", value: 7.4, color: "var(--series-muted)" },
                { label: "Death (16-20)", value: 9.8, color: "var(--accent)" },
              ]}
              primaryLabel="Run Rate"
              unitSuffix=" RPO"
              height={190}
            />
          </div>
        </GlowCard>
      </motion.div>

      {/* Interactive SQL Summary Explorer */}
      <GlowCard className="mt-5">
        <div className="px-4 py-3 border-b border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {DATASET_SUMMARIES.map((ds) => {
              const active = ds.id === selected.id;
              return (
                <button
                  key={ds.id}
                  type="button"
                  onClick={() => setSelectedId(ds.id)}
                  className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-colors ${
                    active
                      ? "bg-[var(--accent)] text-[var(--on-accent)] font-bold"
                      : "text-[var(--text-1)] hover:text-[var(--text-0)] hover:bg-[var(--bg-2)]"
                  }`}
                >
                  {ds.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleCopySql}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[var(--border)] hover:border-[var(--accent-border)] font-mono text-[11px] text-[var(--text-1)] hover:text-[var(--accent)] transition-colors"
          >
            {copied ? <Check size={12} className="text-[var(--accent)]" /> : <Copy size={12} />}
            {copied ? "Copied" : "Copy SQL"}
          </button>
        </div>

        <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 rounded-xl border border-[var(--border)] bg-[var(--bg-0)] p-4 overflow-x-auto">
            <pre className="font-mono text-xs leading-relaxed text-[var(--text-0)] whitespace-pre">
              {selected.sql}
            </pre>
          </div>
          <div className="lg:col-span-5 space-y-2">
            <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--accent)] font-semibold">
              <span>KEY TAKEAWAY</span>
              <span className="text-[var(--text-2)] font-normal">· {selected.records}</span>
            </div>
            <p className="text-sm text-[var(--text-1)] leading-relaxed">
              {selected.finding}
            </p>
            <div className="pt-1">
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-0)] hover:text-[var(--accent)] transition-colors"
              >
                Read full case study
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </GlowCard>
    </section>
  );
}
