"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Terminal, Play, FileText, CheckCircle2, Code2, RotateCcw, Database, BarChart3, Braces } from "lucide-react";
import { personalInfo } from "@/data/resumeData";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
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
  "Software Engineering Candidate & Data Analyst",
  "Python · SQL · Exploratory Data Analysis",
  "BI Dashboards & Interactive Data Apps",
];

const TERMINAL_STEPS = [
  { text: "$ python -m pipelines.run_lifecycle --env production", color: "text-[#38BDF8]" },
  { text: "✓ Initialized OOP software pipeline & architecture", color: "text-[#00F5A0]" },
  { text: "✓ Ingested 103,024 records & engineered analytical features", color: "text-[#00F5A0]" },
  { text: "✓ Supervised ML pipelines: Churn prediction & sales forecasting", color: "text-[#10B981]" },
  { text: "✓ Benchmarked precision, recall & F1 classification baselines", color: "text-[#38BDF8]" },
  { text: "✓ Integrated responsive React + Recharts dashboard front end", color: "text-[#00F5A0]" },
  { text: "✓ Validated end-to-end deployment & usability metrics", color: "text-[#00F5A0]" },
];

const KEY_TERMS = new Set(["Python", "SQL", "Pandas", "Exploratory Data Analysis (EDA)", "Power BI"]);

