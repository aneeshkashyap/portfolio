"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Terminal, Database, FileText, CheckCircle2, Code2, RotateCcw } from "lucide-react";
import { personalInfo } from "@/data/resumeData";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { GlowCard } from "@/components/ui/GlowCard";
import { KpiCard } from "@/components/ui/KpiCard";
import { Typewriter } from "@/components/ui/Typewriter";
import { useInViewOnce, useReducedMotionSafe } from "@/lib/hooks";

interface HeroProps {
  onOpenResume: () => void;
  onOpenAtsScore: () => void;
}

const ROTATING_ROLES = [
  "Software Engineering Candidate",
  "Data Analyst",
  "CS Student",
];

const TERMINAL_STEPS = [
  { text: "$ python -m pipelines.run_lifecycle --env production", color: "text-[var(--cyan)]" },
  { text: "✓ Initialized OOP software pipeline & architecture", color: "text-[var(--green)]" },
  { text: "✓ Ingested 103,024 records & engineered analytical features", color: "text-[var(--green)]" },
  { text: "✓ Supervised ML pipelines: Churn prediction & sales forecasting", color: "text-[var(--green)]" },
  { text: "✓ Benchmarked precision, recall & F1 classification baselines", color: "text-[var(--blue)]" },
  { text: "✓ Integrated responsive React + Recharts dashboard front end", color: "text-[var(--green)]" },
  { text: "✓ Validated end-to-end deployment & usability metrics", color: "text-[var(--green)]" },
];

const KEY_TERMS = new Set(["Python", "SQL", "Pandas", "Exploratory Data Analysis (EDA)", "Power BI"]);

