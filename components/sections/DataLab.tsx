"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
  createColumnHelper,
  SortingState,
} from "@tanstack/react-table";
import {
  Car,
  CloudFog,
  ShoppingBag,
  Trophy,
  Info,
  RotateCcw,
  Shuffle,
  Download,
  Image as ImageIcon,
  Table as TableIcon,
  BarChart3,
  ArrowUpDown,
  Terminal,
} from "lucide-react";
import {
  DatasetKey,
  DataLabTableRow,
  DELHI_CORR_MATRIX,
  DELHI_MONTHS,
  computeOlaUberModel,
  computeDelhiAqiModel,
  computeFootwearModel,
  computeCricketModel,
} from "@/data/datalab";
import { Panel } from "@/components/ui/Panel";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { downloadCsvFile, exportSvgChartAsPng } from "@/lib/utils";
import { Bar } from "@/components/charts/Bar";
import { Line } from "@/components/charts/Line";
import { Scatter } from "@/components/charts/Scatter";
import { Histogram } from "@/components/charts/Histogram";
import { Heatmap } from "@/components/charts/Heatmap";
import { Radar } from "@/components/charts/Radar";

const columnHelper = createColumnHelper<DataLabTableRow>();

const TABLE_COLUMNS = [
  columnHelper.accessor("segment", { header: "Segment" }),
  columnHelper.accessor("metricA", { header: "Descriptor" }),
  columnHelper.accessor("metricB", { header: "Primary Metric" }),
  columnHelper.accessor("metricC", { header: "Secondary Metric" }),
  columnHelper.accessor("status", { header: "Classification" }),
];

const REASON_FILTERS = ["Driver Abort", "Customer Wait", "Gridlock Reject", "Payment Glitch"] as const;

