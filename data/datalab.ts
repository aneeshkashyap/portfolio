import type { BarDatum } from "@/components/charts/Bar";
import type { LineDatum } from "@/components/charts/Line";
import type { ScatterDatum } from "@/components/charts/Scatter";
import type { HeatmapMatrix } from "@/components/charts/Heatmap";
import type { RadarDatum } from "@/components/charts/Radar";

export type DatasetKey = "ola-uber" | "delhi-aqi" | "footwear-sales" | "t20-cricket";

export interface DataLabTableRow {
  segment: string;
  metricA: string;
  metricB: number;
  metricC: number;
  status: string;
}

export const DELHI_MONTHS = [
  { name: "Jan", temp: 13, baseAqi: 395, pm25: 280, pm10: 410 },
  { name: "Feb", temp: 18, baseAqi: 290, pm25: 195, pm10: 310 },
  { name: "Mar", temp: 24, baseAqi: 215, pm25: 140, pm10: 250 },
  { name: "Apr", temp: 31, baseAqi: 190, pm25: 110, pm10: 240 },
  { name: "May", temp: 36, baseAqi: 175, pm25: 95, pm10: 230 },
  { name: "Jun", temp: 35, baseAqi: 155, pm25: 80, pm10: 190 },
  { name: "Jul", temp: 32, baseAqi: 110, pm25: 55, pm10: 120 },
  { name: "Aug", temp: 30, baseAqi: 95, pm25: 45, pm10: 105 },
  { name: "Sep", temp: 29, baseAqi: 135, pm25: 75, pm10: 150 },
  { name: "Oct", temp: 26, baseAqi: 285, pm25: 185, pm10: 320 },
  { name: "Nov", temp: 19, baseAqi: 445, pm25: 340, pm10: 480 },
  { name: "Dec", temp: 14, baseAqi: 420, pm25: 310, pm10: 460 },
];

export const DELHI_CORR_MATRIX: HeatmapMatrix = {
  labels: ["Temp °C", "Wind km/h", "PM2.5", "AQI"],
  values: [
    [1.0, 0.42, -0.78, -0.74],
    [0.42, 1.0, -0.68, -0.71],
    [-0.78, -0.68, 1.0, 0.96],
    [-0.74, -0.71, 0.96, 1.0],
  ],
};

export function computeOlaUberModel(
  vehicleFilter: string,
  timeWindow: "morning" | "afternoon" | "evening" | "night",
  surgeActive: boolean,
  activeReasons: string[]
) {
  const baseRates: Record<string, number> = {
    all: 28.4,
    auto: 38.2,
    mini: 24.1,
    sedan: 18.4,
    bike: 14.7,
  };

  const timeMultipliers = {
    morning: 1.15,
    afternoon: 0.75,
    evening: 1.45,
    night: 0.9,
  };

  let rate = (baseRates[vehicleFilter] ?? 28.4) * timeMultipliers[timeWindow];
  if (surgeActive) rate *= 1.12;

  const finalRate = Math.min(Math.round(rate * 10) / 10, 68.5);
  const etaSensitivity = timeWindow === "evening" ? "High (7.2 min threshold)" : "Moderate (9.5 min)";
  const driverRejection = Math.round(finalRate * 0.62 * 10) / 10;
  const customerCancel = Math.round((finalRate - driverRejection) * 10) / 10;

  const allBars: BarDatum[] = [
    { label: "Driver Abort", value: driverRejection, color: "#FB7185" },
    { label: "Customer Wait", value: customerCancel, color: "#FBBF24" },
    { label: "Gridlock Reject", value: Math.round(finalRate * 0.45 * 10) / 10, color: "#A78BFA" },
    { label: "Payment Glitch", value: 3.2, color: "#22D3EE" },
  ];

  const bars = activeReasons.length > 0
    ? allBars.filter((b) => activeReasons.includes(b.label))
    : allBars;

  const hourlyTrend: LineDatum[] = [
    { label: "06h", value: Math.round(finalRate * 0.55 * 10) / 10, secondary: 4.5 },
    { label: "09h", value: Math.round(finalRate * 0.92 * 10) / 10, secondary: 6.8 },
    { label: "13h", value: Math.round(finalRate * 0.64 * 10) / 10, secondary: 5.1 },
    { label: "17h", value: Math.round(finalRate * 0.98 * 10) / 10, secondary: 7.4 },
    { label: "20h", value: Math.round(finalRate * 1.05 * 10) / 10, secondary: 8.1 },
    { label: "23h", value: Math.round(finalRate * 0.72 * 10) / 10, secondary: 5.9 },
  ];

  const tableRows: DataLabTableRow[] = bars.map((b) => ({
    segment: b.label,
    metricA: vehicleFilter.toUpperCase(),
    metricB: b.value,
    metricC: Math.round(b.value * 1200),
    status: b.value > 20 ? "Critical" : b.value > 10 ? "Elevated" : "Baseline",
  }));

  const windowCode =
    timeWindow === "morning"
      ? "8-11a"
      : timeWindow === "afternoon"
      ? "12-4p"
      : timeWindow === "evening"
      ? "5-9p"
      : "Night";

  const query = `df[(df['vehicle']=='${vehicleFilter}') & (df['window']=='${windowCode}') & (df['surge']==${surgeActive ? "True" : "False"})].groupby('reason')['cancel_pct'].mean()`;

  return { finalRate, etaSensitivity, driverRejection, customerCancel, bars, hourlyTrend, tableRows, query };
}

