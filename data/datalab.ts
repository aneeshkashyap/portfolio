import type { BarDatum } from "@/components/charts/Bar";
import type { LineDatum } from "@/components/charts/Line";
import type { ScatterDatum } from "@/components/charts/Scatter";
import type { RadarDatum } from "@/components/charts/Radar";
import type { HeatmapMatrix } from "@/components/charts/Heatmap";

export type DatasetKey = "ola-uber" | "delhi-aqi" | "footwear-sales" | "t20-cricket";

export interface DataLabTableRow {
  index: number;
  segment: string;
  cohort: string;
  primaryValue: number;
  primaryUnit: string;
  secondaryValue: number;
  secondaryUnit: string;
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

export function computeOlaUberModel(
  vehicleFilter: string,
  timeWindow: "morning" | "afternoon" | "evening" | "night",
  surgeMultiplier: number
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

  const baselineRate = 28.4 * 1.45 * 1.12;
  const surgeFactor = surgeMultiplier > 1 ? 1 + (surgeMultiplier - 1) * 0.24 : 1;
  const rate = (baseRates[vehicleFilter] ?? 28.4) * timeMultipliers[timeWindow] * surgeFactor;

  const finalRate = Math.min(Math.round(rate * 10) / 10, 68.5);
  const deltaRate = Math.round((finalRate - Math.min(Math.round(baselineRate * 10) / 10, 68.5)) * 10) / 10;
  const etaSensitivity = timeWindow === "evening" ? "High (7.2 min threshold)" : "Moderate (9.5 min)";
  const driverRejection = Math.round(finalRate * 0.62 * 10) / 10;
  const customerCancel = Math.round((finalRate - driverRejection) * 10) / 10;
  const gridlockReject = Math.round(finalRate * 0.45 * 10) / 10;
  const appGlitch = 3.2;

  const bars: BarDatum[] = [
    { label: "Driver Abort (Unprofitable Route)", value: driverRejection, color: "var(--accent)" },
    { label: "Customer (High Wait Time)", value: customerCancel, color: "var(--series-muted)" },
    { label: "Traffic Gridlock Rejection", value: gridlockReject, color: "var(--series-soft)" },
    { label: "Payment / App Glitch", value: appGlitch, color: "var(--series-soft)" },
  ];

  const kdeCurve: LineDatum[] = [
    { label: "08:00", value: Math.round(finalRate * 0.62) },
    { label: "11:00", value: Math.round(finalRate * 0.48) },
    { label: "14:00", value: Math.round(finalRate * 0.42) },
    { label: "17:00", value: Math.round(finalRate * 0.92) },
    { label: "19:00", value: Math.round(finalRate * 1.15) },
    { label: "22:00", value: Math.round(finalRate * 0.72) },
  ];

  const correlationMatrix: HeatmapMatrix = {
    labels: ["Cancel%", "ETA", "Surge", "Distance"],
    values: [
      [1.0, 0.74, 0.58, -0.32],
      [0.74, 1.0, 0.44, 0.19],
      [0.58, 0.44, 1.0, -0.14],
      [-0.32, 0.19, -0.14, 1.0],
    ],
  };

  const queryLog = `df[(df.vehicle == "${vehicleFilter}") & (df.window == "${timeWindow}") & (df.surge >= ${surgeMultiplier.toFixed(1)})].groupby("reason").cancel.mean()`;

  const tableRows: DataLabTableRow[] = bars.map((b, index) => ({
    index,
    segment: b.label,
    cohort: `${vehicleFilter.toUpperCase()} / ${timeWindow}`,
    primaryValue: b.value,
    primaryUnit: "%",
    secondaryValue: Math.round((b.value / 100) * 103024),
    secondaryUnit: "est. rows",
    status: b.value >= 20 ? "Elevated" : b.value >= 10 ? "Moderate" : "Baseline",
  }));

  const windowMap = {
    morning: "08:00-11:00",
    afternoon: "12:00-16:00",
    evening: "17:00-21:00",
    night: "22:00-05:00",
  };

  const sql = `SELECT
  cancellation_reason,
  ROUND(AVG(rate_pct), 1) AS contribution_pct,
  COUNT(*) AS simulated_trips
FROM bookings_illustrative
WHERE vehicle_type = '${vehicleFilter}'
  AND rush_window = '${windowMap[timeWindow]}'
  AND surge_multiplier >= ${surgeMultiplier.toFixed(1)}
GROUP BY cancellation_reason
ORDER BY contribution_pct DESC;`;

  return {
    finalRate,
    deltaRate,
    etaSensitivity,
    driverRejection,
    customerCancel,
    bars,
    kdeCurve,
    correlationMatrix,
    queryLog,
    tableRows,
    sql,
  };
}

export function computeDelhiAqiModel(selectedMonth: number, humidityLevel: number) {
  const currentMonth = DELHI_MONTHS[selectedMonth] ?? DELHI_MONTHS[10];
  const humidityDelta = (humidityLevel - 50) * 0.6;
  const finalAqi = Math.round(Math.min(500, Math.max(50, currentMonth.baseAqi + humidityDelta)));
  const baselineAqi = Math.round(Math.min(500, Math.max(50, 445 + (75 - 50) * 0.6)));
  const deltaAqi = finalAqi - baselineAqi;
  const finalPm25 = Math.round(currentMonth.pm25 + humidityDelta * 0.7);

  let status = "Moderate";
  if (finalAqi <= 100) status = "Satisfactory";
  else if (finalAqi <= 250) status = "Poor / Unhealthy";
  else if (finalAqi <= 380) status = "Severe";
  else status = "Hazardous Emergency";

  const monthlySeries: LineDatum[] = DELHI_MONTHS.map((m) => ({
    label: m.name,
    value: Math.round(Math.min(500, Math.max(50, m.baseAqi + humidityDelta))),
    secondary: Math.round(m.pm25 + humidityDelta * 0.7),
  }));

  const scatterSeries: ScatterDatum[] = DELHI_MONTHS.map((m) => ({
    label: m.name,
    x: m.temp,
    y: Math.round(Math.min(500, Math.max(50, m.baseAqi + humidityDelta))),
    trendY: Math.round(540 - m.temp * 11.5),
  }));

  const tableRows: DataLabTableRow[] = DELHI_MONTHS.map((m, index) => {
    const aqi = Math.round(Math.min(500, Math.max(50, m.baseAqi + humidityDelta)));
    return {
      index,
      segment: m.name,
      cohort: `${m.temp}°C`,
      primaryValue: aqi,
      primaryUnit: "AQI",
      secondaryValue: Math.round(m.pm25 + humidityDelta * 0.7),
      secondaryUnit: "μg/m³ PM2.5",
      status: aqi > 380 ? "Hazardous" : aqi > 250 ? "Severe" : aqi > 100 ? "Poor" : "Satisfactory",
    };
  });

  const sql = `SELECT
  month_name,
  ROUND(AVG(aqi_index), 0) AS simulated_aqi,
  ROUND(AVG(pm2_5), 0) AS pm25_ugm3,
  ROUND(CORR(temp_c, pm2_5), 2) AS inversion_r
FROM delhi_weather_aqi_illustrative
WHERE month_name = '${currentMonth.name}'
  AND relative_humidity >= ${humidityLevel}
GROUP BY month_name;`;

  const correlationMatrix: HeatmapMatrix = {
    labels: ["PM2.5", "AQI", "Humidity", "Temp"],
    values: [
      [1.0, 0.94, 0.61, -0.78],
      [0.94, 1.0, 0.58, -0.76],
      [0.61, 0.58, 1.0, -0.34],
      [-0.78, -0.76, -0.34, 1.0],
    ],
  };

  const queryLog = `df[(df.month == "${currentMonth.name}") & (df.humidity >= ${humidityLevel})][["aqi", "pm25", "temp"]].corr()`;

  return {
    currentMonth,
    finalAqi,
    deltaAqi,
    finalPm25,
    status,
    monthlySeries,
    scatterSeries,
    correlationMatrix,
    queryLog,
    tableRows,
    sql,
  };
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

  const baselineMargin = Math.max(12, Math.round(48 - 15 * 0.95));
  const deltaMargin = effectiveMargin - baselineMargin;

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

  const tableRows: DataLabTableRow[] = [0, 10, 15, 25, 35].map((d, index) => {
    const units = Math.round(current.baseVolume * (1 + (d / 100) * 1.8));
    const margin = Math.max(12, Math.round(current.baseMargin - d * 0.95));
    return {
      index,
      segment: `${selectedCategory.toUpperCase()} (${d}% OFF)`,
      cohort: `${margin}% margin`,
      primaryValue: units,
      primaryUnit: "units",
      secondaryValue: Math.round((units * current.aov * (1 - d / 100)) / 100000),
      secondaryUnit: "₹L GMV",
      status: d === 15 ? "Optimal Band" : d >= 25 ? "Margin Erosion" : "Standard",
    };
  });

  const sql = `SELECT
  category,
  SUM(projected_units) AS monthly_units,
  ROUND(AVG(effective_margin_pct), 1) AS gross_margin_pct
FROM footwear_orders_illustrative
WHERE category = '${selectedCategory}'
  AND discount_pct = ${discountPercent}
GROUP BY category;`;

  const correlationMatrix: HeatmapMatrix = {
    labels: ["Units", "Discount", "Margin", "GMV"],
    values: [
      [1.0, 0.81, -0.72, 0.68],
      [0.81, 1.0, -0.89, 0.42],
      [-0.72, -0.89, 1.0, 0.35],
      [0.68, 0.42, 0.35, 1.0],
    ],
  };

  const queryLog = `df[(df.category == "${selectedCategory}") & (df.discount_pct == ${discountPercent})].agg({"units": "sum", "margin_pct": "mean"})`;

  return {
    projectedUnits,
    netDiscountedPrice,
    grossRevenue,
    effectiveMargin,
    deltaMargin,
    grossProfitLakhs,
    elasticityCurve,
    correlationMatrix,
    queryLog,
    tableRows,
    sql,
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
  const deltaRpo = Math.round((active.runRate - 8.9) * 10) / 10;

  const phaseBars: BarDatum[] = [
    { label: "Powerplay (1-6)", value: phaseStats.powerplay.runRate, color: cricketPhase === "powerplay" ? "var(--accent)" : "var(--series-muted)" },
    { label: "Middle (7-15)", value: phaseStats.middle.runRate, color: cricketPhase === "middle" ? "var(--accent)" : "var(--series-muted)" },
    { label: "Death (16-20)", value: phaseStats.death.runRate, color: cricketPhase === "death" ? "var(--accent)" : "var(--series-muted)" },
  ];

  const radarData: RadarDatum[] = [
    { metric: "Run Rate", primary: Math.round(active.runRate * 8), secondary: 70 },
    { metric: "Boundary %", primary: Math.round(active.boundaryPct * 2.5), secondary: 52 },
    { metric: "Dot %", primary: Math.round(active.dotBallPct), secondary: 40 },
    { metric: "Spin Ctrl", primary: pitchCondition === "slow-turn" ? 84 : 62, secondary: 70 },
    { metric: "Death Surge", primary: cricketPhase === "death" ? 94 : 60, secondary: 68 },
  ];

  const tableRows: DataLabTableRow[] = (["powerplay", "middle", "death"] as const).map((phase, index) => ({
    index,
    segment: `${phase.toUpperCase()} (${pitchCondition})`,
    cohort: phaseStats[phase].wicketRisk,
    primaryValue: phaseStats[phase].runRate,
    primaryUnit: "RPO",
    secondaryValue: phaseStats[phase].dotBallPct,
    secondaryUnit: "% dots",
    status: phase === cricketPhase ? "Active Phase" : "Reference",
  }));

  const sql = `SELECT
  match_phase,
  ROUND(AVG(runs_per_over), 1) AS avg_rpo,
  ROUND(AVG(dot_ball_pct), 1) AS dot_pct
FROM t20_deliveries_illustrative
WHERE match_phase = '${cricketPhase}'
  AND pitch_archetype = '${pitchCondition}'
GROUP BY match_phase;`;

  const correlationMatrix: HeatmapMatrix = {
    labels: ["RPO", "Boundary%", "Dot%", "Win%"],
    values: [
      [1.0, 0.86, -0.79, 0.76],
      [0.86, 1.0, -0.72, 0.64],
      [-0.79, -0.72, 1.0, -0.58],
      [0.76, 0.64, -0.58, 1.0],
    ],
  };

  const queryLog = `df[(df.phase == "${cricketPhase}") & (df.pitch == "${pitchCondition}")][["rpo", "boundary_pct", "dot_pct"]].mean()`;

  return { ...active, deltaRpo, phaseBars, radarData, correlationMatrix, queryLog, tableRows, sql };
}
