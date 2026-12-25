import { personalInfo } from "@/data/resumeData";
import projects from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { internships, leadership, education } from "@/data/experience";
import certificatesData from "@/data/certificates";

export interface AiLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface AiReply {
  text: string;
  links?: AiLink[];
}

export const SUGGESTED_QUESTIONS: string[] = [
  "Show me your best Python project",
  "What is your SQL experience?",
  "Why should we hire you?",
  "Tell me about your internships",
];

function includesAny(q: string, words: string[]): boolean {
  return words.some((w) => q.includes(w));
}

export function answerPortfolioQuestion(rawQuery: string): AiReply {
  const q = rawQuery.toLowerCase().trim();

  if (!q) {
    return {
      text: "Ask me anything about Aneesh's projects, Python/SQL/ML skills, education, internships, certificates, or how to get in touch.",
    };
  }

  // Greeting
  if (includesAny(q, ["hi", "hello", "hey", "who are you", "what can you do"]) && q.length < 32) {
    return {
      text: `Hi! I'm **Aneesh AI**, grounded directly in **${personalInfo.name}**'s verified portfolio data.\n\nYou can ask about:\n• Best Python & Data Analytics projects (198,434 total records)\n• SQL, Power BI, React & Machine Learning skills\n• 2025 Internships (Future Interns & 3Skill)\n• Education (SVCE Chennai, 8.1 CGPA) & ACM Chair role\n• Hackathons, Certificates & Contact details`,
      links: [
        { label: "Explore Projects", href: "/projects" },
        { label: "Open Data Lab", href: "/data-lab" },
      ],
    };
  }

  // Why should we hire you?
  if (includesAny(q, ["hire", "why you", "stand out", "strength", "fit for", "value", "recruiter", "pitch"])) {
    return {
      text: `Here's why **Aneesh Kashyap K S** stands out for Software Engineering, Data Analytics, and AI/ML internships:\n\n• **End-to-end analytical execution:** Analyzed **198,434 verified records** across 4 real projects (Ola/Uber 103,024 rows, Delhi AQI 52,560 rows, Footwear Sales 30,000 orders, ICC T20 WC 2024 12,850 balls).\n• **Dual internship experience (2025):** Machine Learning Intern at **Future Interns** (built Churn Prediction, Sales Forecasting & Semantic Support Bot) and Data Analytics Intern at **3Skill**.\n• **Strong CS foundation & leadership:** **8.1 CGPA** in B.E. CSE at SVCE Chennai (2024–2028) and elected **ACM Membership Chair (2026–27)**.\n• **Builder mindset:** Combines Python, SQL, Pandas & Power BI with React, Next.js & TypeScript—plus an **ATS 94%** verified resume and AI-assisted rapid prototyping workflows.`,
      links: [
        { label: "View Projects", href: "/projects" },
        { label: "View Experience", href: "/experience" },
        { label: "Contact via Gmail", href: "/contact" },
      ],
    };
  }

  // Best Python project / Ola Uber
  if (includesAny(q, ["best python", "python project", "flagship", "ola", "uber", "cancellation", "favorite project"])) {
    const ola = projects.find((p) => p.id === "ola-uber-cancellation") ?? projects[0];
    return {
      text: `My flagship Python project is **${ola.title}** (**103,024 Bookings**).\n\n• **Problem:** ${ola.problemSummary}\n• **Method:** ${ola.methodSummary}\n• **Key Finding:** ${ola.findingSummary}\n• **Tools:** ${ola.toolsSummary.join(", ")}\n\nIncludes downloadable Jupyter notebook (\`.ipynb\`), Power BI dashboard (\`.pbix\`), presentation deck, and the full 13.6 MB dataset.`,
      links: [
        { label: "Open Projects", href: "/projects" },
        { label: "Try Interactive Data Lab", href: "/data-lab" },
        ...(ola.github ? [{ label: "GitHub Repo", href: ola.github, external: true }] : []),
      ],
    };
  }

  // Delhi AQI
  if (includesAny(q, ["delhi", "aqi", "weather", "pollution", "pm2.5", "smog"])) {
    const aqi = projects.find((p) => p.id === "delhi-weather-aqi");
    if (aqi) {
      return {
        text: `**${aqi.title}** (**52,560 Hourly Records**)\n\n• **Method:** ${aqi.methodSummary}\n• **Key Finding:** ${aqi.findingSummary}\n• **Baseline Stats:** Mean AQI **287.4**, PM2.5 **89.5 µg/m³**, PM10 **300.5 µg/m³**, and thermal inversion correlation **r = -0.78**.\n• **Tools:** ${aqi.toolsSummary.join(", ")}.`,
        links: [
          { label: "View in Projects", href: "/projects" },
          { label: "Open Data Lab", href: "/data-lab" },
          ...(aqi.github ? [{ label: "GitHub Repo", href: aqi.github, external: true }] : []),
        ],
      };
    }
  }

  // Footwear Sales
  if (includesAny(q, ["footwear", "shoe", "sales", "retail", "discount", "revenue", "running"])) {
    const foot = projects.find((p) => p.id === "sports-footwear-sales");
    if (foot) {
      return {
        text: `**${foot.title}** (**30,000 Orders · $9.08M Gross**)\n\n• **Method:** ${foot.methodSummary}\n• **Key Finding:** ${foot.findingSummary}\n• **Omnichannel Split:** Retail Store (15,009) vs. Online (14,991) across 6 markets.\n• **Tools:** ${foot.toolsSummary.join(", ")}.`,
        links: [
          { label: "View in Projects", href: "/projects" },
          { label: "Open Data Lab", href: "/data-lab" },
          ...(foot.github ? [{ label: "GitHub Repo", href: foot.github, external: true }] : []),
        ],
      };
    }
  }

  // T20 World Cup
  if (includesAny(q, ["t20", "cricket", "world cup", "sports", "rpo", "powerplay"])) {
    const t20 = projects.find((p) => p.id === "icc-t20-world-cup-2024");
    if (t20) {
      return {
        text: `**${t20.title}** (**55 Matches · 12,850 Deliveries**)\n\n• **Method:** ${t20.methodSummary}\n• **Key Finding:** ${t20.findingSummary}\n• **Extras:** Spin conceded **18% fewer runs/over** on Caribbean pitches than seamers.\n• **Tools:** ${t20.toolsSummary.join(", ")}.`,
        links: [
          { label: "View in Projects", href: "/projects" },
          { label: "Open Data Lab", href: "/data-lab" },
          ...(t20.github ? [{ label: "GitHub Repo", href: t20.github, external: true }] : []),
        ],
      };
    }
  }

  // SQL experience
  if (includesAny(q, ["sql", "database", "query", "mysql", "postgres", "relational", "group by"])) {
    const sqlSkill = skillCategories
      .flatMap((c) => c.skills)
      .find((s) => s.name.toLowerCase().includes("sql"));
    return {
      text: `Aneesh applies **SQL** for relational querying, aggregation, and KPI validation alongside Python/Pandas:\n\n• **Evidence:** ${sqlSkill ? sqlSkill.evidence : "Structured data querying, multi-table aggregation, filtering, and exploratory KPI calculation across relational datasets."}\n• **Portfolio Demo:** In the **Data Lab** you can switch any of the 4 datasets between **Chart | Table | SQL** views to see live dynamic \`SELECT ... GROUP BY\` queries matching every filter.\n• **Core Ecosystem:** Often paired with **Python, Pandas, NumPy, and Power BI**.`,
      links: [
        { label: "Try SQL in Data Lab", href: "/data-lab" },
        { label: "View Full Stack", href: "/skills" },
      ],
    };
  }

  // Internships / Experience
  if (includesAny(q, ["intern", "experience", "work", "job", "future interns", "3skill", "career"])) {
    const lines = internships.map(
      (i) =>
        `• **${i.role}** at **${i.company}** (${i.duration}, ${i.period})\n  ${i.keyHighlights[0] ?? i.bullets[0]}`
    );
    return {
      text: `Aneesh completed **${internships.length} internships in 2025**:\n\n${lines.join("\n\n")}\n\nPlus elected leadership as **${leadership.title}** (${leadership.period}) at ${leadership.organization}.`,
      links: [{ label: "Open Experience Timeline", href: "/experience" }],
    };
  }

  // Education / CGPA / College
  if (includesAny(q, ["education", "college", "svce", "degree", "cgpa", "gpa", "graduate", "semester", "study", "cse"])) {
    return {
      text: `**Education Snapshot:**\n\n• **Degree:** ${education.degree}\n• **Institution:** ${education.college} (${education.location})\n• **Timeline:** ${education.graduation} (${education.currentStatus})\n• **CGPA:** **${education.cgpa}**\n• **Core Coursework:** ${education.coursework.slice(0, 6).join(", ")}.`,
      links: [{ label: "View Education & ACM", href: "/experience" }],
    };
  }

  // ACM / Leadership
  if (includesAny(q, ["acm", "leader", "chair", "club", "community", "membership"])) {
    return {
      text: `**${leadership.title}** (${leadership.period})\n*Previous role: ${leadership.previousRole}*\n\n• **Organization:** ${leadership.organization}\n• ${leadership.description}\n\n**Highlights:**\n${leadership.achievements.map((a) => `• ${a}`).join("\n")}`,
      links: [{ label: "View Experience", href: "/experience" }],
    };
  }

  // Certificates / Hackathons / PEKKA Guard
  if (includesAny(q, ["cert", "hackathon", "pekka", "clash of commits", "heatcode", "tata", "deloitte", "forage", "teammate", "team", "award"])) {
    const pekka = certificatesData.find((c) => c.id === "clash-of-commits-2026");
    const list = certificatesData.map((c) => `• **${c.title}** — ${c.organizedBy} (${c.formattedDate})`).join("\n");
    return {
      text: `**Verified Certificates & Hackathons (${certificatesData.length}):**\n\n${list}${
        pekka && pekka.teammates.length > 0
          ? `\n\nIn **Clash of Commits** (Team **${pekka.teamName}**), Aneesh collaborated with **${pekka.teammates.join(", ")}**.`
          : ""
      }`,
      links: [
        { label: "View All Certificates", href: "/certificates" },
        { label: "PEKKA Guard Live Demo", href: "https://pekka-guard.vercel.app/", external: true },
      ],
    };
  }

  // General Projects overview
  if (includesAny(q, ["project", "portfolio", "built", "work samples", "case study", "dashboard"])) {
    const summary = projects
      .map((p) => `• **${p.title}** (${p.highlightMetric.value}) — ${p.category}`)
      .join("\n");
    return {
      text: `Aneesh has **${projects.length} featured case studies** totaling **198,434 verified records**:\n\n${summary}\n\nYou can filter them by **Software Engineering**, **Data Analytics**, or **AI/ML** and inspect notebooks, dashboards, and datasets.`,
      links: [
        { label: "Explore Projects", href: "/projects" },
        { label: "Open Data Lab", href: "/data-lab" },
      ],
    };
  }

  // Skills / Tech stack / Python / Power BI / React / ML
  if (includesAny(q, ["skill", "tech", "stack", "tool", "python", "pandas", "power bi", "react", "next", "typescript", "machine learning", "ml", "ai", "c++", "oop"])) {
    const topCats = skillCategories
      .slice(0, 5)
      .map((cat) => `• **${cat.category}:** ${cat.skills.map((s) => s.name).join(", ")}`)
      .join("\n");
    return {
      text: `Aneesh's evidence-backed technical stack (no arbitrary percentage bars):\n\n${topCats}\n\nAlso proficient in **Claude Code & Antigravity** AI-assisted rapid prototyping workflows.`,
      links: [
        { label: "View Full Stack & Matrix", href: "/skills" },
        { label: "See Projects Using These", href: "/projects" },
      ],
    };
  }

  // Contact / Resume / Email / GitHub / LinkedIn
  if (includesAny(q, ["contact", "email", "gmail", "phone", "number", "reach", "resume", "cv", "ats", "github", "linkedin", "location", "chennai", "available"])) {
    return {
      text: `You can reach **${personalInfo.name}** directly:\n\n• **Email:** ${personalInfo.email}\n• **Phone:** ${personalInfo.phone}\n• **Location:** ${personalInfo.location} (Open to internships)\n• **Resume Score:** **ATS 94%** verified`,
      links: [
        { label: "Open Contact Page", href: "/contact" },
        { label: "Download Resume PDF", href: "/Aneesh_Kashyap_Resume.pdf", external: true },
        { label: "GitHub", href: personalInfo.github, external: true },
        { label: "LinkedIn", href: personalInfo.linkedin, external: true },
      ],
    };
  }

  // Honest fallback — never fabricate
  return {
    text: `I only answer from Aneesh's verified portfolio data, and I don't have a specific match for *"${rawQuery.trim()}"*.\n\nTry asking one of these:\n• *"Show me your best Python project"*\n• *"What is your SQL experience?"*\n• *"Why should we hire you?"*\n• *"Tell me about your internships"*\n• *"What certificates and hackathons have you done?"*`,
    links: [
      { label: "Explore Projects", href: "/projects" },
      { label: "Contact Aneesh", href: "/contact" },
    ],
  };
}