export function computeDelhiAqiModel(selectedMonth: number, humidityLevel: number) {
  const currentMonth = DELHI_MONTHS[selectedMonth] ?? DELHI_MONTHS[10];
  const humidityDelta = (humidityLevel - 50) * 0.6;
  const finalAqi = Math.round(Math.min(500, Math.max(50, currentMonth.baseAqi + humidityDelta)));
  const finalPm25 = Math.round(currentMonth.pm25 + humidityDelta * 0.7);

  let status = "Moderate";
  let tone: "emerald" | "amber" | "rose" | "violet" = "amber";
  if (finalAqi <= 100) {
    status = "Satisfactory";
    tone = "emerald";
  } else if (finalAqi <= 250) {
    status = "Poor / Unhealthy";
    tone = "amber";
  } else if (finalAqi <= 380) {
    status = "Severe";
    tone = "rose";
  } else {
    status = "Hazardous Emergency";
    tone = "violet";
  }

  const monthlySeries: LineDatum[] = DELHI_MONTHS.map((m) => ({
    label: m.name,
    value: Math.round(Math.min(500, Math.max(50, m.baseAqi + humidityDelta))),
    secondary: Math.round(m.pm25 + humidityDelta * 0.7),
  }));

  const scatterSeries: ScatterDatum[] = DELHI_MONTHS.map((m) => {
    const adjustedAqi = Math.round(Math.min(500, Math.max(50, m.baseAqi + humidityDelta)));
    // Linear fit line approximation for visual slope (r = -0.78)
    const trendY = Math.round(540 - m.temp * 11.5);
    return {
      label: m.name,
      x: m.temp,
      y: adjustedAqi,
      trendY,
    };
  });

  const tableRows: DataLabTableRow[] = DELHI_MONTHS.map((m) => {
    const adj = Math.round(Math.min(500, Math.max(50, m.baseAqi + humidityDelta)));
    return {
      segment: m.name,
      metricA: `${m.temp}°C`,
      metricB: adj,
      metricC: Math.round(m.pm25 + humidityDelta * 0.7),
      status: adj > 380 ? "Hazardous" : adj > 250 ? "Severe" : adj > 100 ? "Poor" : "Satisfactory",
    };
  });

  const query = `aqi_df[(aqi_df['month']=='${currentMonth.name}') & (aqi_df['rh_pct']>=${humidityLevel})][['aqi','pm2_5','temp_c']].agg('mean')`;

  return { currentMonth, finalAqi, finalPm25, status, tone, monthlySeries, scatterSeries, tableRows, query };
}

export function computeFootwearModel(selectedCategory: string, discountPercent: number) {
  const categoryDefaults: Record<string, { baseMargin: number; baseVolume: number; aov: number }> = {
    running: { baseMargin: 48, baseVolume: 2200, aov: 4499 },
    lifestyle: { baseMargin: 42, baseVolume: 1750, aov: 3799 },
    training: { baseMargin: 40, baseVolume: 1100, aov: 3299 },
    basketball: { baseMargin: 45, baseVolume: 650, aov: 5999 },
  };

  const current = categoryDefaults[selectedCategory] ?? categoryDefaults.running;
  const volumeMultiplier = 1 + (discountPercent / 100) * 1.8;
  const projectedUnits = Math.round(current.baseVolume * volumeMultiplier);
  const netDiscountedPrice = current.aov * (1 - discountPercent / 100);
  const grossRevenue = Math.round((projectedUnits * netDiscountedPrice) / 100000);
  const effectiveMargin = Math.max(12, Math.round(current.baseMargin - discountPercent * 0.95));
  const grossProfitLakhs = Math.round(grossRevenue * (effectiveMargin / 100) * 10) / 10;

  const elasticityCurve: LineDatum[] = [0, 5, 10, 15, 20, 25, 30, 35, 40].map((d) => {
    const units = Math.round(current.baseVolume * (1 + (d / 100) * 1.8));
    const gmv = Math.round((units * current.aov * (1 - d / 100)) / 100000);
    const margin = Math.max(12, Math.round(current.baseMargin - d * 0.95));
    return {
      label: `${d}%`,
      value: Math.round(gmv * (margin / 100) * 10) / 10,
      secondary: margin,
    };
  });

  const categoryComparison: BarDatum[] = Object.entries(categoryDefaults).map(([cat, cfg]) => ({
    label: cat.charAt(0).toUpperCase() + cat.slice(1),
    value: Math.round(cfg.baseVolume * volumeMultiplier),
    color: cat === selectedCategory ? "#A78BFA" : "#1C2433",
  }));

  const tableRows: DataLabTableRow[] = [0, 10, 15, 25, 35].map((d) => {
    const units = Math.round(current.baseVolume * (1 + (d / 100) * 1.8));
    const margin = Math.max(12, Math.round(current.baseMargin - d * 0.95));
    return {
      segment: `${selectedCategory.toUpperCase()} @ ${d}% OFF`,
      metricA: `${margin}% margin`,
      metricB: units,
      metricC: Math.round((units * current.aov * (1 - d / 100)) / 100000),
      status: d === 15 ? "Optimal Band" : d >= 25 ? "Margin Erosion" : "Standard",
    };
  });

  const query = `orders_df[orders_df['category']=='${selectedCategory}'].assign(disc=${discountPercent}).agg({'units':'sum','margin_pct':'mean'})`;

  return {
    current,
    projectedUnits,
    netDiscountedPrice,
    grossRevenue,
    effectiveMargin,
    grossProfitLakhs,
    elasticityCurve,
    categoryComparison,
    tableRows,
    query,
  };
}

