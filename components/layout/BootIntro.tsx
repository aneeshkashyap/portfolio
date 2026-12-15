"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Database, CheckCircle2, Sparkles } from "lucide-react";
import { useReducedMotionSafe } from "@/lib/hooks";

const PIPELINE_STAGES = [
  { threshold: 0, code: "INGEST", text: "Loading Ola/Uber (103,024) & Delhi AQI (52,560) streams..." },
  { threshold: 32, code: "CLEAN", text: "Auditing missing values, datetime schemas & Footwear (30,000)..." },
  { threshold: 64, code: "MODEL", text: "Evaluating T20 Cricket (12,850 deliveries) & OLS regressions..." },
  { threshold: 90, code: "RENDER", text: "Hydrating BI dashboard & Data Terminal workstation..." },
];

const DATASET_CHECKS = [
  { label: "ola_uber.csv", rows: "103,024", at: 25 },
  { label: "delhi_aqi.csv", rows: "52,560", at: 50 },
  { label: "footwear.csv", rows: "30,000", at: 75 },
  { label: "t20_wc24.csv", rows: "12,850", at: 92 },
];

export function BootIntro() {
  const reducedMotion = useReducedMotionSafe();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reducedMotion || !visible) return;

    let rafId = 0;
    let holdTimer = 0;
    const durationMs = 1550;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      // Smooth ease-out curve from 0 -> 100
      const eased = 1 - Math.pow(1 - t, 2.4);
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setProgress(100);
        holdTimer = window.setTimeout(() => {
          setVisible(false);
        }, 280);
      }
    };

    rafId = requestAnimationFrame(step);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        setVisible(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(holdTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [reducedMotion, visible]);

  if (reducedMotion) return null;

  const ringRadius = 38;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - progress / 100);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => setVisible(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Data Analyst Terminal loading screen"
          className="fixed inset-0 z-[100] bg-[#030712] flex items-center justify-center p-4 cursor-pointer select-none overflow-hidden"
        >
          {/* Ambient background grid & green/blue glow */}
          <div aria-hidden="true" className="absolute inset-0 terminal-graph-grid opacity-75" />
          <div
            aria-hidden="true"
            className="absolute -top-40 -left-40 w-[34rem] h-[34rem] rounded-full blur-3xl opacity-15 pointer-events-none"
            style={{ background: "radial-gradient(circle, #00F5A0 0%, transparent 70%)" }}
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-40 -right-40 w-[36rem] h-[36rem] rounded-full blur-3xl opacity-15 pointer-events-none"
            style={{ background: "radial-gradient(circle, #2563EB 0%, transparent 70%)" }}
          />

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 w-full max-w-xl rounded-2xl border border-[#38BDF8]/25 bg-[#0A1220]/95 backdrop-blur-2xl shadow-[0_24px_80px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(230,241,255,0.08)] overflow-hidden"
          >
            {/* Header Strip */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#38BDF8]/15 bg-[#030712]/80 font-mono text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#38BDF8]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#00F5A0]" />
                <span className="ml-1.5 flex items-center gap-1.5 text-[#00F5A0] font-semibold">
                  <Terminal size={13} />
                  ak_analytics_kernel ~ init
                </span>
              </div>
              <button
                type="button"
                onClick={() => setVisible(false)}
                className="text-[11px] text-[#7C8DA6] hover:text-[#00F5A0] transition-colors"
              >
                Skip [Esc]
              </button>
            </div>

            <div className="p-6 sm:p-7 space-y-6">
              {/* Top: 0% to 100% Hero Telemetry */}
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#38BDF8]">
                    <Sparkles size={11} className="text-[#00F5A0]" />
                    Aneesh Kashyap · Data Terminal
                  </span>
                  <div className="flex items-baseline gap-2 font-mono">
                    <span
                      aria-live="polite"
                      className="text-4xl sm:text-5xl font-bold tracking-tight text-signature-gradient tabular-nums"
                    >
                      {progress}%
                    </span>
                    <span className="text-xs text-[#7C8DA6]">
                      {progress >= 100 ? "PIPELINE READY" : "HYDRATING DATASETS"}
                    </span>
                  </div>
                </div>

                {/* Circular Gauge */}
                <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
                  <svg className="w-20 h-20 -rotate-90" viewBox="0 0 92 92" aria-hidden="true">
                    <circle
                      cx="46"
                      cy="46"
                      r={ringRadius}
                      fill="none"
                      stroke="#0F1C2E"
                      strokeWidth="5"
                    />
                    <circle
                      cx="46"
                      cy="46"
                      r={ringRadius}
                      fill="none"
                      stroke="url(#bootRingGrad)"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeDasharray={ringCircumference}
                      strokeDashoffset={ringOffset}
                    />
                    <defs>
                      <linearGradient id="bootRingGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#00F5A0" />
                        <stop offset="55%" stopColor="#38BDF8" />
                        <stop offset="100%" stopColor="#2563EB" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <Database
                    size={18}
                    className={progress >= 100 ? "text-[#00F5A0]" : "text-[#38BDF8]"}
                  />
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1.5">
                <div className="h-2.5 w-full rounded-full bg-[#030712] border border-[#38BDF8]/20 overflow-hidden p-[1px]">
                  <div
                    className="h-full rounded-full bg-signature-gradient shadow-[0_0_16px_rgba(0,245,160,0.45)]"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex justify-between font-mono text-[10px] text-[#7C8DA6] tabular-nums">
                  <span>0%</span>
                  <span>25%</span>
                  <span>50%</span>
                  <span>75%</span>
                  <span className={progress >= 100 ? "text-[#00F5A0] font-bold" : ""}>100%</span>
                </div>
              </div>

              {/* Verified Dataset Readiness Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-[10px]">
                {DATASET_CHECKS.map((ds) => {
                  const loaded = progress >= ds.at;
                  return (
                    <div
                      key={ds.label}
                      className={`p-2 rounded-lg border transition-colors ${
                        loaded
                          ? "border-[#00F5A0]/40 bg-[#00F5A0]/10 text-[#E6F1FF]"
                          : "border-[#38BDF8]/15 bg-[#030712]/70 text-[#7C8DA6]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="truncate">{ds.label}</span>
                        {loaded && <CheckCircle2 size={10} className="text-[#00F5A0] shrink-0" />}
                      </div>
                      <span className={`font-bold tabular-nums block mt-0.5 ${loaded ? "text-[#00F5A0]" : ""}`}>
                        {ds.rows}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Pipeline Execution Log */}
              <div className="rounded-xl border border-[#38BDF8]/15 bg-[#030712]/85 p-3.5 font-mono text-[11px] space-y-1.5">
                {PIPELINE_STAGES.map((stage) => {
                  const active = progress >= stage.threshold;
                  const done = progress >= Math.min(100, stage.threshold + 24);
                  return (
                    <div
                      key={stage.code}
                      className={`flex items-start gap-2 transition-opacity duration-150 ${
                        active ? "opacity-100" : "opacity-25"
                      }`}
                    >
                      <span
                        className={`px-1.5 py-0.2 rounded text-[9px] font-bold shrink-0 ${
                          done
                            ? "bg-[#00F5A0]/15 text-[#00F5A0]"
                            : "bg-[#38BDF8]/15 text-[#38BDF8]"
                        }`}
                      >
                        {stage.code}
                      </span>
                      <span className="text-[#C5D3E6] flex-1">{stage.text}</span>
                      {done && <span className="text-[#00F5A0] font-bold shrink-0">✓</span>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
