"use client";

import React, { useMemo, useState } from "react";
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
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { Bar } from "@/components/charts/Bar";
import { Line } from "@/components/charts/Line";
import { Scatter } from "@/components/charts/Scatter";
import { Radar } from "@/components/charts/Radar";
import { useReducedMotionSafe } from "@/lib/hooks";

type ViewMode = "chart" | "table" | "sql";
type SortField = "index" | "segment" | "primaryValue" | "secondaryValue" | "status";

export function DataLab() {
  const { pushToast } = useToast();
  const reducedMotion = useReducedMotionSafe();

  const [activeDataset, setActiveDataset] = useState<DatasetKey>("ola-uber");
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

  const olaUberData = useMemo(
    () => computeOlaUberModel(vehicleFilter, timeWindow, surgeMultiplier),
    [vehicleFilter, timeWindow, surgeMultiplier]
  );

  const aqiData = useMemo(
    () => computeDelhiAqiModel(selectedMonth, humidityLevel),
    [selectedMonth, humidityLevel]
  );

  const footwearData = useMemo(
    () => computeFootwearModel(selectedCategory, discountPercent),
    [selectedCategory, discountPercent]
  );

  const cricketData = useMemo(
    () => computeCricketModel(cricketPhase, pitchCondition),
    [cricketPhase, pitchCondition]
  );

  const activeSql =
    activeDataset === "ola-uber"
      ? olaUberData.sql
      : activeDataset === "delhi-aqi"
      ? aqiData.sql
      : activeDataset === "footwear-sales"
      ? footwearData.sql
      : cricketData.sql;

  const rawRows: DataLabTableRow[] = useMemo(() => {
    if (activeDataset === "ola-uber") return olaUberData.tableRows;
    if (activeDataset === "delhi-aqi") return aqiData.tableRows;
    if (activeDataset === "footwear-sales") return footwearData.tableRows;
    return cricketData.tableRows;
  }, [activeDataset, olaUberData.tableRows, aqiData.tableRows, footwearData.tableRows, cricketData.tableRows]);

  const sortedRows = useMemo(() => {
    const copy = [...rawRows];
    copy.sort((a, b) => {
      const av = a[sortField];
      const bv = b[sortField];
      if (typeof av === "number" && typeof bv === "number") {
        return sortAsc ? av - bv : bv - av;
      }
      return sortAsc
        ? String(av).localeCompare(String(bv))
        : String(bv).localeCompare(String(av));
    });
    return copy;
  }, [rawRows, sortField, sortAsc]);

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAsc((prev) => !prev);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const handleReset = () => {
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

  return (
    <section
      id="playground"
      className="relative z-10 w-full max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-10"
    >
      {/* Header + Animated Dataset Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[var(--green)] block mb-1.5">
            {"// 03 DATA LAB"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-0)]">
            Interactive EDA Lab
          </h2>
          <p className="text-sm text-[var(--text-1)] mt-1.5 max-w-2xl">
            BI dashboard workbench modeled from project datasets. Adjust filters to inspect reactive KPIs, charts, DataFrame tables, and SQL queries.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-1)]">
          {[
            { id: "ola-uber" as const, label: "Ola / Uber EDA", icon: <Car size={13} /> },
            { id: "delhi-aqi" as const, label: "Delhi AQI & Weather", icon: <CloudFog size={13} /> },
            { id: "footwear-sales" as const, label: "Footwear Sales", icon: <ShoppingBag size={13} /> },
            { id: "t20-cricket" as const, label: "T20 World Cup", icon: <Trophy size={13} /> },
          ].map((tab) => {
            const active = activeDataset === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveDataset(tab.id)}
                className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-xs transition-colors ${
                  active ? "text-[#050A10] font-bold" : "text-[var(--text-1)] hover:text-[var(--text-0)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="datalab-active-tab"
                    transition={
                      reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-lg bg-signature-gradient"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {tab.icon}
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <GlowCard>
        <div className="p-5 sm:p-7 space-y-6">
          {/* Methodology Note Banner */}
          <div className="flex items-start gap-3 p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/85 font-mono text-xs text-[var(--text-1)]">
            <Info size={16} className="text-[var(--cyan)] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-[var(--text-0)]">Methodology Note:</strong> Interactive demonstration using synthesized data derived from project patterns. Metrics are illustrative and should not be interpreted as production estimates.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Power BI Filter Control Panel */}
            <aside className="lg:col-span-4 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/80 p-4 space-y-5">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2.5">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--green)]">
                  Filters &amp; Parameters
                </span>
                <Button variant="ghost" onClick={handleReset} className="text-[11px]">
                  <RotateCcw size={11} />
                  Reset filters
                </Button>
              </div>

              {activeDataset === "ola-uber" && (
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="ola-vehicle-select"
                      className="block font-mono text-[11px] text-[var(--text-2)] mb-1.5"
                    >
                      Vehicle Category
                    </label>
                    <select
                      id="ola-vehicle-select"
                      value={vehicleFilter}
                      onChange={(e) => setVehicleFilter(e.target.value)}
                      className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-1)] px-3 py-2 font-mono text-xs text-[var(--text-0)]"
                    >
                      <option value="all">All Vehicles (Blended)</option>
                      <option value="auto">Auto Rickshaw (Highest Churn)</option>
                      <option value="mini">Mini Hatchback</option>
                      <option value="sedan">Prime Sedan</option>
                      <option value="bike">Bike Taxi</option>
                    </select>
                  </div>

                  <div>
                    <span className="block font-mono text-[11px] text-[var(--text-2)] mb-1.5">
                      Temporal Rush Window
                    </span>
                    <div className="grid grid-cols-4 gap-1 p-1 rounded-lg border border-[var(--border)] bg-[var(--bg-1)]">
                      {(["morning", "afternoon", "evening", "night"] as const).map((w) => (
                        <button
                          key={w}
                          type="button"
                          onClick={() => setTimeWindow(w)}
                          className={`py-1.5 rounded font-mono text-[10px] transition-colors ${
                            timeWindow === w
                              ? "bg-[var(--green)]/20 text-[var(--green)] font-bold"
                              : "text-[var(--text-2)] hover:text-[var(--text-0)]"
                          }`}
                        >
                          {w === "morning" ? "8-11a" : w === "afternoon" ? "12-4p" : w === "evening" ? "5-9p" : "Night"}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2 font-mono text-[11px]">
                      <label htmlFor="ola-surge-slider" className="text-[var(--text-2)]">
                        Dynamic Price Multiplier
                      </label>
                      <span className="px-2 py-0.5 rounded-full bg-signature-gradient text-[#050A10] font-bold tabular-nums text-[10px]">
                        {surgeMultiplier.toFixed(1)}x
                      </span>
                    </div>
                    <input
                      id="ola-surge-slider"
                      type="range"
                      min={1.0}
                      max={2.0}
                      step={0.1}
                      value={surgeMultiplier}
                      onChange={(e) => setSurgeMultiplier(Number(e.target.value))}
                      className="w-full h-2 rounded-full appearance-none cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, #10F5A0 0%, #22D3EE ${
                          (surgeMultiplier - 1) * 100
                        }%, #101B29 ${(surgeMultiplier - 1) * 100}%)`,
                      }}
                    />
                    <div className="flex justify-between font-mono text-[10px] text-[var(--text-2)] mt-1">
                      <span>1.0x Base</span>
                      <span>1.5x Surge</span>
                      <span>2.0x Peak</span>
                    </div>
                  </div>
                </div>
              )}

              {activeDataset === "delhi-aqi" && (
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2 font-mono text-[11px]">
                      <label htmlFor="aqi-month-slider" className="text-[var(--text-2)]">
                        Month Selector
                      </label>
                      <span className="px-2 py-0.5 rounded-full bg-signature-gradient text-[#050A10] font-bold tabular-nums text-[10px]">
                        {aqiData.currentMonth.name} ({aqiData.currentMonth.temp}°C)
                      </span>
                    </div>
                    <input
                      id="aqi-month-slider"
                      type="range"
                      min={0}
                      max={11}
                      value={selectedMonth}
                      onChange={(e) => setSelectedMonth(Number(e.target.value))}
                      className="w-full h-2 rounded-full appearance-none cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, #10F5A0 0%, #3B82F6 ${
                          (selectedMonth / 11) * 100
                        }%, #101B29 ${(selectedMonth / 11) * 100}%)`,
                      }}
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2 font-mono text-[11px]">
                      <label htmlFor="aqi-rh-slider" className="text-[var(--text-2)]">
                        Relative Humidity
                      </label>
                      <span className="px-2 py-0.5 rounded-full bg-signature-gradient text-[#050A10] font-bold tabular-nums text-[10px]">
                        {humidityLevel}% RH
                      </span>
                    </div>
                    <input
                      id="aqi-rh-slider"
                      type="range"
                      min={30}
                      max={95}
                      value={humidityLevel}
                      onChange={(e) => setHumidityLevel(Number(e.target.value))}
                      className="w-full h-2 rounded-full appearance-none cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, #10F5A0 0%, #22D3EE ${
                          ((humidityLevel - 30) / 65) * 100
                        }%, #101B29 ${((humidityLevel - 30) / 65) * 100}%)`,
                      }}
                    />
                  </div>
                </div>
              )}

              {activeDataset === "footwear-sales" && (
                <div className="space-y-4">
                  <div>
                    <span className="block font-mono text-[11px] text-[var(--text-2)] mb-1.5">
                      Category Taxonomy
                    </span>
                    <div className="grid grid-cols-2 gap-1.5">
                      {["running", "lifestyle", "training", "basketball"].map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setSelectedCategory(cat)}
                          className={`p-2 rounded-lg border font-mono text-xs capitalize transition-colors ${
                            selectedCategory === cat
                              ? "border-[var(--green)] bg-[var(--green)]/15 text-[var(--green)] font-bold"
                              : "border-[var(--border)] bg-[var(--bg-1)] text-[var(--text-1)]"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2 font-mono text-[11px]">
                      <label htmlFor="footwear-disc-slider" className="text-[var(--text-2)]">
                        Discount Depth
                      </label>
                      <span className="px-2 py-0.5 rounded-full bg-signature-gradient text-[#050A10] font-bold tabular-nums text-[10px]">
                        {discountPercent}% OFF
                      </span>
                    </div>
                    <input
                      id="footwear-disc-slider"
                      type="range"
                      min={0}
                      max={40}
                      step={5}
                      value={discountPercent}
                      onChange={(e) => setDiscountPercent(Number(e.target.value))}
                      className="w-full h-2 rounded-full appearance-none cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, #10F5A0 0%, #3B82F6 ${
                          (discountPercent / 40) * 100
                        }%, #101B29 ${(discountPercent / 40) * 100}%)`,
                      }}
                    />
                  </div>
                </div>
              )}

              {activeDataset === "t20-cricket" && (
                <div className="space-y-4">
                  <div>
                    <span className="block font-mono text-[11px] text-[var(--text-2)] mb-1.5">
                      Inning Phase
                    </span>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(["powerplay", "middle", "death"] as const).map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setCricketPhase(p)}
                          className={`p-2 rounded-lg border font-mono text-[11px] capitalize transition-colors ${
                            cricketPhase === p
                              ? "border-[var(--green)] bg-[var(--green)]/15 text-[var(--green)] font-bold"
                              : "border-[var(--border)] bg-[var(--bg-1)] text-[var(--text-1)]"
                          }`}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block font-mono text-[11px] text-[var(--text-2)] mb-1.5">
                      Pitch Surface Archetype
                    </span>
                    <div className="grid grid-cols-1 gap-1.5">
                      {[
                        { id: "slow-turn" as const, label: "Caribbean Slow Grip" },
                        { id: "true-bounce" as const, label: "True Pace & High Bounce" },
                      ].map((pitch) => (
                        <button
                          key={pitch.id}
                          type="button"
                          onClick={() => setPitchCondition(pitch.id)}
                          className={`p-2 rounded-lg border font-mono text-xs text-left transition-colors ${
                            pitchCondition === pitch.id
                              ? "border-[var(--blue)] bg-[var(--blue)]/15 text-[var(--cyan)] font-bold"
                              : "border-[var(--border)] bg-[var(--bg-1)] text-[var(--text-1)]"
                          }`}
                        >
                          {pitch.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* View As Toggle: Chart | Table | SQL */}
              <div className="pt-3 border-t border-[var(--border)] space-y-2">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--text-2)]">
                  View As
                </span>
                <div className="grid grid-cols-3 gap-1 p-1 rounded-lg border border-[var(--border)] bg-[var(--bg-1)]">
                  {[
                    { id: "chart" as const, label: "Chart", icon: <BarChart3 size={12} /> },
                    { id: "table" as const, label: "Table", icon: <TableIcon size={12} /> },
                    { id: "sql" as const, label: "SQL", icon: <Code2 size={12} /> },
                  ].map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setViewMode(mode.id)}
                      className={`inline-flex items-center justify-center gap-1 py-1.5 rounded font-mono text-[11px] transition-colors ${
                        viewMode === mode.id
                          ? "bg-signature-gradient text-[#050A10] font-bold"
                          : "text-[var(--text-2)] hover:text-[var(--text-0)]"
                      }`}
                    >
                      {mode.icon}
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            {/* Right Output Panel: KPI Scorecards + Chart/Table/SQL + Recommendation */}
            <div className="lg:col-span-8 space-y-5" aria-live="polite">
              {/* KPI Scorecards with Delta Arrows */}
              {activeDataset === "ola-uber" && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono tabular-nums">
                  <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/80 space-y-1">
                    <span className="text-[10px] text-[var(--text-2)] block">Calculated Cancellation Rate</span>
                    <div className="text-xl font-bold text-[var(--green)]">{olaUberData.finalRate}%</div>
                    <span className={`text-[10px] ${olaUberData.deltaRate > 0 ? "text-[var(--warn)]" : "text-[var(--cyan)]"}`}>
                      {olaUberData.deltaRate >= 0 ? `▲ +${olaUberData.deltaRate}%` : `▼ ${olaUberData.deltaRate}%`} vs baseline
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/80 space-y-1">
                    <span className="text-[10px] text-[var(--text-2)] block">Driver-Initiated Drop</span>
                    <div className="text-xl font-bold text-[var(--blue)]">{olaUberData.driverRejection}%</div>
                    <span className="text-[10px] text-[var(--text-2)]">62% of cancels</span>
                  </div>
                  <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/80 space-y-1">
                    <span className="text-[10px] text-[var(--text-2)] block">Customer Abandonment</span>
                    <div className="text-xl font-bold text-[var(--cyan)]">{olaUberData.customerCancel}%</div>
                    <span className="text-[10px] text-[var(--text-2)]">wait-time drop</span>
                  </div>
                  <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/80 space-y-1">
                    <span className="text-[10px] text-[var(--text-2)] block">ETA Drop-Off Sensitivity</span>
                    <div className="text-xs font-bold text-[var(--green)] pt-1">{olaUberData.etaSensitivity}</div>
                  </div>
                </div>
              )}

              {activeDataset === "delhi-aqi" && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono tabular-nums">
                  <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/80 space-y-1">
                    <span className="text-[10px] text-[var(--text-2)] block">Simulated AQI Index</span>
                    <div className="text-2xl font-bold text-[var(--green)]">{aqiData.finalAqi} AQI</div>
                    <span className="text-[10px] text-[var(--warn)]">
                      {aqiData.deltaAqi >= 0 ? `▲ +${aqiData.deltaAqi}` : `▼ ${aqiData.deltaAqi}`} vs Nov peak · {aqiData.status}
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/80 space-y-1">
                    <span className="text-[10px] text-[var(--text-2)] block">Fine Respirable PM2.5</span>
                    <div className="text-2xl font-bold text-[var(--cyan)]">{aqiData.finalPm25} μg/m³</div>
                    <span className="text-[10px] text-[var(--text-2)]">WHO Safe: 15 μg/m³</span>
                  </div>
                  <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/80 space-y-1">
                    <span className="text-[10px] text-[var(--text-2)] block">Thermal Inversion Factor</span>
                    <div className="text-2xl font-bold text-[var(--blue)]">r = -0.78</div>
                    <span className="text-[10px] text-[var(--text-2)]">Temp vs PM2.5</span>
                  </div>
                </div>
              )}

              {activeDataset === "footwear-sales" && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono tabular-nums">
                  <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/80 space-y-1">
                    <span className="text-[10px] text-[var(--text-2)] block">Projected Monthly Units</span>
                    <div className="text-xl font-bold text-[var(--green)]">
                      {footwearData.projectedUnits.toLocaleString()}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/80 space-y-1">
                    <span className="text-[10px] text-[var(--text-2)] block">Net Realized AOV</span>
                    <div className="text-xl font-bold text-[var(--cyan)]">
                      ₹{Math.round(footwearData.netDiscountedPrice).toLocaleString()}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/80 space-y-1">
                    <span className="text-[10px] text-[var(--text-2)] block">Gross Margin</span>
                    <div className="text-xl font-bold text-[var(--blue)]">{footwearData.effectiveMargin}%</div>
                    <span className="text-[10px] text-[var(--text-2)]">
                      {footwearData.deltaMargin >= 0 ? `▲ +${footwearData.deltaMargin}%` : `▼ ${footwearData.deltaMargin}%`} vs 15% opt.
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/80 space-y-1">
                    <span className="text-[10px] text-[var(--text-2)] block">Net Profit Pool</span>
                    <div className="text-xl font-bold text-[var(--green)]">₹{footwearData.grossProfitLakhs}L</div>
                  </div>
                </div>
              )}

              {activeDataset === "t20-cricket" && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono tabular-nums">
                  <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/80 space-y-1">
                    <span className="text-[10px] text-[var(--text-2)] block">Phase Run-Rate</span>
                    <div className="text-xl font-bold text-[var(--green)]">{cricketData.runRate} RPO</div>
                    <span className="text-[10px] text-[var(--text-2)]">
                      {cricketData.deltaRpo >= 0 ? `▲ +${cricketData.deltaRpo}` : `▼ ${cricketData.deltaRpo}`} vs death base
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/80 space-y-1">
                    <span className="text-[10px] text-[var(--text-2)] block">Boundary %</span>
                    <div className="text-xl font-bold text-[var(--cyan)]">{cricketData.boundaryPct}%</div>
                  </div>
                  <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/80 space-y-1">
                    <span className="text-[10px] text-[var(--text-2)] block">Dot Ball Pressure</span>
                    <div className="text-xl font-bold text-[var(--warn)]">{cricketData.dotBallPct}%</div>
                  </div>
                  <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/80 space-y-1">
                    <span className="text-[10px] text-[var(--text-2)] block">Phase Wickets</span>
                    <div className="text-xs font-bold text-[var(--blue)] pt-1">{cricketData.wicketRisk}</div>
                  </div>
                </div>
              )}

              {/* Active View Content: Chart | Table | SQL */}
              {viewMode === "chart" && (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/80 p-4 space-y-4">
                  {activeDataset === "ola-uber" && (
                    <>
                      <div className="flex items-center justify-between font-mono text-xs text-[var(--text-1)]">
                        <span>Root-Cause Distribution (Relative Contribution)</span>
                        <span className="text-[var(--text-2)]">Illustrative · N = 120,000</span>
                      </div>
                      <Bar
                        data={olaUberData.bars}
                        primaryLabel="Contribution"
                        unitSuffix="%"
                        horizontal
                        height={240}
                      />
                    </>
                  )}

                  {activeDataset === "delhi-aqi" && (
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <span className="font-mono text-xs text-[var(--text-1)] block">
                          12-Month AQI &amp; PM2.5 Profile
                        </span>
                        <Line
                          data={aqiData.monthlySeries}
                          primaryLabel="AQI"
                          secondaryLabel="PM2.5"
                          primaryColor="#10F5A0"
                          secondaryColor="#3B82F6"
                          showBrush
                          height={230}
                        />
                      </div>
                      <div className="space-y-2">
                        <span className="font-mono text-xs text-[var(--text-1)] block">
                          Temp (°C) vs AQI Scatter + Fit
                        </span>
                        <Scatter
                          data={aqiData.scatterSeries}
                          xLabel="Temp (°C)"
                          yLabel="AQI"
                          pointColor="#10F5A0"
                          trendColor="#3B82F6"
                          height={230}
                        />
                      </div>
                    </div>
                  )}

                  {activeDataset === "footwear-sales" && (
                    <>
                      <span className="font-mono text-xs text-[var(--text-1)] block">
                        Net Profit Pool (₹L) vs Gross Margin (%) Across Discounts
                      </span>
                      <Line
                        data={footwearData.elasticityCurve}
                        primaryLabel="Profit (₹L)"
                        secondaryLabel="Margin (%)"
                        primaryColor="#10F5A0"
                        secondaryColor="#3B82F6"
                        height={240}
                      />
                    </>
                  )}

                  {activeDataset === "t20-cricket" && (
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <span className="font-mono text-xs text-[var(--text-1)] block">
                          Phase Run-Rate Comparison (RPO)
                        </span>
                        <Bar
                          data={cricketData.phaseBars}
                          primaryLabel="Run Rate"
                          unitSuffix="RPO"
                          height={230}
                        />
                      </div>
                      <div className="space-y-2">
                        <span className="font-mono text-xs text-[var(--text-1)] block">
                          Phase Tactical Radar
                        </span>
                        <Radar
                          data={cricketData.radarData}
                          primaryLabel={cricketPhase}
                          secondaryLabel="Baseline"
                          primaryColor="#10F5A0"
                          secondaryColor="#3B82F6"
                          height={230}
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {viewMode === "table" && (
                <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/85">
                  <table className="w-full text-left font-mono text-xs tabular-nums">
                    <thead className="bg-[var(--bg-2)]/70 border-b border-[var(--border)] text-[var(--text-1)]">
                      <tr>
                        <th className="px-3 py-2.5">
                          <button
                            type="button"
                            onClick={() => toggleSort("index")}
                            className="inline-flex items-center gap-1 hover:text-[var(--green)]"
                          >
                            idx <ArrowUpDown size={11} />
                          </button>
                        </th>
                        <th className="px-3 py-2.5">
                          <button
                            type="button"
                            onClick={() => toggleSort("segment")}
                            className="inline-flex items-center gap-1 hover:text-[var(--green)]"
                          >
                            segment <ArrowUpDown size={11} />
                          </button>
                        </th>
                        <th className="px-3 py-2.5">cohort</th>
                        <th className="px-3 py-2.5">
                          <button
                            type="button"
                            onClick={() => toggleSort("primaryValue")}
                            className="inline-flex items-center gap-1 hover:text-[var(--green)]"
                          >
                            primary <ArrowUpDown size={11} />
                          </button>
                        </th>
                        <th className="px-3 py-2.5">
                          <button
                            type="button"
                            onClick={() => toggleSort("secondaryValue")}
                            className="inline-flex items-center gap-1 hover:text-[var(--green)]"
                          >
                            secondary <ArrowUpDown size={11} />
                          </button>
                        </th>
                        <th className="px-3 py-2.5">
                          <button
                            type="button"
                            onClick={() => toggleSort("status")}
                            className="inline-flex items-center gap-1 hover:text-[var(--green)]"
                          >
                            status <ArrowUpDown size={11} />
                          </button>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)]/60">
                      {sortedRows.map((row) => (
                        <tr key={row.index} className="even:bg-[var(--bg-1)]/60 hover:bg-[var(--bg-2)]/50">
                          <td className="px-3 py-2 text-[var(--text-2)]">{row.index}</td>
                          <td className="px-3 py-2 text-[var(--text-0)] font-semibold">{row.segment}</td>
                          <td className="px-3 py-2 text-[var(--text-1)]">{row.cohort}</td>
                          <td className="px-3 py-2 text-[var(--green)] font-bold">
                            {row.primaryValue} {row.primaryUnit}
                          </td>
                          <td className="px-3 py-2 text-[var(--cyan)]">
                            {row.secondaryValue.toLocaleString()} {row.secondaryUnit}
                          </td>
                          <td className="px-3 py-2 text-[var(--text-1)]">{row.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {viewMode === "sql" && (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-0)] overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-1)] font-mono text-xs">
                    <span className="text-[var(--cyan)]">query_{activeDataset.replace("-", "_")}.sql</span>
                    <button
                      type="button"
                      onClick={handleCopySql}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[var(--border)] bg-[var(--bg-0)] text-[var(--text-1)] hover:text-[var(--green)]"
                    >
                      {copiedSql ? <Check size={12} className="text-[var(--green)]" /> : <Copy size={12} />}
                      {copiedSql ? "Copied" : "Copy SQL"}
                    </button>
                  </div>
                  <pre className="p-4 overflow-x-auto font-mono text-xs leading-6 text-[var(--green)]">
                    <code>{activeSql}</code>
                  </pre>
                </div>
              )}

              {/* Highlighted Insight Callout */}
              <div className="flex items-start gap-3 p-4 rounded-xl border border-[var(--green)]/30 bg-[var(--green)]/8 text-xs sm:text-sm text-[var(--text-1)]">
                <Lightbulb size={17} className="text-[var(--green)] shrink-0 mt-0.5" />
                <div>
                  {activeDataset === "ola-uber" && (
                    <>
                      <strong className="text-[var(--green)]">Data-Driven Recommendation:</strong> Implementing localized driver bonus guaranteed zones in 5:30-8:00 PM reduces auto driver cancellation probability by an estimated 14.8%.
                    </>
                  )}
                  {activeDataset === "delhi-aqi" && (
                    <>
                      <strong className="text-[var(--green)]">Data-Driven Recommendation:</strong> Activate 48-hour preventive GRAP measures when ambient temperature drops below 15°C and surface winds fall under 5 km/h (selected: {DELHI_MONTHS[selectedMonth].name}).
                    </>
                  )}
                  {activeDataset === "footwear-sales" && (
                    <>
                      <strong className="text-[var(--green)]">Data-Driven Recommendation:</strong> Moderate 10–15% discounts preserve gross margin while sustaining healthy unit turnover.
                    </>
                  )}
                  {activeDataset === "t20-cricket" && (
                    <>
                      <strong className="text-[var(--green)]">Statistical Finding:</strong> {cricketData.keyInsight}
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </GlowCard>
    </section>
  );
}