export function computeCricketModel(
  cricketPhase: "powerplay" | "middle" | "death",
  pitchCondition: "slow-turn" | "true-bounce"
) {
  const phaseStats = {
    powerplay: {
      runRate: pitchCondition === "slow-turn" ? 6.4 : 8.6,
      boundaryPct: pitchCondition === "slow-turn" ? 14.8 : 22.4,
      wicketRisk: pitchCondition === "slow-turn" ? "1.8 Wickets avg" : "1.1 Wickets avg",
      dotBallPct: pitchCondition === "slow-turn" ? 48.2 : 36.5,
      keyInsight: "New ball swing on slow surfaces created 48% dot balls in overs 1-6.",
    },
    middle: {
      runRate: pitchCondition === "slow-turn" ? 6.1 : 7.9,
      boundaryPct: pitchCondition === "slow-turn" ? 11.2 : 16.8,
      wicketRisk: pitchCondition === "slow-turn" ? "2.6 Wickets avg" : "1.9 Wickets avg",
      dotBallPct: pitchCondition === "slow-turn" ? 41.5 : 32.1,
      keyInsight: "Spinners choked boundary frequency by bowling 68% deliveries into good length.",
    },
    death: {
      runRate: pitchCondition === "slow-turn" ? 8.9 : 11.4,
      boundaryPct: pitchCondition === "slow-turn" ? 21.4 : 31.8,
      wicketRisk: pitchCondition === "slow-turn" ? "3.8 Wickets avg" : "2.9 Wickets avg",
      dotBallPct: pitchCondition === "slow-turn" ? 34.2 : 25.8,
      keyInsight: "Wide yorkers and slow off-cutters curbed death-over scoring to sub-9 RPO on Caribbean pitches.",
    },
  };

  const active = phaseStats[cricketPhase];

  const radarData: RadarDatum[] = [
    { metric: "Run Rate x8", primary: Math.round(active.runRate * 8), secondary: 68 },
    { metric: "Boundary %", primary: Math.round(active.boundaryPct * 2.5), secondary: 52 },
    { metric: "Dot Pressure %", primary: Math.round(active.dotBallPct), secondary: 40 },
    { metric: "Control Index", primary: pitchCondition === "slow-turn" ? 82 : 64, secondary: 72 },
    { metric: "Acceleration", primary: cricketPhase === "death" ? 94 : 62, secondary: 70 },
  ];

  const phaseBars: BarDatum[] = [
    { label: "Powerplay (1-6)", value: phaseStats.powerplay.runRate, color: cricketPhase === "powerplay" ? "#FBBF24" : "#22D3EE" },
    { label: "Middle (7-15)", value: phaseStats.middle.runRate, color: cricketPhase === "middle" ? "#FBBF24" : "#34D399" },
    { label: "Death (16-20)", value: phaseStats.death.runRate, color: cricketPhase === "death" ? "#FBBF24" : "#A78BFA" },
  ];

  const tableRows: DataLabTableRow[] = (["powerplay", "middle", "death"] as const).map((phase) => ({
    segment: `${phase.toUpperCase()} (${pitchCondition})`,
    metricA: phaseStats[phase].wicketRisk,
    metricB: phaseStats[phase].runRate,
    metricC: phaseStats[phase].dotBallPct,
    status: phase === cricketPhase ? "Active Phase" : "Reference",
  }));

  const query = `deliveries[(deliveries['phase']=='${cricketPhase}') & (deliveries['pitch']=='${pitchCondition}')].agg({'rpo':'mean','dot_pct':'mean'})`;

  return { ...active, radarData, phaseBars, tableRows, query };
}