export function DataLab() {
  const { pushToast } = useToast();
  const chartExportRef = useRef<HTMLDivElement | null>(null);

  const [activeDataset, setActiveDataset] = useState<DatasetKey>("ola-uber");
  const [viewMode, setViewMode] = useState<"charts" | "table">("charts");
  const [tableFilter, setTableFilter] = useState("");
  const [sorting, setSorting] = useState<SortingState>([]);

  // Ola/Uber controls
  const [vehicleFilter, setVehicleFilter] = useState<string>("all");
  const [timeWindow, setTimeWindow] = useState<"morning" | "afternoon" | "evening" | "night">("evening");
  const [surgeActive, setSurgeActive] = useState<boolean>(true);
  const [activeReasons, setActiveReasons] = useState<string[]>([...REASON_FILTERS]);

  // Delhi AQI controls
  const [selectedMonth, setSelectedMonth] = useState<number>(10);
  const [humidityLevel, setHumidityLevel] = useState<number>(75);

  // Footwear controls
  const [selectedCategory, setSelectedCategory] = useState<string>("running");
  const [discountPercent, setDiscountPercent] = useState<number>(15);

  // Cricket controls
  const [cricketPhase, setCricketPhase] = useState<"powerplay" | "middle" | "death">("death");
  const [pitchCondition, setPitchCondition] = useState<"slow-turn" | "true-bounce">("slow-turn");

  const olaUberData = useMemo(
    () => computeOlaUberModel(vehicleFilter, timeWindow, surgeActive, activeReasons),
    [vehicleFilter, timeWindow, surgeActive, activeReasons]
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

  const activeQuery =
    activeDataset === "ola-uber"
      ? olaUberData.query
      : activeDataset === "delhi-aqi"
      ? aqiData.query
      : activeDataset === "footwear-sales"
      ? footwearData.query
      : cricketData.query;

  const activeTableRows = useMemo(() => {
    if (activeDataset === "ola-uber") return olaUberData.tableRows;
    if (activeDataset === "delhi-aqi") return aqiData.tableRows;
    if (activeDataset === "footwear-sales") return footwearData.tableRows;
    return cricketData.tableRows;
  }, [activeDataset, olaUberData.tableRows, aqiData.tableRows, footwearData.tableRows, cricketData.tableRows]);

  const table = useReactTable({
    data: activeTableRows,
    columns: TABLE_COLUMNS,
    state: { sorting, globalFilter: tableFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setTableFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  const handleReset = () => {
    setVehicleFilter("all");
    setTimeWindow("evening");
    setSurgeActive(true);
    setActiveReasons([...REASON_FILTERS]);
    setSelectedMonth(10);
    setHumidityLevel(75);
    setSelectedCategory("running");
    setDiscountPercent(15);
    setCricketPhase("death");
    setPitchCondition("slow-turn");
    setTableFilter("");
    pushToast("workbench parameters reset to defaults", "info");
  };

  const handleRandomize = () => {
    if (activeDataset === "ola-uber") {
      const vehicles = ["all", "auto", "mini", "sedan", "bike"];
      const windows: Array<"morning" | "afternoon" | "evening" | "night"> = [
        "morning",
        "afternoon",
        "evening",
        "night",
      ];
      setVehicleFilter(vehicles[Math.floor(Math.random() * vehicles.length)]);
      setTimeWindow(windows[Math.floor(Math.random() * windows.length)]);
      setSurgeActive(Math.random() > 0.4);
    } else if (activeDataset === "delhi-aqi") {
      setSelectedMonth(Math.floor(Math.random() * 12));
      setHumidityLevel(35 + Math.floor(Math.random() * 12) * 5);
    } else if (activeDataset === "footwear-sales") {
      const cats = ["running", "lifestyle", "training", "basketball"];
      setSelectedCategory(cats[Math.floor(Math.random() * cats.length)]);
      setDiscountPercent(Math.floor(Math.random() * 9) * 5);
    } else {
      const phases: Array<"powerplay" | "middle" | "death"> = ["powerplay", "middle", "death"];
      setCricketPhase(phases[Math.floor(Math.random() * phases.length)]);
      setPitchCondition(Math.random() > 0.5 ? "slow-turn" : "true-bounce");
    }
    pushToast("randomized scenario parameters", "info");
  };

  const handleDownloadCsv = () => {
    const csvRows = activeTableRows.map((row) => ({
      segment: row.segment,
      descriptor: row.metricA,
      primary_metric: row.metricB,
      secondary_metric: row.metricC,
      classification: row.status,
    }));
    downloadCsvFile(`${activeDataset}_illustrative_eda.csv`, csvRows);
    pushToast(`exported ${activeDataset}_illustrative_eda.csv`, "success");
  };

  const handleExportPng = () => {
    const ok = exportSvgChartAsPng(chartExportRef.current, `${activeDataset}_chart.png`);
    if (ok) {
      pushToast(`exported ${activeDataset}_chart.png`, "success");
    } else {
      pushToast("switch to Chart View to export PNG", "warning");
    }
  };

  const toggleReason = (reason: string) => {
    setActiveReasons((prev) =>
      prev.includes(reason) ? prev.filter((r) => r !== reason) : [...prev, reason]
    );
  };

  return (
    <section id="playground" className="relative z-10 w-full max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-10">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
        <div>
          <span className="font-mono text-xs text-[#22D3EE] block mb-1.5">
            {"// 03_INTERACTIVE_DATA_LAB"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Interactive EDA Lab
          </h2>
          <p className="text-sm text-[var(--text-secondary)] mt-1.5 max-w-2xl">
            Analytics workbench modeling project cohorts with live query synthesis, multi-chart visualization, and sortable tabular export.
          </p>
        </div>

        {/* Dataset Switcher Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          {[
            { id: "ola-uber" as const, label: "Ola / Uber EDA", icon: <Car size={13} /> },
            { id: "delhi-aqi" as const, label: "Delhi AQI & Weather", icon: <CloudFog size={13} /> },
            { id: "footwear-sales" as const, label: "Footwear Sales", icon: <ShoppingBag size={13} /> },
            { id: "t20-cricket" as const, label: "T20 World Cup", icon: <Trophy size={13} /> },
          ].map((tab) => (
            <Chip
              key={tab.id}
              active={activeDataset === tab.id}
              layoutId="datalab-dataset-tab"
              onClick={() => setActiveDataset(tab.id)}
              className="px-3 py-1.5 text-xs"
            >
              {tab.icon}
              <span>{tab.label}</span>
            </Chip>
          ))}
        </div>
      </div>

      {/* Main Workbench Panel */}
      <Panel
        title={`workbench_${activeDataset.replace("-", "_")}.ipynb`}
        status="ILLUSTRATIVE MODEL"
        statusTone="amber"
        rightSlot={
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleRandomize}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] font-mono text-[10px] text-[var(--text-secondary)] hover:text-[#22D3EE]"
              title="Randomize controls"
            >
              <Shuffle size={10} />
              Randomize
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] font-mono text-[10px] text-[var(--text-secondary)] hover:text-[#34D399]"
              title="Reset controls"
            >
              <RotateCcw size={10} />
              Reset
            </button>
          </div>
        }
        bodyClassName="p-4 sm:p-6 space-y-5"
      >
        {/* Preserved Methodology Note Disclaimer */}
        <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-muted)]">
          <Info size={16} className="text-[#22D3EE] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-[var(--text-primary)]">Methodology Note:</strong> Interactive demonstration using synthesized data derived from project patterns. Metrics are illustrative and should not be interpreted as production estimates.
          </p>
        </div>

        {/* Live Synthesized Pandas / SQL Query Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-[var(--bg-inset)] border border-[#22D3EE]/30 font-mono text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <Terminal size={13} className="text-[#22D3EE] shrink-0" />
            <code className="text-[#34D399] truncate">{activeQuery}</code>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setViewMode("charts")}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] border transition-colors ${
                viewMode === "charts"
                  ? "bg-[#22D3EE]/15 text-[#22D3EE] border-[#22D3EE]/40 font-bold"
                  : "text-[var(--text-muted)] border-[var(--border-subtle)]"
              }`}
            >
              <BarChart3 size={11} />
              Charts
            </button>
            <button
              type="button"
              onClick={() => setViewMode("table")}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] border transition-colors ${
                viewMode === "table"
                  ? "bg-[#22D3EE]/15 text-[#22D3EE] border-[#22D3EE]/40 font-bold"
                  : "text-[var(--text-muted)] border-[var(--border-subtle)]"
              }`}
            >
              <TableIcon size={11} />
              Data Table
            </button>
            <Button variant="ghost" size="sm" onClick={handleExportPng} className="py-1 px-2 text-[10px]">
              <ImageIcon size={11} />
              Export PNG
            </Button>
            <Button variant="ghost" size="sm" onClick={handleDownloadCsv} className="py-1 px-2 text-[10px]">
              <Download size={11} />
              Download CSV
            </Button>
          </div>
        </div>

        {/* Controls Strip per Dataset */}
        {activeDataset === "ola-uber" && (
          <div className="space-y-4 pb-4 border-b border-[var(--border-subtle)]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="ola-vehicle-select" className="block font-mono text-[11px] text-[var(--text-muted)] mb-1.5">
                  Vehicle Category (Select)
                </label>
                <select
                  id="ola-vehicle-select"
                  value={vehicleFilter}
                  onChange={(e) => setVehicleFilter(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3 py-2 font-mono text-xs text-[var(--text-primary)]"
                >
                  <option value="all">All Vehicles (Blended)</option>
                  <option value="auto">Auto Rickshaw (Highest Churn)</option>
                  <option value="mini">Mini Hatchback</option>
                  <option value="sedan">Prime Sedan</option>
                  <option value="bike">Bike Taxi</option>
                </select>
              </div>

              <div>
                <span className="block font-mono text-[11px] text-[var(--text-muted)] mb-1.5">
                  Temporal Rush Window (Segmented)
                </span>
                <div className="grid grid-cols-4 gap-1 p-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)]">
                  {(["morning", "afternoon", "evening", "night"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTimeWindow(t)}
                      className={`py-1 rounded-lg font-mono text-[11px] transition-colors ${
                        timeWindow === t
                          ? "bg-[#22D3EE]/20 text-[#22D3EE] font-semibold"
                          : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {t === "morning" ? "8-11a" : t === "afternoon" ? "12-4p" : t === "evening" ? "5-9p" : "Night"}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block font-mono text-[11px] text-[var(--text-muted)] mb-1.5">
                  Dynamic Price Multiplier (Toggle)
                </span>
                <button
                  type="button"
                  onClick={() => setSurgeActive((s) => !s)}
                  className={`w-full py-2 px-3 rounded-xl border font-mono text-xs flex items-center justify-between transition-colors ${
                    surgeActive
                      ? "bg-[#FBBF24]/10 border-[#FBBF24]/45 text-[#FBBF24] font-semibold"
                      : "bg-[var(--bg-inset)] border-[var(--border-subtle)] text-[var(--text-muted)]"
                  }`}
                >
                  <span>Peak Surge 1.5x – 2.0x</span>
                  <span className="px-2 py-0.5 rounded bg-[var(--bg-surface)] text-[10px]">
                    {surgeActive ? "ACTIVE" : "OFF"}
                  </span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono text-[10px] text-[var(--text-muted)] mr-1">
                MULTI-SELECT CAUSES:
              </span>
              {REASON_FILTERS.map((reason) => {
                const on = activeReasons.includes(reason);
                return (
                  <Chip
                    key={reason}
                    tone={on ? "cyan" : "neutral"}
                    bracketed={on}
                    onClick={() => toggleReason(reason)}
                  >
                    {reason}
                  </Chip>
                );
              })}
            </div>
          </div>
        )}

        {activeDataset === "delhi-aqi" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pb-4 border-b border-[var(--border-subtle)]">
            <div>
              <div className="flex items-center justify-between mb-1.5 font-mono text-xs">
                <label htmlFor="delhi-month-range" className="text-[var(--text-muted)]">
                  Temporal Timeline (Month Slider)
                </label>
                <span className="px-2 py-0.5 rounded bg-[#34D399]/15 text-[#34D399] font-bold tabular-nums">
                  {aqiData.currentMonth.name} ({aqiData.currentMonth.temp}°C)
                </span>
              </div>
              <input
                id="delhi-month-range"
                type="range"
                min={0}
                max={11}
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(Number(e.target.value))}
                className="w-full accent-[#34D399] cursor-pointer"
              />
              <div className="flex justify-between font-mono text-[10px] text-[var(--text-muted)]">
                <span>Jan (Winter)</span>
                <span>May (Summer)</span>
                <span>Jul (Monsoon)</span>
                <span>Nov (Peak Smog)</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5 font-mono text-xs">
                <label htmlFor="delhi-humidity-range" className="text-[var(--text-muted)]">
                  Relative Humidity Stress (Slider)
                </label>
                <span className="px-2 py-0.5 rounded bg-[#22D3EE]/15 text-[#22D3EE] font-bold tabular-nums">
                  {humidityLevel}% RH
                </span>
              </div>
              <input
                id="delhi-humidity-range"
                type="range"
                min={30}
                max={95}
                value={humidityLevel}
                onChange={(e) => setHumidityLevel(Number(e.target.value))}
                className="w-full accent-[#22D3EE] cursor-pointer"
              />
              <div className="flex justify-between font-mono text-[10px] text-[var(--text-muted)]">
                <span>Dry (30%)</span>
                <span>Normal (55%)</span>
                <span>Moist Inversion (95%)</span>
              </div>
            </div>
          </div>
        )}

        {activeDataset === "footwear-sales" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pb-4 border-b border-[var(--border-subtle)]">
            <div>
              <span className="block font-mono text-[11px] text-[var(--text-muted)] mb-1.5">
                Product Category Taxonomy
              </span>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: "running", label: "Running Shoes" },
                  { id: "lifestyle", label: "Lifestyle / Casual" },
                  { id: "training", label: "Gym & Training" },
                  { id: "basketball", label: "Basketball" },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`p-2 rounded-xl border font-mono text-xs text-left transition-colors ${
                      selectedCategory === cat.id
                        ? "bg-[#A78BFA]/15 border-[#A78BFA]/50 text-[#A78BFA] font-semibold"
                        : "bg-[var(--bg-inset)] border-[var(--border-subtle)] text-[var(--text-muted)]"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5 font-mono text-xs">
                <label htmlFor="footwear-discount-range" className="text-[var(--text-muted)]">
                  Discount Depth Simulation
                </label>
                <span className="px-2 py-0.5 rounded bg-[#A78BFA]/15 text-[#A78BFA] font-bold tabular-nums">
                  {discountPercent}% OFF
                </span>
              </div>
              <input
                id="footwear-discount-range"
                type="range"
                min={0}
                max={40}
                step={5}
                value={discountPercent}
                onChange={(e) => setDiscountPercent(Number(e.target.value))}
                className="w-full accent-[#A78BFA] cursor-pointer"
              />
              <div className="flex justify-between font-mono text-[10px] text-[var(--text-muted)]">
                <span>Full Price (0%)</span>
                <span>Optimal (15%)</span>
                <span>Erosion (35%+)</span>
              </div>
            </div>
          </div>
        )}

        {activeDataset === "t20-cricket" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pb-4 border-b border-[var(--border-subtle)]">
            <div>
              <span className="block font-mono text-[11px] text-[var(--text-muted)] mb-1.5">
                Tournament Inning Phase
              </span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "powerplay" as const, label: "Powerplay (1-6)" },
                  { id: "middle" as const, label: "Middle (7-15)" },
                  { id: "death" as const, label: "Death (16-20)" },
                ].map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setCricketPhase(p.id)}
                    className={`p-2 rounded-xl border font-mono text-xs transition-colors ${
                      cricketPhase === p.id
                        ? "bg-[#FBBF24]/15 border-[#FBBF24]/50 text-[#FBBF24] font-semibold"
                        : "bg-[var(--bg-inset)] border-[var(--border-subtle)] text-[var(--text-muted)]"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block font-mono text-[11px] text-[var(--text-muted)] mb-1.5">
                Pitch Surface Archetype
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPitchCondition("slow-turn")}
                  className={`p-2 rounded-xl border font-mono text-xs transition-colors ${
                    pitchCondition === "slow-turn"
                      ? "bg-[#FBBF24]/15 border-[#FBBF24]/50 text-[#FBBF24] font-semibold"
                      : "bg-[var(--bg-inset)] border-[var(--border-subtle)] text-[var(--text-muted)]"
                  }`}
                >
                  Caribbean Slow Grip
                </button>
                <button
                  type="button"
                  onClick={() => setPitchCondition("true-bounce")}
                  className={`p-2 rounded-xl border font-mono text-xs transition-colors ${
                    pitchCondition === "true-bounce"
                      ? "bg-[#FBBF24]/15 border-[#FBBF24]/50 text-[#FBBF24] font-semibold"
                      : "bg-[var(--bg-inset)] border-[var(--border-subtle)] text-[var(--text-muted)]"
                  }`}
                >
                  True Pace &amp; Bounce
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Live Outputs (aria-live for accessibility) */}
        <div aria-live="polite" className="space-y-5">
          {/* KPI Row */}
          {activeDataset === "ola-uber" && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 font-mono tabular-nums">
              <div className="p-3.5 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
                <span className="text-[10px] text-[var(--text-muted)] block">Cancellation Rate</span>
                <span className="text-2xl font-bold text-[#22D3EE]">{olaUberData.finalRate}%</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
                <span className="text-[10px] text-[var(--text-muted)] block">Driver-Initiated Drop</span>
                <span className="text-2xl font-bold text-[#FB7185]">{olaUberData.driverRejection}%</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
                <span className="text-[10px] text-[var(--text-muted)] block">Customer Abandonment</span>
                <span className="text-2xl font-bold text-[#FBBF24]">{olaUberData.customerCancel}%</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
                <span className="text-[10px] text-[var(--text-muted)] block">ETA Sensitivity</span>
                <span className="text-xs font-bold text-[#34D399] block mt-1">{olaUberData.etaSensitivity}</span>
              </div>
            </div>
          )}

          {activeDataset === "delhi-aqi" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono tabular-nums">
              <div className="p-3.5 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
                <span className="text-[10px] text-[var(--text-muted)] block">Simulated AQI Index</span>
                <span className="text-2xl font-bold text-[#FBBF24]">{aqiData.finalAqi} AQI</span>
                <span className="text-[10px] text-[var(--text-secondary)] block">{aqiData.status}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
                <span className="text-[10px] text-[var(--text-muted)] block">Fine Respirable PM2.5</span>
                <span className="text-2xl font-bold text-[#22D3EE]">{aqiData.finalPm25} μg/m³</span>
                <span className="text-[10px] text-[var(--text-muted)] block">WHO Safe: 15 μg/m³</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
                <span className="text-[10px] text-[var(--text-muted)] block">Thermal Inversion Factor</span>
                <span className="text-2xl font-bold text-[#A78BFA]">r = -0.78</span>
                <span className="text-[10px] text-[var(--text-muted)] block">Inverse Temp Correlation</span>
              </div>
            </div>
          )}

          {activeDataset === "footwear-sales" && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 font-mono tabular-nums">
              <div className="p-3.5 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
                <span className="text-[10px] text-[var(--text-muted)] block">Projected Monthly Units</span>
                <span className="text-2xl font-bold text-[#A78BFA]">
                  {footwearData.projectedUnits.toLocaleString()}
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
                <span className="text-[10px] text-[var(--text-muted)] block">Net Realized AOV</span>
                <span className="text-2xl font-bold text-[#22D3EE]">
                  ₹{Math.round(footwearData.netDiscountedPrice).toLocaleString()}
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
                <span className="text-[10px] text-[var(--text-muted)] block">Gross Margin</span>
                <span className="text-2xl font-bold text-[#34D399]">{footwearData.effectiveMargin}%</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
                <span className="text-[10px] text-[var(--text-muted)] block">Net Profit Pool</span>
                <span className="text-2xl font-bold text-[#FBBF24]">₹{footwearData.grossProfitLakhs}L</span>
              </div>
            </div>
          )}

          {activeDataset === "t20-cricket" && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 font-mono tabular-nums">
              <div className="p-3.5 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
                <span className="text-[10px] text-[var(--text-muted)] block">Phase Run-Rate</span>
                <span className="text-2xl font-bold text-[#FBBF24]">{cricketData.runRate} RPO</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
                <span className="text-[10px] text-[var(--text-muted)] block">Boundary %</span>
                <span className="text-2xl font-bold text-[#22D3EE]">{cricketData.boundaryPct}%</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
                <span className="text-[10px] text-[var(--text-muted)] block">Dot Ball Pressure</span>
                <span className="text-2xl font-bold text-[#FB7185]">{cricketData.dotBallPct}%</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
                <span className="text-[10px] text-[var(--text-muted)] block">Phase Wickets</span>
                <span className="text-xs font-bold text-[#34D399] block mt-1">{cricketData.wicketRisk}</span>
              </div>
            </div>
          )}

          {/* Chart View vs TanStack Table View */}
          {viewMode === "charts" ? (
            <div ref={chartExportRef} className="space-y-4">
              {activeDataset === "ola-uber" && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)]/80 space-y-2">
                    <span className="font-mono text-xs font-bold text-[var(--text-primary)] block">
                      Root-Cause Contribution (%)
                    </span>
                    <Bar
                      data={olaUberData.bars}
                      primaryLabel="Cancellation %"
                      unitSuffix="%"
                      horizontal
                      height={220}
                    />
                  </div>
                  <div className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)]/80 space-y-2">
                    <span className="font-mono text-xs font-bold text-[var(--text-primary)] block">
                      Diurnal Cancellation Curve &amp; Wait Time (min)
                    </span>
                    <Line
                      data={olaUberData.hourlyTrend}
                      primaryLabel="Cancel %"
                      secondaryLabel="Wait min"
                      showBrush
                      height={220}
                    />
                  </div>
                </div>
              )}

              {activeDataset === "delhi-aqi" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)]/80 space-y-2">
                      <span className="font-mono text-xs font-bold text-[var(--text-primary)] block">
                        12-Month AQI &amp; PM2.5 Profile (Brush to Zoom)
                      </span>
                      <Line
                        data={aqiData.monthlySeries}
                        primaryLabel="AQI"
                        secondaryLabel="PM2.5"
                        primaryColor="#34D399"
                        secondaryColor="#22D3EE"
                        showBrush
                        height={230}
                      />
                    </div>
                    <div className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)]/80 space-y-2">
                      <span className="font-mono text-xs font-bold text-[var(--text-primary)] block">
                        Ambient Temp (°C) vs AQI Scatter + Regression Fit (r = -0.78)
                      </span>
                      <Scatter
                        data={aqiData.scatterSeries}
                        xLabel="Temp (°C)"
                        yLabel="AQI"
                        height={230}
                      />
                    </div>
                  </div>
                  <div className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)]/80 space-y-2">
                    <span className="font-mono text-xs font-bold text-[var(--text-primary)] block">
                      Meteorological &amp; Pollutant Correlation Heatmap
                    </span>
                    <Heatmap matrix={DELHI_CORR_MATRIX} />
                  </div>
                </div>
              )}

              {activeDataset === "footwear-sales" && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)]/80 space-y-2">
                    <span className="font-mono text-xs font-bold text-[var(--text-primary)] block">
                      Net Profit Pool (₹L) vs Margin (%) Across Discounts
                    </span>
                    <Line
                      data={footwearData.elasticityCurve}
                      primaryLabel="Profit (₹L)"
                      secondaryLabel="Margin (%)"
                      primaryColor="#A78BFA"
                      secondaryColor="#34D399"
                      height={230}
                    />
                  </div>
                  <div className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)]/80 space-y-2">
                    <span className="font-mono text-xs font-bold text-[var(--text-primary)] block">
                      Projected Unit Distribution by Category
                    </span>
                    <Histogram
                      data={footwearData.categoryComparison}
                      label="Projected Units"
                      height={230}
                    />
                  </div>
                </div>
              )}

              {activeDataset === "t20-cricket" && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)]/80 space-y-2">
                    <span className="font-mono text-xs font-bold text-[var(--text-primary)] block">
                      Phase Tactical Profile (Radar)
                    </span>
                    <Radar
                      data={cricketData.radarData}
                      primaryLabel={`${cricketPhase} (${pitchCondition})`}
                      secondaryLabel="Tournament Mean"
                      primaryColor="#FBBF24"
                      secondaryColor="#22D3EE"
                      height={240}
                    />
                  </div>
                  <div className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)]/80 space-y-2">
                    <span className="font-mono text-xs font-bold text-[var(--text-primary)] block">
                      Phase Run-Rate Comparison (RPO)
                    </span>
                    <Bar
                      data={cricketData.phaseBars}
                      primaryLabel="Run Rate"
                      unitSuffix="RPO"
                      height={240}
                    />
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* TanStack Table View */
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <input
                  type="text"
                  aria-label="Filter data table rows"
                  placeholder="Filter table rows..."
                  value={tableFilter}
                  onChange={(e) => setTableFilter(e.target.value)}
                  className="w-full sm:w-64 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] font-mono text-xs text-[var(--text-primary)]"
                />
                <span className="font-mono text-[10px] text-[var(--text-muted)] tabular-nums">
                  {table.getRowModel().rows.length} rows (illustrative)
                </span>
              </div>

              <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)]">
                <table className="w-full text-left font-mono text-xs tabular-nums">
                  <thead className="bg-[var(--bg-inset)] border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
                    {table.getHeaderGroups().map((headerGroup) => (
                      <tr key={headerGroup.id}>
                        {headerGroup.headers.map((header) => (
                          <th key={header.id} className="px-3.5 py-2.5">
                            <button
                              type="button"
                              onClick={header.column.getToggleSortingHandler()}
                              className="inline-flex items-center gap-1 hover:text-[#22D3EE]"
                            >
                              {flexRender(header.column.columnDef.header, header.getContext())}
                              <ArrowUpDown size={11} />
                            </button>
                          </th>
                        ))}
                      </tr>
                    ))}
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)]/60">
                    {table.getRowModel().rows.map((row) => (
                      <tr key={row.id} className="hover:bg-[var(--bg-inset)]/60">
                        {row.getVisibleCells().map((cell) => (
                          <td key={cell.id} className="px-3.5 py-2 text-[var(--text-secondary)]">
                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Data-Driven Recommendation / Statistical Finding Callout */}
          <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-xs text-[var(--text-secondary)]">
            <Info size={16} className="text-[#22D3EE] shrink-0 mt-0.5" />
            <div>
              {activeDataset === "ola-uber" && (
                <>
                  <strong className="text-[#22D3EE]">Data-Driven Recommendation:</strong> Implementing localized driver bonus guaranteed zones in 5:30-8:00 PM reduces auto driver cancellation probability by an estimated 14.8%.
                </>
              )}
              {activeDataset === "delhi-aqi" && (
                <>
                  <strong className="text-[#34D399]">Data-Driven Recommendation:</strong> Trigger proactive 48-hour GRAP dust &amp; transit interventions when temperatures drop below 15°C and forecasted surface winds dip under 5 km/h (currently {DELHI_MONTHS[selectedMonth].name}).
                </>
              )}
              {activeDataset === "footwear-sales" && (
                <>
                  <strong className="text-[#A78BFA]">Data-Driven Recommendation:</strong> Maintain promotional discounts inside the 10–15% sweet spot to maximize sell-through velocity without sacrificing net margin.
                </>
              )}
              {activeDataset === "t20-cricket" && (
                <>
                  <strong className="text-[#FBBF24]">Statistical Finding:</strong> {cricketData.keyInsight}
                </>
              )}
            </div>
          </div>
        </div>
      </Panel>
    </section>
  );
}
