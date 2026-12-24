"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Terminal,
  Play,
  FileText,
  CheckCircle2,
  RotateCcw,
  BarChart3,
  ArrowUpRight,
  Download,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { personalInfo } from "@/data/resumeData";
import { Button } from "@/components/ui/Button";
import { GlowCard } from "@/components/ui/GlowCard";
import { KpiCard } from "@/components/ui/KpiCard";
import { CountUp } from "@/components/ui/CountUp";
import { Typewriter } from "@/components/ui/Typewriter";
import { Bar } from "@/components/charts/Bar";
import { useInViewOnce, useReducedMotionSafe } from "@/lib/hooks";

interface HeroProps {
  onOpenResume: () => void;
  onOpenAtsScore: () => void;
}

const ROTATING_ROLES = [
  "Software Engineering · Data Analytics · AI/ML",
  "Python · SQL · Exploratory Data Analysis",
  "BI Dashboards & Interactive Data Apps",
];

const TERMINAL_STEPS = [
  { text: "$ python -m pipelines.run_lifecycle --env production", accent: false },
  { text: "✓ Initialized OOP software pipeline & architecture", accent: true },
  { text: "✓ Ingested 103,024 records & engineered analytical features", accent: true },
  { text: "✓ Supervised ML pipelines: Churn prediction & sales forecasting", accent: false },
  { text: "✓ Benchmarked precision, recall & F1 classification baselines", accent: false },
  { text: "✓ Integrated responsive React + Recharts dashboard front end", accent: true },
  { text: "✓ Validated end-to-end deployment & usability metrics", accent: true },
];

const KEY_TERMS = new Set(["Python", "SQL", "Pandas", "Exploratory Data Analysis (EDA)", "Power BI"]);

