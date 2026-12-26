import {
  skillCategories,
  currentlyExploring,
  SkillCategory,
  SkillItem,
  ExploringTopic,
} from "@/data/resumeData";

export type { SkillCategory, SkillItem, ExploringTopic };
export { skillCategories, currentlyExploring };

export const SKILL_PROJECT_LINKS: Record<string, string[]> = {
  Python: [
    "ola-uber-cancellation",
    "delhi-weather-aqi",
    "sports-footwear-sales",
    "icc-t20-world-cup-2024",
  ],
  Pandas: [
    "ola-uber-cancellation",
    "delhi-weather-aqi",
    "sports-footwear-sales",
    "icc-t20-world-cup-2024",
  ],
  NumPy: [
    "ola-uber-cancellation",
    "delhi-weather-aqi",
    "sports-footwear-sales",
  ],
  "Exploratory Data Analysis (EDA)": [
    "ola-uber-cancellation",
    "delhi-weather-aqi",
    "sports-footwear-sales",
    "icc-t20-world-cup-2024",
  ],
  "Data Cleaning & Preprocessing": [
    "ola-uber-cancellation",
    "delhi-weather-aqi",
    "sports-footwear-sales",
  ],
  "Statistical Analysis": ["ola-uber-cancellation", "delhi-weather-aqi"],
  "Feature Engineering": [
    "ola-uber-cancellation",
    "sports-footwear-sales",
    "icc-t20-world-cup-2024",
  ],
  "Power BI": [
    "ola-uber-cancellation",
    "delhi-weather-aqi",
    "sports-footwear-sales",
  ],
  Recharts: ["icc-t20-world-cup-2024"],
  "Matplotlib & Seaborn": [
    "ola-uber-cancellation",
    "delhi-weather-aqi",
    "sports-footwear-sales",
  ],
  React: ["icc-t20-world-cup-2024", "pekka-guard"],
  "Next.js": ["icc-t20-world-cup-2024"],
  "Tailwind CSS": ["icc-t20-world-cup-2024", "pekka-guard"],
};

export const DOMAIN_DISTRIBUTION_RADAR = skillCategories.map((cat) => ({
  metric: cat.category.split(" ")[0],
  primary: cat.skills.length,
}));