function renderHighlightedBio(bio: string): React.ReactNode[] {
  const regex = /(Python|SQL|Pandas|Exploratory Data Analysis \(EDA\)|Power BI)/g;
  const parts = bio.split(regex);
  return parts.map((part, idx) =>
    KEY_TERMS.has(part) ? (
      <span
        key={idx}
        className="inline-flex items-center px-1.5 py-0.5 mx-0.5 rounded-md border border-[var(--border)] bg-[var(--bg-2)]/80 font-mono text-[11px] sm:text-xs text-[var(--green)] hover:border-[var(--green)]/60 transition-colors"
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

  useEffect(() => {
    if (reducedMotion || !terminalInView) return;

    const timers = TERMINAL_STEPS.slice(1).map((_, idx) =>
      window.setTimeout(() => {
        setVisibleLines(idx + 2);
      }, (idx + 1) * 290)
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
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column */}
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 space-y-5"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--green)] font-semibold">
              {"// AVAILABLE FOR INTERNSHIPS"}
            </span>
            <Badge category="data">SVCE · CLASS OF 2028</Badge>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.45rem] font-bold tracking-tight text-[var(--text-0)] leading-[1.08]">
              Hi, I&apos;m{" "}
              <span className="text-signature-gradient">Aneesh Kashyap</span>
            </h1>

            <div className="min-h-[2rem] flex items-center gap-2 font-mono text-base sm:text-xl text-[var(--cyan)] font-semibold">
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
              sublabel="Sem 5 · SVCE"
              sparkline={[7.6, 7.8, 7.9, 8.0, 8.1]}
              accentColor="#10F5A0"
            />
            <KpiCard
              label="Projects"
              value={4}
              suffix="+ Projects"
              sublabel="EDA & Dashboards"
              sparkline={[1, 2, 3, 4]}
              accentColor="#22D3EE"
            />
            <KpiCard
              label="Internships"
              value={2}
              suffix=" Roles"
              sublabel="Future Interns & 3Skill"
              sparkline={[1, 1, 2, 2]}
              accentColor="#3B82F6"
            />
            <KpiCard
              label="Leadership"
              staticValue="ACM Chair"
              sublabel="SVCE Chapter 2026–27"
              sparkline={[25, 45, 70, 95]}
              accentColor="#10F5A0"
            />
          </div>

          {/* CTA Strip */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button variant="primary" size="lg" href="#projects" showArrow>
              <Database size={15} />
              View Projects
            </Button>

            <Button variant="secondary" size="lg" href="#playground">
              Explore Data Lab
            </Button>

            <button
              type="button"
              onClick={onOpenAtsScore}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-[var(--green)]/35 bg-[var(--green)]/10 hover:bg-[var(--green)]/20 text-[var(--green)] font-mono text-xs sm:text-sm font-semibold transition-colors tabular-nums"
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
                  transition={{ duration: reducedMotion ? 0 : 1.0, ease: [0.16, 1, 0.3, 1] }}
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
              className="relative p-6 flex items-center justify-center min-h-[210px]"
            >
              {/* Corner brackets */}
              <span aria-hidden="true" className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[var(--green)]/60" />
              <span aria-hidden="true" className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[var(--blue)]/60" />
              <span aria-hidden="true" className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-[var(--blue)]/60" />
              <span aria-hidden="true" className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[var(--green)]/60" />

              {/* Single pass scanning line on mount */}
              {!reducedMotion && (
                <motion.div
                  aria-hidden="true"
                  initial={{ top: "12%", opacity: 0.7 }}
                  animate={{ top: "88%", opacity: 0 }}
                  transition={{ duration: 1.4, ease: "easeInOut" }}
                  className="pointer-events-none absolute left-6 right-6 h-[2px] bg-signature-gradient z-20"
                />
              )}

              {/* Floating Parallax Mono Tags */}
              <div
                style={
                  reducedMotion
                    ? undefined
                    : { transform: `translate3d(${parallax.x * -0.6}px, ${parallax.y * -0.6}px, 0)` }
                }
                className="absolute top-5 left-6 transition-transform duration-200"
              >
                <Badge category="data" tooltip="Core analytics & OOP language">Python</Badge>
              </div>
              <div
                style={
                  reducedMotion
                    ? undefined
                    : { transform: `translate3d(${parallax.x * 0.7}px, ${parallax.y * -0.5}px, 0)` }
                }
                className="absolute top-5 right-6 transition-transform duration-200"
              >
                <Badge category="data" tooltip="Relational querying & aggregation">SQL</Badge>
              </div>
              <div
                style={
                  reducedMotion
                    ? undefined
                    : { transform: `translate3d(${parallax.x * -0.5}px, ${parallax.y * 0.7}px, 0)` }
                }
                className="absolute bottom-5 left-6 transition-transform duration-200"
              >
                <Badge category="ml" tooltip="Interactive BI reporting">Power BI</Badge>
              </div>
              <div
                style={
                  reducedMotion
                    ? undefined
                    : { transform: `translate3d(${parallax.x * 0.6}px, ${parallax.y * 0.6}px, 0)` }
                }
                className="absolute bottom-5 right-6 transition-transform duration-200"
              >
                <Badge category="web" tooltip="Frontend engineering">React</Badge>
              </div>

              {/* Circular Portrait */}
              <div className="p-[2px] rounded-full bg-signature-gradient shadow-[0_0_28px_-6px_rgba(16,245,160,0.45)]">
                <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden bg-[var(--bg-0)]">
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

          {/* Animated macOS/VS Code Terminal */}
          <div ref={terminalElRef}>
            <GlowCard>
              <div
                onClick={replayTerminal}
                className="cursor-pointer"
                title="Click to replay terminal pipeline"
              >
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-0)]/85">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FB7185]/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F5B83D]/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#10F5A0]/80" />
                    <span className="ml-1 font-mono text-[11px] text-[var(--text-1)] flex items-center gap-1.5">
                      <Terminal size={11} className="text-[var(--green)]" />
                      swe-pipeline ~ bash
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      replayTerminal();
                    }}
                    aria-label="Replay terminal sequence"
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-[var(--border)] font-mono text-[10px] text-[var(--text-2)] hover:text-[var(--green)]"
                  >
                    <RotateCcw size={10} />
                    Replay
                  </button>
                </div>

                <div className="p-4 font-mono text-[11px] sm:text-xs space-y-1.5 min-h-[195px]">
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
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[var(--green)]">
                      <CheckCircle2 size={11} />
                      {terminalDone ? "Lifecycle complete" : "Running..."}
                    </span>
                  </div>
                </div>
              </div>
            </GlowCard>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