function renderHighlightedBio(bio: string): React.ReactNode[] {
  const regex = /(Python|SQL|Pandas|Exploratory Data Analysis \(EDA\)|Power BI)/g;
  const parts = bio.split(regex);
  return parts.map((part, idx) =>
    KEY_TERMS.has(part) ? (
      <span
        key={idx}
        className="font-medium text-[var(--text-0)] underline decoration-[var(--accent)]/60 underline-offset-4"
      >
        {part}
      </span>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

export function Hero({ onOpenResume, onOpenAtsScore }: HeroProps) {
  const reducedMotion = useReducedMotionSafe();
  const { ref: terminalElRef, inView: terminalInView } = useInViewOnce<HTMLDivElement>();
  const [runId, setRunId] = useState(0);
  const [visibleLines, setVisibleLines] = useState(1);
  const [consoleTab, setConsoleTab] = useState<"terminal" | "chart">("terminal");

  useEffect(() => {
    if (reducedMotion || !terminalInView) return;

    const timers = TERMINAL_STEPS.slice(1).map((_, idx) =>
      window.setTimeout(() => {
        setVisibleLines(idx + 2);
      }, (idx + 1) * 260)
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [terminalInView, runId, reducedMotion]);

  const replayTerminal = () => {
    setVisibleLines(1);
    setRunId((n) => n + 1);
  };

  const shownCount = reducedMotion ? TERMINAL_STEPS.length : visibleLines;
  const terminalDone = shownCount >= TERMINAL_STEPS.length;
  const ringRadius = 8.5;
  const ringCirc = 2 * Math.PI * ringRadius;

  return (
    <section
      id="overview"
      className="relative z-10 w-full pt-28 sm:pt-32 pb-16 px-4 sm:px-6 lg:px-8 xl:pl-8 xl:pr-16 2xl:pl-10 2xl:pr-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-12 items-start">
        {/* Left Editorial Column */}
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-2)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
            <span>00</span>
            <span className="opacity-40">/</span>
            <span>Overview · SVCE Class of 2028</span>
          </div>

          <div className="space-y-4">
            <h1 className="font-heading text-5xl sm:text-6xl xl:text-[4.65rem] font-bold tracking-[-0.035em] text-[var(--text-0)] leading-[1.03]">
              Hi, I&apos;m{" "}
              <span className="text-[var(--text-0)]">
                Aneesh Kashyap<span className="text-[var(--accent)]">.</span>
              </span>
            </h1>

            <div className="min-h-[2rem] flex items-center gap-2 font-mono text-sm sm:text-lg text-[var(--accent)] font-medium">
              <Typewriter phrases={ROTATING_ROLES} />
            </div>

            <p className="text-sm sm:text-base text-[var(--text-1)] leading-[1.7] max-w-3xl">
              {renderHighlightedBio(personalInfo.bio)}
            </p>

            <p className="font-mono text-xs text-[var(--text-2)]">
              {personalInfo.tagline}
            </p>
          </div>

          {/* 4 Verified KPI Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-2">
            <KpiCard
              label="Academics"
              value={8.1}
              decimals={1}
              suffix=" CGPA"
              delta="Sem 5 / 8"
              sublabel="B.E. CSE · SVCE"
              sparkline={[7.6, 7.8, 7.9, 8.0, 8.1]}
            />
            <KpiCard
              label="Projects"
              value={4}
              suffix="+ Projects"
              delta="Verified"
              sublabel="Dashboards & Apps"
              sparkline={[1, 2, 3, 4]}
            />
            <KpiCard
              label="Internships"
              value={2}
              suffix=" Roles"
              delta="2025"
              sublabel="Future Interns · 3Skill"
              sparkline={[1, 1, 2, 2]}
            />
            <KpiCard
              label="Leadership"
              staticValue="ACM Chair"
              delta="2026–27"
              sublabel="SVCE Chapter"
              sparkline={[25, 45, 70, 95]}
            />
          </div>

          {/* CTA Strip */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button variant="primary" size="lg" href="/projects" showArrow>
              <Play size={13} className="fill-current" />
              Explore Projects
            </Button>

            <a
              href="/Aneesh_Kashyap_Resume.pdf"
              download="Aneesh_Kashyap_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-1)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-2)] text-[var(--text-0)] font-mono text-xs sm:text-sm font-medium transition-colors"
            >
              <Download size={14} />
              Download Resume
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-1)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-2)] text-[var(--text-0)] font-mono text-xs sm:text-sm transition-colors"
            >
              <GithubIcon size={15} />
              <span className="hidden sm:inline">GitHub</span>
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-1)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-2)] text-[var(--text-0)] font-mono text-xs sm:text-sm transition-colors"
            >
              <LinkedinIcon size={15} />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>

            <button
              type="button"
              onClick={onOpenAtsScore}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-1)] hover:border-[var(--accent-border)] text-[var(--text-0)] font-mono text-xs sm:text-sm font-medium transition-colors tabular-nums"
              title="Inspect ATS 94% Diagnostic"
            >
              <svg width="16" height="16" viewBox="0 0 22 22" className="-rotate-90 shrink-0" aria-hidden="true">
                <circle
                  cx="11"
                  cy="11"
                  r={ringRadius}
                  fill="none"
                  stroke="var(--bg-2)"
                  strokeWidth="2.4"
                />
                <motion.circle
                  cx="11"
                  cy="11"
                  r={ringRadius}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeDasharray={ringCirc}
                  initial={{ strokeDashoffset: reducedMotion ? ringCirc * 0.06 : ringCirc }}
                  animate={{ strokeDashoffset: ringCirc * 0.06 }}
                  transition={{ duration: reducedMotion ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
              <span>ATS 94%</span>
            </button>

            <Button variant="ghost" onClick={onOpenResume}>
              <FileText size={14} />
              View CV
            </Button>
          </div>
        </motion.div>

        {/* Right Column: Minimal Circular Portrait + Quiet Console */}
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.1 }}
          className="lg:col-span-5 space-y-4"
        >
          {/* Minimal Circular Portrait Card */}
          <GlowCard>
            <div className="p-6 flex flex-col sm:flex-row lg:flex-col items-center justify-center gap-5 text-center sm:text-left lg:text-center">
              <div className="p-[2px] rounded-full border border-[var(--accent-border)] bg-[var(--bg-0)] shrink-0">
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden bg-[var(--bg-2)]">
                  <Image
                    src="/profile/aneesh-kashyap.png"
                    alt="Aneesh Kashyap K S"
                    width={402}
                    height={402}
                    priority
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="font-heading text-lg font-semibold text-[var(--text-0)]">
                  {personalInfo.name}
                </div>
                <div className="font-mono text-xs text-[var(--text-2)]">
                  B.E. CSE · SVCE Chennai · Class of 2028
                </div>
                <div className="font-mono text-[11px] text-[var(--accent)] pt-0.5">
                  Python · SQL · Power BI · React
                </div>
              </div>
            </div>
          </GlowCard>

          {/* Clean Console (pipeline | telemetry) */}
          <div ref={terminalElRef}>
            <GlowCard>
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-2)]/40">
                <div className="flex items-center gap-1 p-0.5 rounded-lg border border-[var(--border)] bg-[var(--bg-0)] font-mono text-[10px]">
                  <button
                    type="button"
                    onClick={() => setConsoleTab("terminal")}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-colors ${
                      consoleTab === "terminal"
                        ? "bg-[var(--accent-soft)] text-[var(--accent)] font-semibold"
                        : "text-[var(--text-2)] hover:text-[var(--text-0)]"
                    }`}
                  >
                    <Terminal size={10} />
                    pipeline
                  </button>
                  <button
                    type="button"
                    onClick={() => setConsoleTab("chart")}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-colors ${
                      consoleTab === "chart"
                        ? "bg-[var(--accent-soft)] text-[var(--accent)] font-semibold"
                        : "text-[var(--text-2)] hover:text-[var(--text-0)]"
                    }`}
                  >
                    <BarChart3 size={10} />
                    telemetry
                  </button>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono text-[10px] text-[var(--accent)]">
                    Verified Run
                  </span>
                  {consoleTab === "terminal" && (
                    <button
                      type="button"
                      onClick={replayTerminal}
                      aria-label="Replay pipeline execution"
                      className="p-1 rounded border border-[var(--border)] text-[var(--text-2)] hover:text-[var(--text-0)]"
                    >
                      <RotateCcw size={10} />
                    </button>
                  )}
                </div>
              </div>

              {consoleTab === "terminal" ? (
                <div
                  onClick={replayTerminal}
                  className="p-4 font-mono text-[11px] sm:text-xs space-y-1.5 min-h-[208px] cursor-pointer"
                  title="Click to replay"
                >
                  {TERMINAL_STEPS.map((line, idx) => (
                    <div
                      key={line.text}
                      className={`flex items-start gap-2 transition-opacity duration-200 ${
                        idx < shownCount ? "opacity-100" : "opacity-15"
                      } ${line.accent ? "text-[var(--text-0)]" : "text-[var(--text-2)]"}`}
                    >
                      <span className="text-[var(--accent)] select-none">&gt;</span>
                      <span>{line.text}</span>
                    </div>
                  ))}

                  <div className="pt-2.5 border-t border-[var(--border)] flex items-center justify-between text-[10px]">
                    <span className="text-[var(--text-2)]">
                      Python · C++ · React · Scikit-learn
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent)]">
                      <CheckCircle2 size={11} />
                      {terminalDone ? "Complete" : "Running"}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="p-4 min-h-[208px] space-y-2">
                  <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-2)]">
                    <span>Ola/Uber Cancellation Split (37.9% total)</span>
                    <span className="text-[var(--accent)]">103,024 rows</span>
                  </div>
                  <Bar
                    data={[
                      { label: "Driver Drop", value: 17.9, color: "var(--accent)" },
                      { label: "Cust Cancel", value: 10.2, color: "var(--series-muted)" },
                      { label: "No Driver", value: 9.8, color: "var(--series-soft)" },
                    ]}
                    primaryLabel="Cancellation %"
                    unitSuffix="%"
                    height={165}
                  />
                </div>
              )}
            </GlowCard>
          </div>
        </motion.div>
      </div>

      {/* Minimalist Dataset Telemetry Strip */}
      <motion.div
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : 0.18 }}
        className="mt-10"
      >
        <GlowCard>
          <div className="px-5 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 divide-y sm:divide-y-0 lg:divide-x divide-[var(--border)]">
            {[
              { dataset: "Ola / Uber Bookings", count: 103024, suffix: " records", note: "37.9% cancellation audit" },
              { dataset: "Delhi Weather & AQI", count: 52560, suffix: " readings", note: "r = -0.78 temp correlation" },
              { dataset: "Sports Footwear Sales", count: 30000, suffix: " orders", note: "$3.45M top SKU category" },
              { dataset: "ICC T20 World Cup 24", count: 12850, suffix: " deliveries", note: "9.8 RPO death-over surge" },
            ].map((item) => (
              <Link
                key={item.dataset}
                href="/data-lab"
                className="flex items-center justify-between gap-2 lg:pl-5 first:lg:pl-0 pt-3 sm:pt-0 group"
              >
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-2)] block truncate">
                    {item.dataset}
                  </span>
                  <div className="font-heading text-lg font-bold text-[var(--text-0)] tabular-nums mt-0.5">
                    <CountUp end={item.count} suffix={item.suffix} />
                  </div>
                  <span className="font-mono text-[11px] text-[var(--text-2)] block truncate">
                    {item.note}
                  </span>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-[var(--text-2)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                />
              </Link>
            ))}
          </div>
        </GlowCard>
      </motion.div>
    </section>
  );
}
