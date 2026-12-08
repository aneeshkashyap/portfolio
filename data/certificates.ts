export interface CertificateSignatory {
  name: string;
  role: string;
  organization: string;
}

export interface SnapshotMetric {
  label: string;
  value: string;
  sublabel: string;
  accent?: "emerald" | "cyan" | "white" | "amber";
}

export interface TechnicalDetails {
  modelsUsed: string[];
  metrics: { label: string; value: string }[];
  featureEngineeringHighlights: string[];
  keyTakeaways: string[];
}

export interface CertificateData {
  id: string;
  title: string;
  event: string;
  awardType: string;
  recipientName: string;
  department: string;
  yearOfStudy: string;
  college: string;
  organizedBy: string;
  shortOrg: string;
  departmentOrganizer: string;
  issuingAuthority: string;
  eventScope: string;
  date: string;
  formattedDate: string;
  rankBadge: string;
  teamName?: string;
  teamLabel?: string;
  teammate: string;
  teammates: string[];
  credentialId?: string;
  verificationNote?: string;
  imageAsset: string;
  downloadFilename: string;
  status: "Verified Authentic" | "Active";
  category: "Machine Learning" | "Hackathon" | "Academic" | "Data Science";
  summary: string;
  highlightBox: {
    title: string;
    text: string;
  };
  caseStudyTabLabel: string;
  storyButtonLabel: string;
  solutionSectionTitle: string;
  highlightsSectionTitle: string;
  takeawaysSectionTitle: string;
  snapshotMetrics: SnapshotMetric[];
  narrativeStory: {
    overview: string;
    theChallenge: string;
    theProcess: string;
    theSolution: string;
    theResult: string;
    takeaway: string;
  };
  technicalDetails: TechnicalDetails;
  signatories: CertificateSignatory[];
  tags: string[];
  externalLinks?: {
    label: string;
    url: string;
  }[];
}

