"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Terminal,
  Database,
  FileText,
  RotateCcw,
  CheckCircle2,
  Code2,
} from "lucide-react";
import { personalInfo } from "@/data/resumeData";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { KpiTile } from "@/components/ui/KpiTile";
import { Chip } from "@/components/ui/Chip";
import { useReducedMotionSafe } from "@/lib/hooks";

interface HeroProps {
  onOpenResume: () => void;
  onOpenAtsScore: () => void;
}

const ROTATING_ROLES = [
  "Data Analyst",
  "Software Engineering Candidate",
  "CS Student",
];

const TERMINAL_STEPS = [
  { text: "$ python -m pipelines.run_lifecycle --env production", color: "text-[#22D3EE]" },
  { text: "✓ Initialized OOP software pipeline & architecture", color: "text-[#34D399]" },
  { text: "✓ Ingested 103,024 records & engineered analytical features", color: "text-[#34D399]" },
  { text: "✓ Supervised ML pipelines: Churn prediction & sales forecasting", color: "text-[#34D399]" },
  { text: "✓ Benchmarked precision, recall & F1 classification baselines", color: "text-[#A78BFA]" },
  { text: "✓ Integrated responsive React + Recharts dashboard front end", color: "text-[#34D399]" },
  { text: "✓ Validated end-to-end deployment & usability metrics", color: "text-[#34D399]" },
];

