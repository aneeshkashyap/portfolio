"use client";

import React, { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Car,
  CloudFog,
  ShoppingBag,
  Trophy,
  Info,
  Lightbulb,
  RotateCcw,
  Copy,
  Check,
  BarChart3,
  Table as TableIcon,
  Code2,
  ArrowUpDown,
  Download,
  Camera,
  Terminal,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import {
  DatasetKey,
  DataLabTableRow,
  DELHI_MONTHS,
  computeOlaUberModel,
  computeDelhiAqiModel,
  computeFootwearModel,
  computeCricketModel,
} from "@/data/datalab";
import { GlowCard } from "@/components/ui/GlowCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { Bar } from "@/components/charts/Bar";
import { Line } from "@/components/charts/Line";
import { Scatter } from "@/components/charts/Scatter";
import { Radar } from "@/components/charts/Radar";
import { Heatmap } from "@/components/charts/Heatmap";
import { useReducedMotionSafe } from "@/lib/hooks";
import { copySvgChartAsPng, downloadCsvFile } from "@/lib/utils";

type ViewMode = "chart" | "table" | "sql";
type SortField = "index" | "segment" | "primaryValue" | "secondaryValue" | "status";

const DATASET_OVERVIEW_CARDS: {
  id: DatasetKey;
  title: string;
  size: string;
  features: string;
  domain: string;
  cleaningNote: string;
}[] = [
  {
    id: "ola-uber",
    title: "Ola / Uber Bookings",
    size: "103,024 rows",
    features: "19 columns",
    domain: "Urban Mobility",
    cleaningNote:
      "Verified conditional nulls in cancellation reason columns (only populated on canceled trips), parsed Date/Time into hourly demand windows, standardized 10 vehicle classes, and audited V_TAT / C_TAT distributions.",
  },
  {
    id: "delhi-aqi",
    title: "Delhi Weather & AQI",
    size: "52,560 rows",
    features: "16 columns",
    domain: "Environmental",
    cleaningNote:
      "Confirmed zero nulls across hourly sensor logs, converted date_ist into native datetime for seasonal decomposition, pruned redundant WMO description strings, and audited right-skewed PM2.5/PM10 extremes.",
  },
  {
    id: "footwear-sales",
    title: "Footwear Sales",
    size: "30,000 rows",
    features: "22 engineered",
    domain: "Retail & Pricing",
    cleaningNote:
      "Verified 30,000 complete orders across 6 global markets, extracted year/month/quarter features (2018–2026), validated calculated_revenue against recorded totals, and encoded ordinal income brackets.",
  },
  {
    id: "t20-cricket",
    title: "ICC T20 WC 2024",
    size: "12,850 balls",
    features: "22 columns",
    domain: "Sports Analytics",
    cleaningNote:
      "Flattened nested ball-by-ball JSON events into tabular DataFrames, engineered match phases (Powerplay 1–6, Middle 7–15, Death 16–20), and reconciled extras (wides, no-balls, leg byes) for accurate bowler economy.",
  },
];

export function DataLab() {
  const { pushToast } = useToast();
  const reducedMotion = useReducedMotionSafe();
  const chartCaptureRef = useRef<HTMLDivElement | null>(null);

  const [activeDataset, setActiveDataset] = useState<DatasetKey>("ola-uber");
  const [showMethodology, setShowMethodology] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>("chart");
  const [copiedSql, setCopiedSql] = useState(false);
  const [sortField, setSortField] = useState<SortField>("index");
  const [sortAsc, setSortAsc] = useState(true);

  // Ola/Uber controls
  const [vehicleFilter, setVehicleFilter] = useState<string>("all");
  const [timeWindow, setTimeWindow] = useState<"morning" | "afternoon" | "evening" | "night">("evening");
  const [surgeMultiplier, setSurgeMultiplier] = useState<number>(1.5);

  // Delhi AQI controls
  const [selectedMonth, setSelectedMonth] = useState<number>(10);
  const [humidityLevel, setHumidityLevel] = useState<number>(75);

  // Footwear controls
  const [selectedCategory, setSelectedCategory] = useState<string>("running");
  const [discountPercent, setDiscountPercent] = useState<number>(15);

  // T20 Cricket controls
  const [cricketPhase, setCricketPhase] = useState<"powerplay" | "middle" | "death">("death");
  const [pitchCondition, setPitchCondition] = useState<"slow-turn" | "true-bounce">("slow-turn");

  const olaUberModel = useMemo(
    () => computeOlaUberModel(vehicleFilter, timeWindow, surgeMultiplier),
    [vehicleFilter, timeWindow, surgeMultiplier]
  );

  const delhiAqiModel = useMemo(
    () => computeDelhiAqiModel(selectedMonth, humidityLevel),
    [selectedMonth, humidityLevel]
  );

  const footwearModel = useMemo(
    () => computeFootwearModel(selectedCategory, discountPercent),
    [selectedCategory, discountPercent]
  );

  const cricketModel = useMemo(
    () => computeCricketModel(cricketPhase, pitchCondition),
    [cricketPhase, pitchCondition]
  );

  const activeSql =
    activeDataset === "ola-uber"
      ? olaUberModel.sql
      : activeDataset === "delhi-aqi"
      ? delhiAqiModel.sql
      : activeDataset === "footwear-sales"
      ? footwearModel.sql
      : cricketModel.sql;

  const activeQueryLog =
    activeDataset === "ola-uber"
      ? olaUberModel.queryLog
      : activeDataset === "delhi-aqi"
      ? delhiAqiModel.queryLog
      : activeDataset === "footwear-sales"
      ? footwearModel.queryLog
      : cricketModel.queryLog;

  const activeTableRows: DataLabTableRow[] = useMemo(() => {
    const raw =
      activeDataset === "ola-uber"
        ? olaUberModel.tableRows
        : activeDataset === "delhi-aqi"
        ? delhiAqiModel.tableRows
        : activeDataset === "footwear-sales"
        ? footwearModel.tableRows
        : cricketModel.tableRows;

    const copy = [...raw];
    copy.sort((a, b) => {
      const valA = a[sortField];
      const valB = b[sortField];
      if (typeof valA === "number" && typeof valB === "number") {
        return sortAsc ? valA - valB : valB - valA;
      }
      return sortAsc
        ? String(valA).localeCompare(String(valB))
        : String(valB).localeCompare(String(valA));
    });
    return copy;
  }, [
    activeDataset,
    olaUberModel.tableRows,
    delhiAqiModel.tableRows,
    footwearModel.tableRows,
    cricketModel.tableRows,
    sortField,
    sortAsc,
  ]);

  const activeMatrix =
    activeDataset === "ola-uber"
      ? olaUberModel.correlationMatrix
      : activeDataset === "delhi-aqi"
      ? delhiAqiModel.correlationMatrix
      : activeDataset === "footwear-sales"
      ? footwearModel.correlationMatrix
      : cricketModel.correlationMatrix;

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAsc((prev) => !prev);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const resetFilters = () => {
    setVehicleFilter("all");
    setTimeWindow("evening");
    setSurgeMultiplier(1.5);
    setSelectedMonth(10);
    setHumidityLevel(75);
    setSelectedCategory("running");
    setDiscountPercent(15);
    setCricketPhase("death");
    setPitchCondition("slow-turn");
    pushToast("filters reset to baseline defaults", "info");
  };

  const handleCopySql = () => {
    navigator.clipboard.writeText(activeSql);
    setCopiedSql(true);
    pushToast("SQL query copied to clipboard", "success");
    window.setTimeout(() => setCopiedSql(false), 2000);
  };

  const handleExportCsv = () => {
    downloadCsvFile(
      `datalab-${activeDataset}-illustrative.csv`,
      activeTableRows.map((r) => ({
        index: r.index,
        segment: r.segment,
        cohort: r.cohort,
        primary_value: `${r.primaryValue} ${r.primaryUnit}`,
        secondary_value: `${r.secondaryValue} ${r.secondaryUnit}`,
        status: r.status,
      }))
    );
    pushToast(`exported ${activeDataset} CSV`, "success");
  };

  const handleCopyChartPng = async () => {
    if (viewMode !== "chart") {
      setViewMode("chart");
      pushToast("switched to Chart view — click Copy PNG again", "info");
      return;
    }
    const status = await copySvgChartAsPng(
      chartCaptureRef.current,
      `datalab-${activeDataset}-chart.png`
    );
    if (status === "copied") {
      pushToast("chart PNG copied to clipboard", "success");
    } else if (status === "downloaded") {
      pushToast("chart PNG exported as download", "success");
    } else {
      pushToast("no SVG chart active to export", "info");
    }
  };

  const renderDeltaPill = (delta: number, inversePositive = false, suffix = "") => {
    const isZero = delta === 0;
    const good = inversePositive ? delta <= 0 : delta >= 0;
    const arrow = delta > 0 ? "▲" : delta < 0 ? "▼" : "●";
    const text = isZero
      ? "Baseline"
      : `${arrow} ${delta > 0 ? "+" : ""}${delta}${suffix} vs baseline`;
    return (
      <span
        className={`inline-flex items-center gap-1 font-mono text-[10px] px-1.5 py-0.5 rounded border tabular-nums ${
          isZero
            ? "border-[var(--border)] bg-[var(--bg-0)] text-[var(--text-2)]"
            : good
            ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
            : "border-[var(--border-strong)] bg-[var(--bg-2)] text-[var(--text-1)]"
        }`}
      >
        {text}
      </span>
    );
  };

  const activeOverview =
    DATASET_OVERVIEW_CARDS.find((d) => d.id === activeDataset) ??
    DATASET_OVERVIEW_CARDS[0];

  return (
    <section
      id="playground"
      className="relative z-10 w-full py-16 px-4 sm:px-6 lg:px-8 xl:pl-8 xl:pr-16 2xl:pl-10 2xl:pr-20"
    >
      <SectionHeader
        index="03"
        label="DATA LAB"
        title="Interactive EDA Lab"
        subtitle="BI dashboard workbench modeled from project datasets. Select a dataset below, tune analytics filters, and inspect live KPIs, distributions, correlations, and SQL queries."
      />

      {/* Dataset Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mb-5">
        {DATASET_OVERVIEW_CARDS.map((card) => {
          const isCurrent = card.id === activeDataset;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => setActiveDataset(card.id)}
              className={`p-4 rounded-xl border text-left transition-all ${
                isCurrent
                  ? "border-[var(--accent-border)] bg-[var(--accent-soft)]"
                  : "border-[var(--border)] bg-[var(--bg-1)] hover:border-[var(--border-strong)]"
              }`}
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-[var(--text-2)]">
                <span>{card.domain}</span>
                {isCurrent && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                )}
              </div>
              <div className="font-heading text-base font-bold text-[var(--text-0)] mt-1">
                {card.title}
              </div>
              <div className="font-mono text-[11px] text-[var(--accent)] mt-1 tabular-nums">
                {card.size} · {card.features}
              </div>
            </button>
          );
        })}
      </div>

      {/* Expandable Methodology & Data Cleaning Note */}
      <div className="mb-6 rounded-xl border border-[var(--border)] bg-[var(--bg-1)] overflow-hidden">
        <button
          type="button"
          onClick={() => setShowMethodology((prev) => !prev)}
          aria-expanded={showMethodology}
          className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left font-mono text-xs text-[var(--text-1)] hover:text-[var(--text-0)] transition-colors"
        >
          <span className="inline-flex items-center gap-2.5 min-w-0">
            <Info size={15} className="text-[var(--accent)] shrink-0" />
            <span className="truncate">
              <strong className="text-[var(--text-0)]">Methodology &amp; Cleaning Notes:</strong>{" "}
              {activeOverview.title} (synthesized interactive parameters from verified findings)
            </span>
          </span>
          {showMethodology ? (
            <ChevronUp size={15} className="shrink-0 text-[var(--text-2)]" />
          ) : (
            <ChevronDown size={15} className="shrink-0 text-[var(--text-2)]" />
          )}
        </button>

        {showMethodology && (
          <div className="px-4 pb-4 pt-2 border-t border-[var(--border)] space-y-2 text-xs text-[var(--text-1)] leading-relaxed">
            <p>
              <strong className="font-mono text-[var(--text-0)]">Data Preparation ({activeOverview.title}):</strong>{" "}
              {activeOverview.cleaningNote}
            </p>
            <p className="text-[var(--text-2)] font-mono text-[11px]">
              Note: Slider controls simulate parameter shifts across verified project baselines for interactive exploration.
            </p>
          </div>
        )}
      </div>

      {/* Main BI Workbench Grid: Left Sidebar + Right Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT SIDEBAR: Dataset Tabs + Active Filters */}
        <div className="lg:col-span-4 space-y-4">
          {/* Dataset Switcher Sidebar */}
          <GlowCard>
            <div className="px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-1)]/90 flex items-center justify-between font-mono text-xs">
              <span className="text-[var(--text-0)] font-bold">DATASETS (4)</span>
              <span className="text-[10px] text-[var(--green)]">● READY</span>
            </div>
            <div className="p-2.5 space-y-1.5" role="tablist" aria-label="Select dataset workbench">
              {[
                { id: "ola-uber" as const, label: "Ola / Uber EDA", meta: "103,024 rows", icon: <Car size={14} /> },
                { id: "delhi-aqi" as const, label: "Delhi AQI & Weather", meta: "52,560 hrs", icon: <CloudFog size={14} /> },
                { id: "footwear-sales" as const, label: "Footwear Sales", meta: "30,000 orders", icon: <ShoppingBag size={14} /> },
                { id: "t20-cricket" as const, label: "T20 World Cup", meta: "55 matches", icon: <Trophy size={14} /> },
              ].map((tab) => {
                const active = activeDataset === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveDataset(tab.id)}
                    className={`relative w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border font-mono text-xs transition-colors ${
                      active
                        ? "border-[var(--green)]/50 text-[var(--on-accent)] font-bold"
                        : "border-transparent text-[var(--text-1)] hover:border-[var(--border)] hover:bg-[var(--bg-2)]/50"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="datalab-sidebar-tab"
                        transition={
                          reducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 32 }
                        }
                        className="absolute inset-0 rounded-xl bg-signature-gradient"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2">
                      {tab.icon}
                      <span>{tab.label}</span>
                    </span>
                    <span
                      className={`relative z-10 text-[10px] tabular-nums ${
                        active ? "text-[var(--on-accent)]/85" : "text-[var(--text-2)]"
                      }`}
                    >
                      {tab.meta}
                    </span>
                  </button>
                );
              })}
            </div>
          </GlowCard>

          {/* Power BI Filter Panel */}
          <GlowCard>
            <div className="px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-1)]/90 flex items-center justify-between font-mono text-xs">
              <div className="flex items-center gap-2">
                <span className="text-[var(--text-0)] font-bold">FILTERS</span>
                <span className="px-1.5 py-0.5 rounded bg-[#00F5A0]/15 border border-[#00F5A0]/35 text-[9px] text-[#00F5A0] font-bold">
                  ACTIVE
                </span>
              </div>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-[11px] text-[var(--blue)] hover:text-[var(--green)] transition-colors"
              >
                <RotateCcw size={11} />
                Reset
              </button>
            </div>

            <div className="p-4 space-y-5 font-mono text-xs">
              {activeDataset === "ola-uber" && (
                <>
                  <div>
                    <label htmlFor="dl-vehicle" className="block text-[11px] text-[var(--text-2)] mb-1.5">
                      VEHICLE_CATEGORY
                    </label>
                    <select
                      id="dl-vehicle"
                      value={vehicleFilter}
                      onChange={(e) => setVehicleFilter(e.target.value)}
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-0)] px-3 py-2 text-xs text-[var(--text-0)] focus:outline-none focus:border-[var(--blue)]"
                    >
                      <option value="all">All Vehicles (Baseline Mix)</option>
                      <option value="auto">Auto / Three-Wheeler (High Risk)</option>
                      <option value="mini">Go Mini / Hatchbacks</option>
                      <option value="sedan">Prime Sedan / Executive</option>
                      <option value="bike">Bike Moto</option>
                    </select>
                  </div>

                  <div>
                    <span className="block text-[11px] text-[var(--text-2)] mb-1.5">
                      TEMPORAL_RUSH_WINDOW
                    </span>
                    <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]">
                      {(["morning", "afternoon", "evening", "night"] as const).map((tw) => (
                        <button
                          key={tw}
                          type="button"
                          onClick={() => setTimeWindow(tw)}
                          className={`py-1.5 rounded-lg text-[11px] capitalize transition-colors ${
                            timeWindow === tw
                              ? "bg-signature-gradient text-[var(--on-accent)] font-bold"
                              : "text-[var(--text-1)] hover:text-[var(--text-0)]"
                          }`}
                        >
                          {tw}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label htmlFor="dl-surge" className="text-[11px] text-[var(--text-2)]">
                        DYNAMIC_PRICE_MULTIPLIER
                      </label>
                      <span className="px-2 py-0.5 rounded bg-[#00F5A0]/15 border border-[#00F5A0]/40 text-[#00F5A0] font-bold tabular-nums">
                        {surgeMultiplier.toFixed(1)}x
                      </span>
                    </div>
                    <input
                      id="dl-surge"
                      type="range"
                      min="1.0"
                      max="2.5"
                      step="0.1"
                      value={surgeMultiplier}
                      onChange={(e) => setSurgeMultiplier(parseFloat(e.target.value))}
                      className="terminal-slider w-full cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, var(--accent) 0%, var(--accent) ${
                          ((surgeMultiplier - 1.0) / 1.5) * 100
                        }%, var(--bg-2) ${((surgeMultiplier - 1.0) / 1.5) * 100}%)`,
                      }}
                    />
                  </div>
                </>
              )}

              {activeDataset === "delhi-aqi" && (
                <>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label htmlFor="dl-month" className="text-[11px] text-[var(--text-2)]">
                        TARGET_MONTH
                      </label>
                      <span className="px-2 py-0.5 rounded bg-[#00F5A0]/15 border border-[#00F5A0]/40 text-[#00F5A0] font-bold tabular-nums">
                        {DELHI_MONTHS[selectedMonth].name} ({DELHI_MONTHS[selectedMonth].temp}°C)
                      </span>
                    </div>
                    <input
                      id="dl-month"
                      type="range"
                      min="0"
                      max="11"
                      step="1"
                      value={selectedMonth}
                      onChange={(e) => setSelectedMonth(parseInt(e.target.value, 10))}
                      className="terminal-slider w-full cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, var(--accent) 0%, var(--accent) ${
                          (selectedMonth / 11) * 100
                        }%, var(--bg-2) ${(selectedMonth / 11) * 100}%)`,
                      }}
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label htmlFor="dl-humidity" className="text-[11px] text-[var(--text-2)]">
                        RELATIVE_HUMIDITY
                      </label>
                      <span className="px-2 py-0.5 rounded bg-[#38BDF8]/15 border border-[#38BDF8]/40 text-[#38BDF8] font-bold tabular-nums">
                        {humidityLevel}%
                      </span>
                    </div>
                    <input
                      id="dl-humidity"
                      type="range"
                      min="20"
                      max="95"
                      step="5"
                      value={humidityLevel}
                      onChange={(e) => setHumidityLevel(parseInt(e.target.value, 10))}
                      className="terminal-slider w-full cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, var(--accent) 0%, var(--accent) ${
                          ((humidityLevel - 20) / 75) * 100
                        }%, var(--bg-2) ${((humidityLevel - 20) / 75) * 100}%)`,
                      }}
                    />
                  </div>
                </>
              )}

              {activeDataset === "footwear-sales" && (
                <>
                  <div>
                    <label htmlFor="dl-fw-cat" className="block text-[11px] text-[var(--text-2)] mb-1.5">
                      FOOTWEAR_CATEGORY
                    </label>
                    <select
                      id="dl-fw-cat"
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-0)] px-3 py-2 text-xs text-[var(--text-0)] focus:outline-none focus:border-[var(--blue)]"
                    >
                      <option value="running">Running ($3.45M historical)</option>
                      <option value="lifestyle">Lifestyle ($2.86M historical)</option>
                      <option value="training">Training ($1.70M historical)</option>
                      <option value="basketball">Basketball (Premium niche)</option>
                    </select>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label htmlFor="dl-discount" className="text-[11px] text-[var(--text-2)]">
                        PROMO_DISCOUNT_PCT
                      </label>
                      <span className="px-2 py-0.5 rounded bg-[#00F5A0]/15 border border-[#00F5A0]/40 text-[#00F5A0] font-bold tabular-nums">
                        {discountPercent}% OFF
                      </span>
                    </div>
                    <input
                      id="dl-discount"
                      type="range"
                      min="0"
                      max="40"
                      step="5"
                      value={discountPercent}
                      onChange={(e) => setDiscountPercent(parseInt(e.target.value, 10))}
                      className="terminal-slider w-full cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, var(--accent) 0%, var(--accent) ${
                          (discountPercent / 40) * 100
                        }%, var(--bg-2) ${(discountPercent / 40) * 100}%)`,
                      }}
                    />
                  </div>
                </>
              )}

              {activeDataset === "t20-cricket" && (
                <>
                  <div>
                    <span className="block text-[11px] text-[var(--text-2)] mb-1.5">
                      MATCH_PHASE
                    </span>
                    <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]">
                      {(["powerplay", "middle", "death"] as const).map((ph) => (
                        <button
                          key={ph}
                          type="button"
                          onClick={() => setCricketPhase(ph)}
                          className={`py-1.5 rounded-lg text-[11px] capitalize transition-colors ${
                            cricketPhase === ph
                              ? "bg-signature-gradient text-[var(--on-accent)] font-bold"
                              : "text-[var(--text-1)] hover:text-[var(--text-0)]"
                          }`}
                        >
                          {ph}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block text-[11px] text-[var(--text-2)] mb-1.5">
                      PITCH_ARCHETYPE
                    </span>
                    <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]">
                      {[
                        { id: "slow-turn" as const, label: "Slow / Spin" },
                        { id: "true-bounce" as const, label: "True / Flat" },
                      ].map((pt) => (
                        <button
                          key={pt.id}
                          type="button"
                          onClick={() => setPitchCondition(pt.id)}
                          className={`py-1.5 rounded-lg text-[11px] transition-colors ${
                            pitchCondition === pt.id
                              ? "bg-signature-gradient text-[var(--on-accent)] font-bold"
                              : "text-[var(--text-1)] hover:text-[var(--text-0)]"
                          }`}
                        >
                          {pt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </GlowCard>
        </div>

        {/* RIGHT WORKSPACE: Top Toolbar, KPIs, Visualizations, Correlations, Insight */}
        <div className="lg:col-span-8 space-y-5">
          {/* Top BI Toolbar */}
          <GlowCard>
            <div className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 p-1 rounded-xl border border-[var(--border)] bg-[var(--bg-0)] font-mono text-xs">
                {[
                  { id: "chart" as const, label: "Charts", icon: <BarChart3 size={12} /> },
                  { id: "table" as const, label: "Table", icon: <TableIcon size={12} /> },
                  { id: "sql" as const, label: "SQL", icon: <Code2 size={12} /> },
                ].map((vm) => (
                  <button
                    key={vm.id}
                    type="button"
                    onClick={() => setViewMode(vm.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg transition-colors ${
                      viewMode === vm.id
                        ? "bg-signature-gradient text-[var(--on-accent)] font-bold"
                        : "text-[var(--text-1)] hover:text-[var(--text-0)]"
                    }`}
                  >
                    {vm.icon}
                    <span>{vm.label}</span>
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button variant="secondary" size="sm" onClick={handleExportCsv}>
                  <Download size={12} className="text-[var(--green)]" />
                  Export CSV
                </Button>
                <Button variant="secondary" size="sm" onClick={handleCopyChartPng}>
                  <Camera size={12} className="text-[var(--blue)]" />
                  Copy chart as PNG
                </Button>
              </div>
            </div>
          </GlowCard>

          {/* Animated KPI Row */}
          {activeDataset === "ola-uber" && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <GlowCard>
                <div className="p-4 space-y-1.5 font-mono">
                  <span className="text-[10px] text-[var(--text-2)] block">Calculated Cancellation Rate</span>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-2xl font-bold text-[var(--green)] tabular-nums">
                      {olaUberModel.finalRate}%
                    </span>
                    {renderDeltaPill(olaUberModel.deltaRate, true, "%")}
                  </div>
                </div>
              </GlowCard>
              <GlowCard>
                <div className="p-4 space-y-1.5 font-mono">
                  <span className="text-[10px] text-[var(--text-2)] block">Driver-Initiated Drop</span>
                  <span className="text-2xl font-bold text-[var(--blue)] tabular-nums block">
                    {olaUberModel.driverRejection}%
                  </span>
                </div>
              </GlowCard>
              <GlowCard>
                <div className="p-4 space-y-1.5 font-mono">
                  <span className="text-[10px] text-[var(--text-2)] block">Customer Abandonment</span>
                  <span className="text-2xl font-bold text-[var(--text-0)] tabular-nums block">
                    {olaUberModel.customerCancel}%
                  </span>
                  <span className="text-[10px] text-[var(--text-2)] block">
                    ETA: {olaUberModel.etaSensitivity}
                  </span>
                </div>
              </GlowCard>
            </div>
          )}

          {activeDataset === "delhi-aqi" && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <GlowCard>
                <div className="p-4 space-y-1.5 font-mono">
                  <span className="text-[10px] text-[var(--text-2)] block">Simulated AQI</span>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-2xl font-bold text-[var(--green)] tabular-nums">
                      {delhiAqiModel.finalAqi}
                    </span>
                    {renderDeltaPill(delhiAqiModel.deltaAqi, true)}
                  </div>
                </div>
              </GlowCard>
              <GlowCard>
                <div className="p-4 space-y-1.5 font-mono">
                  <span className="text-[10px] text-[var(--text-2)] block">PM2.5 Concentration</span>
                  <span className="text-2xl font-bold text-[var(--blue)] tabular-nums block">
                    {delhiAqiModel.finalPm25} <span className="text-xs">μg/m³</span>
                  </span>
                </div>
              </GlowCard>
              <GlowCard>
                <div className="p-4 space-y-1.5 font-mono">
                  <span className="text-[10px] text-[var(--text-2)] block">Air Quality Category</span>
                  <span className="text-lg font-bold text-[var(--text-0)] block">
                    {delhiAqiModel.status}
                  </span>
                </div>
              </GlowCard>
            </div>
          )}

          {activeDataset === "footwear-sales" && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <GlowCard>
                <div className="p-4 space-y-1.5 font-mono">
                  <span className="text-[10px] text-[var(--text-2)] block">Projected Monthly Units</span>
                  <span className="text-2xl font-bold text-[var(--blue)] tabular-nums block">
                    {footwearModel.projectedUnits.toLocaleString()}
                  </span>
                </div>
              </GlowCard>
              <GlowCard>
                <div className="p-4 space-y-1.5 font-mono">
                  <span className="text-[10px] text-[var(--text-2)] block">Effective Margin</span>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-2xl font-bold text-[var(--green)] tabular-nums">
                      {footwearModel.effectiveMargin}%
                    </span>
                    {renderDeltaPill(footwearModel.deltaMargin, false, "%")}
                  </div>
                </div>
              </GlowCard>
              <GlowCard>
                <div className="p-4 space-y-1.5 font-mono">
                  <span className="text-[10px] text-[var(--text-2)] block">Gross Profit Est.</span>
                  <span className="text-2xl font-bold text-[var(--text-0)] tabular-nums block">
                    ₹{footwearModel.grossProfitLakhs}L
                  </span>
                </div>
              </GlowCard>
            </div>
          )}

          {activeDataset === "t20-cricket" && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <GlowCard>
                <div className="p-4 space-y-1.5 font-mono">
                  <span className="text-[10px] text-[var(--text-2)] block">Projected Scoring Rate</span>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-2xl font-bold text-[var(--green)] tabular-nums">
                      {cricketModel.runRate} RPO
                    </span>
                    {renderDeltaPill(cricketModel.deltaRpo, false, " RPO")}
                  </div>
                </div>
              </GlowCard>
              <GlowCard>
                <div className="p-4 space-y-1.5 font-mono">
                  <span className="text-[10px] text-[var(--text-2)] block">Boundary Frequency</span>
                  <span className="text-2xl font-bold text-[var(--blue)] tabular-nums block">
                    {cricketModel.boundaryPct}%
                  </span>
                </div>
              </GlowCard>
              <GlowCard>
                <div className="p-4 space-y-1.5 font-mono">
                  <span className="text-[10px] text-[var(--text-2)] block">Dot Ball Dominance</span>
                  <span className="text-2xl font-bold text-[var(--text-0)] tabular-nums block">
                    {cricketModel.dotBallPct}%
                  </span>
                </div>
              </GlowCard>
            </div>
          )}

          {/* Main Workspace Canvas: Chart / Table / SQL */}
          {viewMode === "chart" && (
            <div ref={chartCaptureRef} className="space-y-5">
              {/* Primary Chart */}
              <GlowCard>
                <div className="px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-1)]/90 flex items-center justify-between font-mono text-xs">
                  <span className="text-[var(--text-0)] font-bold">
                    {activeDataset === "ola-uber" && "Simulated Root-Cause Distribution (%)"}
                    {activeDataset === "delhi-aqi" && "Monthly AQI & PM2.5 Seasonality + Temp Inversion"}
                    {activeDataset === "footwear-sales" && "Promo Elasticity & Gross Profit Curve (₹L)"}
                    {activeDataset === "t20-cricket" && "Match Phase Run-Rate (RPO) & Tactical Profile"}
                  </span>
                  <span className="text-[10px] text-[var(--text-2)]">illustrative model</span>
                </div>
                <div className="p-4 sm:p-5">
                  {activeDataset === "ola-uber" && (
                    <Bar
                      data={olaUberModel.bars}
                      primaryLabel="Cancellation Share %"
                      unitSuffix="%"
                      horizontal
                      height={220}
                    />
                  )}
                  {activeDataset === "delhi-aqi" && (
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                      <Line
                        data={delhiAqiModel.monthlySeries}
                        primaryLabel="Simulated AQI"
                        secondaryLabel="PM2.5 (μg/m³)"
                        primaryColor="var(--accent)"
                        secondaryColor="var(--series-muted)"
                        showBrush
                        height={215}
                      />
                      <Scatter
                        data={delhiAqiModel.scatterSeries}
                        xLabel="Temp (°C)"
                        yLabel="AQI Index"
                        pointColor="var(--series-muted)"
                        trendColor="var(--accent)"
                        height={215}
                      />
                    </div>
                  )}
                  {activeDataset === "footwear-sales" && (
                    <Line
                      data={footwearModel.elasticityCurve}
                      primaryLabel="Est. Profit (₹L)"
                      secondaryLabel="Effective Margin %"
                      primaryColor="#00F5A0"
                      secondaryColor="#38BDF8"
                      height={225}
                    />
                  )}
                  {activeDataset === "t20-cricket" && (
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-center">
                      <Bar
                        data={cricketModel.phaseBars}
                        primaryLabel="Run Rate (RPO)"
                        unitSuffix="RPO"
                        height={215}
                      />
                      <Radar
                        data={cricketModel.radarData}
                        primaryLabel="Current Phase"
                        secondaryLabel="Tournament Avg"
                        primaryColor="var(--accent)"
                        secondaryColor="var(--series-muted)"
                        height={215}
                      />
                    </div>
                  )}
                </div>
              </GlowCard>

              {/* Secondary Widgets: KDE Distribution & Correlation Matrix */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                {activeDataset === "ola-uber" ? (
                  <GlowCard>
                    <div className="px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-1)]/90 font-mono text-xs flex items-center justify-between">
                      <span className="text-[var(--text-0)] font-bold">Hourly KDE Risk Profile</span>
                      <span className="text-[10px] text-[var(--green)]">density curve</span>
                    </div>
                    <div className="p-4">
                      <Line
                        data={olaUberModel.kdeCurve}
                        primaryLabel="Density Rate %"
                        primaryColor="#00F5A0"
                        unitSuffix="%"
                        height={195}
                      />
                    </div>
                  </GlowCard>
                ) : (
                  <GlowCard>
                    <div className="px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-1)]/90 font-mono text-xs flex items-center justify-between">
                      <span className="text-[var(--text-0)] font-bold">Segment Distribution</span>
                      <span className="text-[10px] text-[var(--blue)]">normalized</span>
                    </div>
                    <div className="p-4">
                      <Bar
                        data={activeTableRows.slice(0, 6).map((r) => ({
                          label: r.segment.split(" ")[0],
                          value: r.primaryValue,
                          color: "#38BDF8",
                        }))}
                        primaryLabel="Primary Metric"
                        height={195}
                      />
                    </div>
                  </GlowCard>
                )}

                <GlowCard>
                  <div className="px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-1)]/90 font-mono text-xs flex items-center justify-between">
                    <span className="text-[var(--text-0)] font-bold">Correlation Heatmap (Illustrative)</span>
                    <span className="text-[10px] text-[var(--green)]">green–blue scale</span>
                  </div>
                  <div className="p-4">
                    <Heatmap matrix={activeMatrix} />
                  </div>
                </GlowCard>
              </div>
            </div>
          )}

          {viewMode === "table" && (
            <GlowCard>
              <div className="px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-1)]/90 font-mono text-xs flex items-center justify-between">
                <span className="text-[var(--text-0)] font-bold">df.head() · Simulated Summary Table</span>
                <span className="text-[10px] text-[var(--text-2)]">{activeTableRows.length} rows</span>
              </div>
              <div className="p-4 overflow-x-auto">
                <table className="w-full text-left border-collapse font-mono text-xs tabular-nums">
                  <thead>
                    <tr className="border-b border-[var(--border)] text-[var(--text-2)] text-[11px]">
                      {[
                        { key: "index" as const, label: "#" },
                        { key: "segment" as const, label: "Segment" },
                        { key: "primaryValue" as const, label: "Primary Metric" },
                        { key: "secondaryValue" as const, label: "Secondary" },
                        { key: "status" as const, label: "Status" },
                      ].map((col) => (
                        <th key={col.key} className="py-2.5 px-3 font-semibold">
                          <button
                            type="button"
                            onClick={() => toggleSort(col.key)}
                            className="inline-flex items-center gap-1 hover:text-[var(--green)]"
                          >
                            {col.label}
                            <ArrowUpDown size={11} />
                          </button>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {activeTableRows.map((row, rIdx) => (
                      <tr
                        key={row.segment}
                        className={`border-b border-[var(--border)]/60 transition-colors hover:bg-[var(--bg-2)]/70 ${
                          rIdx % 2 === 1 ? "bg-[var(--bg-0)]/55" : ""
                        }`}
                      >
                        <td className="py-2.5 px-3 text-[var(--text-2)]">{row.index}</td>
                        <td className="py-2.5 px-3 font-semibold text-[var(--text-0)]">
                          {row.segment}
                          <span className="block text-[10px] text-[var(--text-2)] font-normal">
                            {row.cohort}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 font-bold text-[var(--green)]">
                          {row.primaryValue} {row.primaryUnit}
                        </td>
                        <td className="py-2.5 px-3 text-[var(--blue)]">
                          {row.secondaryValue.toLocaleString()} {row.secondaryUnit}
                        </td>
                        <td className="py-2.5 px-3">
                          <span className="px-2 py-0.5 rounded bg-[#00F5A0]/10 border border-[#00F5A0]/30 text-[#00F5A0] text-[10px]">
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlowCard>
          )}

          {viewMode === "sql" && (
            <GlowCard>
              <div className="px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-1)]/90 flex items-center justify-between font-mono text-xs">
                <span className="text-[var(--text-0)] font-bold">query.sql</span>
                <button
                  type="button"
                  onClick={handleCopySql}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-[var(--border)] hover:border-[var(--green)] text-[11px] text-[var(--green)]"
                >
                  {copiedSql ? <Check size={11} /> : <Copy size={11} />}
                  {copiedSql ? "Copied" : "Copy SQL"}
                </button>
              </div>
              <pre className="p-5 overflow-x-auto font-mono text-xs leading-relaxed text-[var(--green)] bg-[var(--bg-0)]/90">
                <code>{activeSql}</code>
              </pre>
            </GlowCard>
          )}

          {/* Data-Driven Recommendation Callout */}
          <div className="p-4 rounded-xl border border-[#00F5A0]/30 bg-[#00F5A0]/8 flex items-start gap-3">
            <Lightbulb size={17} className="text-[#00F5A0] shrink-0 mt-0.5" />
            <div className="font-mono text-xs leading-relaxed text-[var(--text-1)]">
              <strong className="text-[#00F5A0] uppercase tracking-wider mr-2">
                Data-Driven Recommendation:
              </strong>
              {activeDataset === "ola-uber" && (
                <span>
                  Enforce minimum driver payouts for {vehicleFilter === "all" ? "short Auto" : vehicleFilter} trips during {timeWindow} peaks and cap surge variance at 1.6x to prevent algorithmic cancellation cascades.
                </span>
              )}
              {activeDataset === "delhi-aqi" && (
                <span>
                  Pre-allocate regional dust-suppression fleets ahead of October when falling mixing-height thermal inversions drive the r = -0.78 temperature-vs-PM2.5 spike.
                </span>
              )}
              {activeDataset === "footwear-sales" && (
                <span>
                  Keep seasonal promos on {selectedCategory} SKUs within the 10–15% optimal discount band to sustain volume lift without crossing into margin erosion.
                </span>
              )}
              {activeDataset === "t20-cricket" && (
                <span>
                  {cricketModel.keyInsight}
                </span>
              )}
            </div>
          </div>

          {/* Live Pandas Query Log Strip */}
          <div className="px-4 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)] font-mono text-[11px] flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0 overflow-x-auto">
              <Terminal size={12} className="text-[var(--blue)] shrink-0" />
              <span className="text-[var(--text-2)] shrink-0">query_log:</span>
              <code className="text-[var(--green)] whitespace-nowrap">{activeQueryLog}</code>
            </div>
            <span className="text-[10px] text-[var(--text-2)] shrink-0">live filter binding</span>
          </div>
        </div>
      </div>
    </section>
  );
}