export const certificatesData: CertificateData[] = [
  {
    id: "clash-of-commits-2026",
    title: "Clash of Commits — 24-Hour Hackathon",
    event: "Clash of Commits",
    awardType: "Certificate of Participation",
    recipientName: "ANEESH KASHYAP K S",
    department: "Computer Science and Engineering (CSE)",
    yearOfStudy: "3rd Year",
    college: "Sri Venkateswara College of Engineering (SVCE)",
    organizedBy: "IEEE Robotics & Automation Society, SENSE & Atom Robotics",
    shortOrg: "VIT Chennai · SENSE & IEEE RAS",
    departmentOrganizer: "VIT Chennai (School of Electronics Engineering — SENSE)",
    issuingAuthority: "IEEE RAS, SENSE & Atom Robotics",
    eventScope: "24-Hour Hackathon · VIT Chennai",
    date: "2026-12-04",
    formattedDate: "4–5 December 2026",
    rankBadge: "24-Hour Hackathon",
    teamName: "PEKKA Guard",
    teamLabel: "Team PEKKA Guard",
    teammate: "Ananya Kannan, T Fayaz Ahmed, Akshaya, Gayatri V",
    teammates: ["Ananya Kannan", "T Fayaz Ahmed", "Akshaya", "Gayatri V"],
    verificationNote: "Officially issued at VIT Chennai · 4–5 December 2026",
    imageAsset: "/certificates/clash-of-commits-2026.jpg",
    downloadFilename: "Clash_of_Commits_2026_Certificate_Aneesh_Kashyap.jpg",
    status: "Verified Authentic",
    category: "Hackathon",
    summary:
      "Participated in Clash of Commits, an intensive 24-hour hackathon held on 4–5 December 2026 at VIT Chennai (IEEE RAS, SENSE & Atom Robotics). As Team PEKKA Guard alongside Ananya Kannan, T Fayaz Ahmed, Akshaya, and Gayatri V, we built PEKKA Guard — a firewall for AI assistants that inspects every agent tool call before execution.",
    highlightBox: {
      title: "Team PEKKA Guard — AI Agent Firewall:",
      text: "Together with teammates Ananya Kannan, T Fayaz Ahmed, Akshaya, and Gayatri V, we engineered PEKKA Guard using FastAPI, LangGraph, React, Tailwind CSS, and Ollama — checking every AI tool call across role policies, prompt-injection detection, secrets/PII masking, data-flow quarantine, and 0–100 risk scoring."
    },
    caseStudyTabLabel: "Hackathon Story",
    storyButtonLabel: "Event Story & Team",
    solutionSectionTitle: "Team PEKKA Guard Architecture & Execution",
    highlightsSectionTitle: "System & Collaboration Highlights",
    takeawaysSectionTitle: "Key Engineering Takeaways",
    snapshotMetrics: [
      {
        label: "Team Name",
        value: "PEKKA Guard",
        sublabel: "5-Member Squad",
        accent: "emerald"
      },
      {
        label: "Host Venue",
        value: "VIT Chennai",
        sublabel: "4–5 December 2026",
        accent: "cyan"
      },
      {
        label: "Format",
        value: "24 Hours",
        sublabel: "Non-Stop Hackathon",
        accent: "white"
      },
      {
        label: "Security Pipeline",
        value: "5-Stage Guard",
        sublabel: "0–100 Risk Scoring",
        accent: "amber"
      }
    ],
    narrativeStory: {
      overview:
        "On 4–5 December 2026, competed as Team PEKKA Guard in Clash of Commits, a 24-hour hackathon at VIT Chennai jointly organized by the IEEE Robotics & Automation Society, School of Electronics Engineering (SENSE), and Atom Robotics.",
      theChallenge:
        "AI agents that read external PDFs, emails, or web pages can be hijacked by hidden prompt-injection instructions to exfiltrate secrets or send unauthorized emails and Slack posts. We set out to build a pre-execution firewall that intercepts every agent tool call before it runs.",
      theProcess:
        "Working alongside Ananya Kannan, T Fayaz Ahmed, Akshaya, and Gayatri V over the 24-hour sprint, we built a FastAPI guard proxy and LangGraph demo agent paired with a React + Vite + Tailwind CSS security dashboard and deployed an interactive demo to Vercel.",
      theSolution:
        "PEKKA Guard evaluates every tool call (read_file, send_email, query_db, post_slack) across five checks — JWT/YAML role policies, rule + local Ollama (Llama 3.2) injection detection, secrets/PII masking, cross-session quarantine, and 0–100 risk scoring — with origin proof, damage preview, and a keyed-hash audit log.",
      theResult:
        "Shipped a working full-stack AI agent firewall prototype and live interactive demo (pekka-guard.vercel.app) within 24 hours, earning official recognition for creativity, perseverance, and team collaboration.",
      takeaway:
        "Building PEKKA Guard under a 24-hour deadline with Ananya Kannan, T Fayaz Ahmed, Akshaya, and Gayatri V showed how combining clean security boundaries, fast iteration, and tight team ownership produces reliable systems under pressure."
    },
    technicalDetails: {
      modelsUsed: ["FastAPI", "LangGraph", "React", "Ollama (Llama 3.2)"],
      metrics: [
        { label: "Team Name", value: "PEKKA Guard" },
        { label: "Duration", value: "24 Hours" },
        { label: "Host Campus", value: "VIT Chennai" },
        { label: "Guard Checks", value: "5-Stage Proxy" }
      ],
      featureEngineeringHighlights: [
        "FastAPI guard proxy sitting between LangGraph agent and tool calls (read_file, send_email, query_db, post_slack)",
        "5-layer inspection: JWT/YAML role policies, rule + Ollama LLM prompt-injection detection, PII/secret masking, quarantine, and 0–100 risk scoring",
        "Origin proof tracing blocked actions to exact document lines, masked damage previews, and keyed-hash tamper-evident audit logs",
        "Interactive React + Tailwind CSS + Framer Motion + Zustand security dashboard deployed at pekka-guard.vercel.app"
      ],
      keyTakeaways: [
        "Pre-execution tool-call interception stops indirect prompt injection before sensitive actions occur",
        "Combining deterministic policy/secret rules with local LLM fallback keeps latency low while catching subtle attacks",
        "Clear role division across backend security checks, agent orchestration, and frontend visualization sped up our 24-hour delivery"
      ]
    },
    signatories: [
      {
        name: "Dr. Saranyanair M",
        role: "Faculty Coordinator",
        organization: "VIT Chennai"
      },
      {
        name: "Dr. Berlin Hency V",
        role: "Faculty Coordinator",
        organization: "VIT Chennai"
      },
      {
        name: "Dr. A. Ravi Sankar",
        role: "Dean, SENSE",
        organization: "VIT Chennai"
      }
    ],
    tags: [
      "Python",
      "FastAPI",
      "LangGraph",
      "React",
      "Tailwind CSS",
      "Vite",
      "Zustand",
      "Framer Motion",
      "Ollama",
      "Pydantic",
      "PyJWT",
      "Hackathon",
      "24-Hour Sprint",
      "VIT Chennai"
    ],
    externalLinks: [
      {
        label: "Live Deploy: PEKKA Guard",
        url: "https://pekka-guard.vercel.app/"
      }
    ]
  },
  {
    id: "heatcode-2025",
    title: "HEATCODE 2025 ML Competition",
    event: "HeatCode 2025",
    awardType: "Certificate of Participation — Top 10 Finalist",
    recipientName: "Aneesh Kashyap KS",
    department: "Computer Science and Engineering (CSE)",
    yearOfStudy: "2nd Year",
    college: "Sri Venkateswara College of Engineering (SVCE)",
    organizedBy: "FODSE (Forum Of Data Science Engineers)",
    shortOrg: "SVCE FODSE",
    departmentOrganizer: "Artificial Intelligence and Data Science, Department of Computer Science and Engineering",
    issuingAuthority: "FODSE & Dept. of AI&DS / CSE",
    eventScope: "Competitive Machine Learning Hackathon",
    date: "2025-08-30",
    formattedDate: "30th August 2025",
    rankBadge: "Top 10 Leaderboard Finish",
    teamName: "Pair-o-dox",
    teamLabel: "Team Pair-o-dox",
    teammate: "Ananya Kannan",
    teammates: ["Ananya Kannan"],
    credentialId: "SVCE-FODSE-HC25-PAIR09",
    imageAsset: "/certificates/heatcode-2025.png",
    downloadFilename: "HEATCODE_2025_Certificate_Aneesh_Kashyap.png",
    status: "Verified Authentic",
    category: "Machine Learning",
    summary:
      "Engineered an ensemble of XGBoost and LightGBM regressors to predict Chennai's Sunday temperature during a high-intensity hackathon, clinching a Top 10 leaderboard finish against university seniors and peers.",
    highlightBox: {
      title: "The Architecture Decision:",
      text: "Together with teammate Ananya Kannan, we built an ensemble of XGBoost and LightGBM regressors with cyclic temporal features and humidity interaction terms, securing a Top 10 position on the Kaggle leaderboard."
    },
    caseStudyTabLabel: "ML Case Study",
    storyButtonLabel: "ML Story & Leaderboard",
    solutionSectionTitle: "The Ensemble Architecture & Top 10 Result",
    highlightsSectionTitle: "Feature Engineering Highlights",
    takeawaysSectionTitle: "Key Methodological Takeaways",
    snapshotMetrics: [
      {
        label: "Leaderboard Finish",
        value: "Top 10",
        sublabel: "Kaggle Competition",
        accent: "emerald"
      },
      {
        label: "Team Name",
        value: "Pair-o-dox",
        sublabel: "2-Person Collaborative ML",
        accent: "cyan"
      },
      {
        label: "Ensemble Models",
        value: "XGBoost + LightGBM",
        sublabel: "Gradient Boosted Trees",
        accent: "white"
      },
      {
        label: "Target Task",
        value: "Sunday Temp Predict",
        sublabel: "Chennai Weather Data",
        accent: "amber"
      }
    ],
    narrativeStory: {
      overview:
        "On 30th August 2025, participated in HEATCODE, a competitive machine learning hackathon organized by FODSE (Forum Of Data Science Engineers), Department of CSE and AI&DS at Sri Venkateswara College of Engineering.",
      theChallenge:
        "Participants were challenged to build a high-precision machine learning regression model to predict Chennai's Sunday temperature based on multi-variate meteorological observations under fluctuating atmospheric dynamics.",
      theProcess:
        "It was a full day of intense brainstorming, exploratory data analysis, domain-specific feature engineering, and endless model tuning — taking turns experimenting, validating hypotheses, and pushing our Kaggle leaderboard score bit by bit.",
      theSolution:
        "Together with teammate Ananya Kannan, we decided to venture beyond traditional baseline algorithms and engineered a weighted ensemble of XGBoost and LightGBM regressors with fine-tuned hyperparameters, cyclic temporal encodings, and robust cross-validation.",
      theResult:
        "Our team Pair-o-dox secured a Top 10 position on the Kaggle leaderboard, competing among some incredibly talented seniors, peers, and department ML enthusiasts.",
      takeaway:
        "This experience not only solidified our technical understanding of non-linear gradient boosting, ensembling, and cross-validation pipelines, but also reinforced how disciplined collaboration, rapid iteration, and perseverance amplify results under tight deadlines."
    },
    technicalDetails: {
      modelsUsed: ["XGBoost Regressor", "LightGBM Regressor", "Weighted Ensemble", "K-Fold Cross Validation"],
      metrics: [
        { label: "Leaderboard Standing", value: "Top 10" },
        { label: "Team Name", value: "Pair-o-dox" },
        { label: "Core Algorithms", value: "XGBoost + LightGBM" },
        { label: "Domain", value: "Meteorological Regression" }
      ],
      featureEngineeringHighlights: [
        "Cyclic transformations on hour and seasonal indicators",
        "Lag features capturing temperature and barometric pressure trends",
        "Interaction ratios between relative humidity and solar irradiance",
        "Outlier mitigation and robust imputation for missing weather sensors"
      ],
      keyTakeaways: [
        "Ensembling gradient boosting models consistently reduced generalization error over single estimators",
        "Rigorous local 5-fold cross-validation prevented overfitting to the public leaderboard",
        "Effective pair-programming division of labor between EDA, feature design, and model tuning"
      ]
    },
    signatories: [
      {
        name: "Ms. J. Buvana",
        role: "Coordinator",
        organization: "FODSE, SVCE"
      },
      {
        name: "Dr. N. Rajganesh",
        role: "Program Head",
        organization: "Artificial Intelligence and Data Science, SVCE"
      }
    ],
    tags: [
      "Machine Learning",
      "XGBoost",
      "LightGBM",
      "Ensemble Methods",
      "Regression",
      "Kaggle",
      "Competitive Coding",
      "Feature Engineering"
    ]
  }
];

export default certificatesData;