function renderHighlightedBio(bio: string): React.ReactNode[] {
  const regex = /(Python|SQL|Pandas|Exploratory Data Analysis \(EDA\)|Power BI)/g;
  const parts = bio.split(regex);
  return parts.map((part, idx) =>
    KEY_TERMS.has(part) ? (
      <span
        key={idx}
        className="inline-flex items-center px-1.5 py-0.5 mx-0.5 rounded-md border border-[var(--border)] bg-[var(--bg-2)]/85 font-mono text-[11px] sm:text-xs text-[var(--green)] hover:border-[var(--green)]/60 transition-colors"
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
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [cockpitTab, setCockpitTab] = useState<"terminal" | "eda" | "schema">("terminal");

  useEffect(() => {
    if (reducedMotion || !terminalInView) return;

    const timers = TERMINAL_STEPS.slice(1).map((_, idx) =>
      window.setTimeout(() => {
        setVisibleLines(idx + 2);
      }, (idx + 1) * 280)
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [terminalInView, runId, reducedMotion]);

  const replayTerminal = () => {
    setVisibleLines(1);
    setRunId((n) => n + 1);
  };

  const handleFrameMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - (rect.left + rect.width / 2)) / rect.width;
    const ny = (e.clientY - (rect.top + rect.height / 2)) / rect.height;
    setParallax({ x: nx * 10, y: ny * 10 });
  };

  const shownCount = reducedMotion ? TERMINAL_STEPS.length : visibleLines;
  const terminalDone = shownCount >= TERMINAL_STEPS.length;
  const ringRadius = 8.5;
  const ringCirc = 2 * Math.PI * ringRadius;

  return (
    <section
      id="overview"
      className="relative z-10 w-full max-w-7xl mx-auto pt-24 sm:pt-28 pb-14 px-4 sm:px-6 lg:px-10"
    >
      {/* Pro Max Hero Mesh Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-1/4 w-[36rem] h-[18rem] -translate-x-1/2 rounded-full blur-[110px] opacity-[0.14]"
        style={{ background: "radial-gradient(circle, #00F5A0 0%, #38BDF8 48%, transparent 75%)" }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column */}
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-5"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--green)] font-semibold">
              {"// 00 — OVERVIEW"}
            </span>
            <Badge category="data">SVCE · CLASS OF 2028</Badge>
            <Badge category="web">ANALYST WORKBENCH v2</Badge>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] text-[var(--text-0)] leading-[1.06]">
              Hi, I&apos;m{" "}
              <span className="text-signature-gradient">Aneesh Kashyap</span>
            </h1>

            <div className="min-h-[2rem] flex items-center gap-2 font-mono text-base sm:text-xl text-[var(--blue)] font-semibold">
              <span className="text-[var(--green)] select-none">&gt;_</span>
              <Typewriter phrases={ROTATING_ROLES} />
            </div>

            <p className="text-sm sm:text-base text-[var(--text-1)] leading-relaxed max-w-2xl">
              {renderHighlightedBio(personalInfo.bio)}
            </p>

            <p className="font-mono text-xs text-[var(--text-2)]">
              {personalInfo.tagline}
            </p>
          </div>

          {/* 4 Verified KPI Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            <KpiCard
              label="Academics"
              value={8.1}
              decimals={1}
              suffix=" CGPA"
              delta="Sem 5 / 8"
              sublabel="B.E. CSE · SVCE"
              sparkline={[7.6, 7.8, 7.9, 8.0, 8.1]}
              accentColor="#00F5A0"
            />
            <KpiCard
              label="Projects"
              value={4}
              suffix="+ Projects"
              delta="Verified EDA"
              sublabel="Dashboards & Apps"
              sparkline={[1, 2, 3, 4]}
              accentColor="#38BDF8"
            />
            <KpiCard
              label="Internships"
              value={2}
              suffix=" Roles"
              delta="ML & Analytics"
              sublabel="Future Interns · 3Skill"
              sparkline={[1, 1, 2, 2]}
              accentColor="#10B981"
            />
            <KpiCard
              label="Leadership"
              staticValue="ACM Chair"
              delta="2026–27"
              sublabel="SVCE Student Chapter"
              sparkline={[25, 45, 70, 95]}
              accentColor="#00F5A0"
            />
          </div>

          {/* CTA Strip */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button variant="primary" size="lg" href="#projects" showArrow>
              <Play size={14} className="fill-current" />
              View Projects
            </Button>

            <Button
              variant="secondary"
              size="lg"
              href="#playground"
              className="border-[#38BDF8]/40 hover:border-[#00F5A0]"
            >
              Explore Data Lab
            </Button>

            <button
              type="button"
              onClick={onOpenAtsScore}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-[#00F5A0]/35 bg-[#00F5A0]/10 hover:bg-[#00F5A0]/20 text-[var(--green)] font-mono text-xs sm:text-sm font-semibold transition-colors tabular-nums"
            >
              <svg width="20" height="20" viewBox="0 0 22 22" className="-rotate-90 shrink-0" aria-hidden="true">
                <circle
                  cx="11"
                  cy="11"
                  r={ringRadius}
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.2"
                  strokeWidth="2.2"
                />
                <motion.circle
                  cx="11"
                  cy="11"
                  r={ringRadius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeDasharray={ringCirc}
                  initial={{ strokeDashoffset: reducedMotion ? ringCirc * 0.06 : ringCirc }}
                  animate={{ strokeDashoffset: ringCirc * 0.06 }}
                  transition={{ duration: reducedMotion ? 0 : 1.0, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
              <span>ATS 94%</span>
            </button>

            <Button variant="ghost" onClick={onOpenResume}>
              <FileText size={14} />
              Resume (CV)
            </Button>
          </div>
        </motion.div>

        {/* Right Column: Data-Framed Circular Portrait + Terminal */}
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.12 }}
          className="lg:col-span-5 space-y-4"
        >
          {/* Data-Framed Circular Portrait */}
          <GlowCard>
            <div
              onMouseMove={handleFrameMove}
              onMouseLeave={() => setParallax({ x: 0, y: 0 })}
              className="relative p-6 flex items-center justify-center min-h-[218px]"
            >
              {/* Corner brackets */}
              <span aria-hidden="true" className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#00F5A0]/65" />
              <span aria-hidden="true" className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[#38BDF8]/65" />
              <span aria-hidden="true" className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-[#38BDF8]/65" />
              <span aria-hidden="true" className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#00F5A0]/65" />

              {/* Floating Mono Chips */}
              <div
                style={
                  reducedMotion
                    ? undefined
                    : { transform: `translate3d(${parallax.x * -0.5}px, ${parallax.y * -0.5}px, 0)` }
                }
                className="absolute top-4 left-5 transition-transform duration-200"
              >
                <Badge category="data" tooltip="Flagship dataset shape">
                  df.shape → (103024, 21)
                </Badge>
              </div>
              <div
                style={
                  reducedMotion
                    ? undefined
                    : { transform: `translate3d(${parallax.x * 0.6}px, ${parallax.y * -0.4}px, 0)` }
                }
                className="hidden sm:block absolute top-4 right-5 transition-transform duration-200"
              >
                <Badge category="web" tooltip="Relational querying & aggregation">SQL · Pandas</Badge>
              </div>
              <div
                style={
                  reducedMotion
                    ? undefined
                    : { transform: `translate3d(${parallax.x * -0.4}px, ${parallax.y * 0.6}px, 0)` }
                }
                className="hidden sm:block absolute bottom-4 left-5 transition-transform duration-200"
              >
                <Badge category="ml" tooltip="Interactive BI reporting">Power BI</Badge>
              </div>
              <div
                style={
                  reducedMotion
                    ? undefined
                    : { transform: `translate3d(${parallax.x * 0.5}px, ${parallax.y * 0.5}px, 0)` }
                }
                className="absolute bottom-4 right-5 transition-transform duration-200"
              >
                <Badge category="web" tooltip="Frontend & TypeScript">React · TS</Badge>
              </div>

              {/* Circular Portrait with Rotating Gradient Ring */}
              <div className="relative p-[3px] rounded-full shadow-[0_0_28px_rgba(0,245,160,0.3)]">
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 rounded-full bg-signature-gradient ${
                    reducedMotion ? "" : "animate-[spin_10s_linear_infinite]"
                  }`}
                />
                <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden bg-[var(--bg-0)] border-2 border-[var(--bg-0)]">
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
            </div>
          </GlowCard>

          {/* Interactive Pro Max Cockpit: Terminal | EDA Preview | Schema */}
          <div ref={terminalElRef}>
            <GlowCard>
              <div className="flex items-center justify-between gap-2 px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-1)]/90">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]/85" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#38BDF8]/85" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#00F5A0]/85" />
                  <div className="flex items-center gap-1 ml-1 p-0.5 rounded-lg border border-[var(--border)] bg-[var(--bg-0)] font-mono text-[10px]">
                    {[
                      { id: "terminal" as const, label: "bash", icon: <Terminal size={10} /> },
                      { id: "eda" as const, label: "eda_chart", icon: <BarChart3 size={10} /> },
                      { id: "schema" as const, label: "profile.json", icon: <Braces size={10} /> },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setCockpitTab(tab.id)}
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md transition-colors ${
                          cockpitTab === tab.id
                            ? "bg-signature-gradient text-[#030712] font-bold"
                            : "text-[var(--text-2)] hover:text-[var(--text-0)]"
                        }`}
                      >
                        {tab.icon}
                        <span>{tab.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="px-2 py-0.5 rounded border border-[#00F5A0]/35 bg-[#00F5A0]/10 font-mono text-[10px] text-[var(--green)] font-semibold">
                    Verified Run
                  </span>
                  {cockpitTab === "terminal" && (
                    <button
                      type="button"
                      onClick={replayTerminal}
                      aria-label="Replay terminal sequence"
                      className="inline-flex items-center gap-1 p-1 rounded border border-[var(--border)] font-mono text-[10px] text-[var(--text-2)] hover:text-[var(--green)]"
                    >
                      <RotateCcw size={10} />
                    </button>
                  )}
                </div>
              </div>

              {cockpitTab === "terminal" && (
                <div
                  onClick={replayTerminal}
                  className="cursor-pointer p-4 font-mono text-[11px] sm:text-xs space-y-1.5 min-h-[205px]"
                  title="Click to replay terminal pipeline"
                >
                  <div className="text-[var(--text-2)] text-[10px]">
                    # Full-Lifecycle Software &amp; ML Pipeline Execution
                  </div>

                  {TERMINAL_STEPS.map((line, idx) => (
                    <div
                      key={line.text}
                      className={`flex items-start gap-2 transition-opacity duration-200 ${
                        idx < shownCount ? "opacity-100" : "opacity-15"
                      } ${line.color}`}
                    >
                      <span className="text-[var(--text-2)] select-none">&gt;</span>
                      <span>{line.text}</span>
                    </div>
                  ))}

                  <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between text-[10px]">
                    <span className="inline-flex items-center gap-1.5 text-[var(--text-1)]">
                      <Code2 size={12} className="text-[var(--blue)]" />
                      Python · C++ · React · Scikit-learn
                      {!reducedMotion && (
                        <span
                          aria-hidden="true"
                          className="inline-block w-1.5 h-3 bg-[var(--green)] animate-pulse ml-1"
                        />
                      )}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[var(--green)]">
                      <CheckCircle2 size={11} />
                      {terminalDone ? "Lifecycle complete" : "Running..."}
                    </span>
                  </div>
                </div>
              )}

              {cockpitTab === "eda" && (
                <div className="p-4 space-y-2 min-h-[205px]">
                  <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-2)]">
                    <span>Ola/Uber Cancellation Split (%)</span>
                    <span className="text-[var(--green)]">37.9% total</span>
                  </div>
                  <Bar
                    data={[
                      { label: "Driver", value: 17.9, color: "#00F5A0" },
                      { label: "Customer", value: 10.2, color: "#38BDF8" },
                      { label: "No Driver", value: 9.8, color: "#2563EB" },
                    ]}
                    primaryLabel="Cancellation %"
                    unitSuffix="%"
                    height={155}
                  />
                </div>
              )}

              {cockpitTab === "schema" && (
                <pre className="p-4 font-mono text-[11px] leading-relaxed text-[var(--text-1)] min-h-[205px] overflow-x-auto">
                  <code>{`{
  "candidate": "Aneesh Kashyap K S",
  "degree": "B.E. CSE (2024–2028) · SVCE",
  "cgpa": 8.1,
  "ats_score": "94%",
  "leadership": "ACM Membership Chair (2026-27)",
  "stack": ["Python", "SQL", "Pandas", "Power BI", "React"]
}`}</code>
                </pre>
              )}
            </GlowCard>
          </div>
        </motion.div>
      </div>

      {/* Pro Max Dataset Telemetry Bar */}
      <motion.div
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : 0.22 }}
        className="mt-8"
      >
        <GlowCard>
          <div className="px-4 py-3.5 grid grid-cols-2 lg:grid-cols-4 gap-4 divide-y sm:divide-y-0 lg:divide-x divide-[var(--border)]">
            {[
              { dataset: "ola_uber.csv", count: 103024, suffix: " records", note: "37.9% cancellation audit" },
              { dataset: "delhi_aqi.csv", count: 52560, suffix: " readings", note: "r = -0.78 temp correlation" },
              { dataset: "footwear.csv", count: 30000, suffix: " orders", note: "$3.45M top SKU category" },
              { dataset: "t20_wc24.csv", count: 12850, suffix: " deliveries", note: "9.8 RPO death-over surge" },
            ].map((item) => (
              <a
                key={item.dataset}
                href="#playground"
                className="flex items-center justify-between gap-2 lg:pl-4 first:lg:pl-0 pt-2 sm:pt-0 group"
              >
                <div className="min-w-0 font-mono">
                  <span className="inline-flex items-center gap-1 text-[10px] text-[var(--blue)]">
                    <Database size={10} />
                    {item.dataset}
                  </span>
                  <div className="text-sm sm:text-base font-bold text-[var(--green)] tabular-nums">
                    <CountUp end={item.count} suffix={item.suffix} />
                  </div>
                  <span className="text-[10px] text-[var(--text-2)] block truncate">
                    {item.note}
                  </span>
                </div>
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--green)]/70 group-hover:scale-150 group-hover:bg-[var(--green)] transition-transform shrink-0" />
              </a>
            ))}
          </div>
        </GlowCard>
      </motion.div>
    </section>
  );
}