export function Hero({ onOpenResume, onOpenAtsScore }: HeroProps) {
  const reducedMotion = useReducedMotionSafe();

  // Typewriter rotating role loop
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedChars, setTypedChars] = useState(ROTATING_ROLES[0].length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const currentRole = ROTATING_ROLES[roleIndex];

    const delay = deleting ? 36 : typedChars === currentRole.length ? 1650 : 62;
    const timer = window.setTimeout(() => {
      if (!deleting) {
        if (typedChars < currentRole.length) {
          setTypedChars((c) => c + 1);
        } else {
          setDeleting(true);
        }
      } else if (typedChars > 0) {
        setTypedChars((c) => c - 1);
      } else {
        setDeleting(false);
        setRoleIndex((i) => (i + 1) % ROTATING_ROLES.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [roleIndex, typedChars, deleting, reducedMotion]);

  // Live terminal replay state
  const [runId, setRunId] = useState(0);
  const [visibleLines, setVisibleLines] = useState(1);

  useEffect(() => {
    if (reducedMotion) return;
    const timers = TERMINAL_STEPS.slice(1).map((_, idx) =>
      window.setTimeout(() => {
        setVisibleLines(idx + 2);
      }, (idx + 1) * 320)
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [runId, reducedMotion]);

  const replayTerminal = () => {
    setVisibleLines(1);
    setRunId((n) => n + 1);
  };

  const shownLineCount = reducedMotion ? TERMINAL_STEPS.length : visibleLines;
  const terminalComplete = shownLineCount >= TERMINAL_STEPS.length;
  const terminalProgress = Math.round((shownLineCount / TERMINAL_STEPS.length) * 100);
  const displayedRole = reducedMotion
    ? "Data Analyst · Software Engineering Candidate · CS Student"
    : ROTATING_ROLES[roleIndex].slice(0, typedChars);

  return (
    <section
      id="overview"
      className="relative z-10 w-full max-w-7xl mx-auto pt-28 sm:pt-32 pb-14 px-4 sm:px-6 lg:px-10"
    >
      {/* Subtle decorative node-graph SVG behind Hero */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-24 w-72 h-72 opacity-20 hidden xl:block"
        viewBox="0 0 240 240"
      >
        <path
          d="M24 180 L76 118 L134 142 L198 56"
          fill="none"
          stroke="#22D3EE"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <circle cx="24" cy="180" r="3" fill="#22D3EE" />
        <circle cx="76" cy="118" r="3.5" fill="#34D399" />
        <circle cx="134" cy="142" r="3" fill="#A78BFA" />
        <circle cx="198" cy="56" r="4" fill="#FBBF24" />
      </svg>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Intro, Bio & CTAs */}
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 space-y-5"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-[var(--text-muted)]">
              {"// 00_OVERVIEW"}
            </span>
            <Chip tone="emerald">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
              LIVE WORKSTATION
            </Chip>
            <Chip tone="cyan" bracketed>
              SVCE · CLASS OF 2028
            </Chip>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-[var(--text-primary)] leading-[1.08]">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-[#22D3EE] via-[#34D399] to-[#A78BFA] bg-clip-text text-transparent">
                Aneesh Kashyap
              </span>
            </h1>

            <div className="min-h-[2rem] flex items-center gap-2 font-mono text-base sm:text-xl text-[#22D3EE] font-semibold">
              <span className="text-[var(--text-muted)] select-none">&gt;_</span>
              <span>{displayedRole}</span>
              {!reducedMotion && (
                <span
                  aria-hidden="true"
                  className="inline-block w-2 h-5 bg-[#22D3EE] animate-pulse"
                />
              )}
            </div>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
              {personalInfo.bio}
            </p>

            <p className="font-mono text-xs text-[var(--text-muted)]">
              {personalInfo.tagline} · {personalInfo.status}
            </p>
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button variant="primary" size="lg" href="#projects" showArrow>
              <Database size={15} />
              View Projects
            </Button>

            <Button variant="terminal" size="lg" href="#playground">
              Explore Data Lab
            </Button>

            <Button
              variant="ghost"
              size="lg"
              kbdHint="⌘K"
              onClick={onOpenAtsScore}
              title="Inspect ATS Diagnostic & Resume"
            >
              <FileText size={15} className="text-[#34D399]" />
              Resume (ATS 94%)
            </Button>

            <button
              type="button"
              onClick={onOpenResume}
              className="font-mono text-xs text-[var(--text-muted)] hover:text-[#22D3EE] underline underline-offset-4 px-1 py-2 transition-colors"
            >
              View Formatted CV
            </button>
          </div>
        </motion.div>

        {/* Right Column: Framed profile.json Panel + Live Terminal */}
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : 0.1 }}
          className="lg:col-span-5 space-y-4"
        >
          {/* Profile ID Card / profile.json */}
          <Panel
            title="profile.json"
            status="✓ VERIFIED"
            statusTone="emerald"
            bodyClassName="p-4 sm:p-5"
          >
            <div className="flex flex-col sm:flex-row items-center gap-4">
              {/* Circular Portrait */}
              <div className="relative shrink-0">
                <div className="p-[2px] rounded-full bg-gradient-to-br from-[#22D3EE] via-[#34D399] to-[#A78BFA] shadow-[0_0_24px_-6px_rgba(34,211,238,0.45)]">
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden bg-[var(--bg-inset)]">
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

              {/* Floating KPI Chips */}
              <div className="grid grid-cols-2 gap-2 flex-1 w-full">
                {[
                  { label: "8.1 CGPA", sub: "Sem 5 · CSE", tone: "cyan" as const, delay: 0 },
                  { label: "4+ Projects", sub: "EDA & BI", tone: "emerald" as const, delay: 0.4 },
                  { label: "2 Internships", sub: "ML & Analytics", tone: "amber" as const, delay: 0.8 },
                  { label: "ACM Chair", sub: "SVCE 2026–27", tone: "violet" as const, delay: 1.2 },
                ].map((chip) => (
                  <motion.div
                    key={chip.label}
                    animate={
                      reducedMotion
                        ? undefined
                        : { y: [0, -3, 0] }
                    }
                    transition={
                      reducedMotion
                        ? undefined
                        : {
                            duration: 3.8,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: chip.delay,
                          }
                    }
                    className="p-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)]/90"
                  >
                    <span className="font-mono text-xs font-bold text-[var(--text-primary)] block tabular-nums">
                      {chip.label}
                    </span>
                    <span className="font-mono text-[10px] text-[var(--text-muted)] block">
                      {chip.sub}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </Panel>

          {/* Animated Live Terminal (Click to Replay) */}
          <Panel
            title="swe-pipeline ~ bash"
            status={terminalComplete ? "✓ COMPLETE" : "● RUNNING"}
            statusTone={terminalComplete ? "emerald" : "cyan"}
            rightSlot={
              <button
                type="button"
                onClick={replayTerminal}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[#22D3EE]/50 font-mono text-[10px] text-[var(--text-muted)] hover:text-[#22D3EE] transition-colors"
                title="Replay terminal execution"
                aria-label="Replay terminal pipeline execution"
              >
                <RotateCcw size={10} />
                Replay
              </button>
            }
            className={
              terminalComplete
                ? "border-[#34D399]/50 shadow-[0_0_28px_-12px_rgba(52,211,153,0.45)]"
                : undefined
            }
            bodyClassName="p-4 sm:p-5 cursor-pointer"
          >
            <div
              onClick={replayTerminal}
              className="font-mono text-[11px] sm:text-xs space-y-2 min-h-[195px]"
              title="Click to replay pipeline execution"
            >
              <div className="text-[var(--text-muted)] text-[10px] flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Terminal size={11} className="text-[#22D3EE]" />
                  # Full-Lifecycle Software &amp; ML Pipeline Execution
                </span>
                <span className="tabular-nums">{terminalProgress}%</span>
              </div>

              <div className="h-1 w-full rounded-full bg-[var(--border-subtle)] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#22D3EE] to-[#34D399] transition-[width] duration-300"
                  style={{ width: `${terminalProgress}%` }}
                />
              </div>

              <div className="space-y-1.5 pt-1">
                {TERMINAL_STEPS.map((line, idx) => {
                  const isShown = idx < shownLineCount;
                  return (
                    <div
                      key={line.text}
                      className={`flex items-start gap-2 transition-opacity duration-200 ${
                        isShown ? "opacity-100" : "opacity-20"
                      } ${line.color}`}
                    >
                      <span className="text-[var(--text-muted)] select-none">&gt;</span>
                      <span>{line.text}</span>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between text-[10px]">
                <span className="flex items-center gap-1.5 text-[var(--text-secondary)]">
                  <Code2 size={12} className="text-[#34D399]" />
                  Python · C++ · React · Scikit-learn
                </span>
                <span className="flex items-center gap-1 font-semibold text-[#34D399]">
                  <CheckCircle2 size={11} />
                  {terminalComplete ? "Lifecycle execution complete." : "Streaming..."}
                </span>
              </div>
            </div>
          </Panel>
        </motion.div>
      </div>

      {/* Verified Dataset KPI Strip */}
      <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <KpiTile
          label="Ola / Uber EDA"
          targetValue={103024}
          suffix="records"
          sublabel="62.1% completion · 1.75x driver skew"
          tone="cyan"
          sparkline={[44, 58, 63, 72, 69, 84, 91, 103]}
        />
        <KpiTile
          label="Delhi Weather & AQI"
          targetValue={52560}
          suffix="hourly readings"
          sublabel="16 telemetry features · r = -0.78"
          tone="emerald"
          sparkline={[395, 290, 215, 190, 155, 110, 285, 445]}
        />
        <KpiTile
          label="Sports Footwear Sales"
          targetValue={30000}
          suffix="orders"
          sublabel="$9.08M gross volume · 6 global markets"
          tone="violet"
          sparkline={[18, 22, 24, 29, 27, 31, 34, 36]}
        />
        <KpiTile
          label="ICC T20 World Cup"
          targetValue={12850}
          suffix="deliveries"
          sublabel="55 matches · 9.8 RPO death overs"
          tone="amber"
          sparkline={[6.8, 7.1, 7.4, 7.8, 8.2, 8.9, 9.4, 9.8]}
        />
      </div>
    </section>
  );
}
