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
  narrativeTitle?: string;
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
  presentationPdf?: {
    label: string;
    url: string;
    filename: string;
    pages?: number;
    description?: string;
  };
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
      "SQLite",
      "Tailwind CSS",
      "Vite",
      "Zustand",
      "Framer Motion",
      "Ollama",
      "Pydantic",
      "PyJWT",
      "Docker",
      "Hackathon",
      "24-Hour Sprint",
      "VIT Chennai"
    ],
    externalLinks: [
      {
        label: "Live Deploy: PEKKA Guard",
        url: "https://pekka-guard.vercel.app/"
      }
    ],
    presentationPdf: {
      label: "Pitch Deck (PDF)",
      url: "/certificates/clash-of-commits-pekka-guard-deck.pdf",
      filename: "Clash_of_Commits_PEKKA_Guard_Deck.pdf",
      pages: 8,
      description:
        "8-slide Clash of Commits pitch deck (Track PS-CYB-02) covering Problem Definition, Proposed Solution, System Architecture, Feasibility & Scope, Impact Metrics, and References."
    }
  },
  {
    id: "tata-genai-data-analytics-2026",
    title: "GenAI Powered Data Analytics Job Simulation",
    event: "Tata GenAI Powered Data Analytics Job Simulation",
    awardType: "Certificate of Completion",
    recipientName: "Aneesh Kashyap K S",
    department: "Computer Science and Engineering (CSE)",
    yearOfStudy: "3rd Year",
    college: "Sri Venkateswara College of Engineering (SVCE)",
    organizedBy: "Tata (via Forage)",
    shortOrg: "Tata · Forage",
    departmentOrganizer: "Forage Virtual Job Simulation Program",
    issuingAuthority: "Tata & Forage",
    eventScope: "Virtual Job Simulation · Nov–Dec 2026",
    date: "2026-12-01",
    formattedDate: "1st December 2026",
    rankBadge: "Job Simulation",
    teamLabel: "Individual Completion",
    teammate: "",
    teammates: [],
    credentialId: "6b0d60577d751f0d36f1590d",
    verificationNote: "Enrolment Code: 6b0d60577d751f0d36f1590d | User Code: 692698f14afd99a1b957983d | Issued by Forage",
    imageAsset: "/certificates/tata-genai-data-analytics-2026.png",
    downloadFilename: "Tata_GenAI_Data_Analytics_Certificate_Aneesh_Kashyap.png",
    status: "Verified Authentic",
    category: "Data Science",
    summary:
      "Completed Tata's GenAI Powered Data Analytics Job Simulation on Forage (November–December 2026), applying exploratory data analysis, risk profiling, AI-powered delinquency prediction, data storytelling, and AI-driven collections strategy design.",
    highlightBox: {
      title: "Core Simulation Modules:",
      text: "Completed four practical tasks spanning exploratory data analysis and risk profiling, predicting delinquency with AI, business reporting & data storytelling for collections strategy, and implementing an AI-driven collections strategy."
    },
    caseStudyTabLabel: "Program Details",
    storyButtonLabel: "Program Overview & Tasks",
    narrativeTitle: "Simulation Overview & Practical Tasks",
    solutionSectionTitle: "Collections Strategy & Data Storytelling",
    highlightsSectionTitle: "Practical Tasks Completed",
    takeawaysSectionTitle: "Key Analytical Takeaways",
    snapshotMetrics: [
      {
        label: "Partner",
        value: "Tata / Forage",
        sublabel: "Job Simulation",
        accent: "emerald"
      },
      {
        label: "Issued Date",
        value: "Dec 1, 2026",
        sublabel: "Nov–Dec 2026",
        accent: "cyan"
      },
      {
        label: "Practical Tasks",
        value: "4 Modules",
        sublabel: "EDA to AI Strategy",
        accent: "white"
      },
      {
        label: "Focus Area",
        value: "GenAI Analytics",
        sublabel: "Risk & Collections",
        accent: "amber"
      }
    ],
    narrativeStory: {
      overview:
        "Over November 2026 to December 2026, completed Tata's GenAI Powered Data Analytics Job Simulation on Forage, tackling industry-grade tasks across financial risk profiling, delinquency prediction, and collections strategy.",
      theChallenge:
        "Collections and credit risk teams must detect early delinquency signals accurately while translating technical findings into clear, actionable strategies for business stakeholders.",
      theProcess:
        "Performed exploratory data analysis and risk profiling on customer indicators, explored AI-based delinquency prediction workflows, and structured analytical insights into an executive business report.",
      theSolution:
        "Combined data storytelling with GenAI-assisted analytical workflows to design and outline an AI-driven collections strategy aligned with customer risk segments.",
      theResult:
        "Completed all four practical tasks and received the official Certificate of Completion issued by Forage on December 1st, 2026 (Enrolment Verification Code: 6b0d60577d751f0d36f1590d).",
      takeaway:
        "Integrating exploratory risk profiling with AI-assisted delinquency modeling and persuasive data storytelling bridges the gap between raw data and real-world collections strategy."
    },
    technicalDetails: {
      modelsUsed: ["EDA & Risk Profiling", "AI Delinquency Prediction", "Data Storytelling", "AI Collections Strategy"],
      metrics: [
        { label: "Issuer", value: "Tata / Forage" },
        { label: "Modules", value: "4 Practical Tasks" },
        { label: "Completed", value: "1 Dec 2026" },
        { label: "Domain", value: "GenAI Risk Analytics" }
      ],
      featureEngineeringHighlights: [
        "Exploratory data analysis and risk profiling",
        "Predicting delinquency with AI",
        "Business report and data storytelling for collections strategy",
        "Implementing an AI-driven collections strategy"
      ],
      keyTakeaways: [
        "Thorough EDA and risk profiling anchor reliable delinquency prediction models",
        "Clear data storytelling translates technical risk scores into executive decisions",
        "AI-driven collections strategies tailor outreach to measurable customer risk tiers"
      ]
    },
    signatories: [
      {
        name: "Tom Brunskill",
        role: "Co-Founder of Forage",
        organization: "Forage"
      }
    ],
    tags: [
      "GenAI",
      "Data Analytics",
      "Risk Profiling",
      "Delinquency Prediction",
      "Data Storytelling",
      "Collections Strategy",
      "EDA",
      "Tata",
      "Forage"
    ]
  },
  {
    id: "deloitte-data-analytics-2026",
    title: "Deloitte Data Analytics Job Simulation",
    event: "Deloitte Data Analytics Job Simulation",
    awardType: "Certificate of Completion",
    recipientName: "Aneesh Kashyap K S",
    department: "Computer Science and Engineering (CSE)",
    yearOfStudy: "3rd Year",
    college: "Sri Venkateswara College of Engineering (SVCE)",
    organizedBy: "Deloitte (via Forage)",
    shortOrg: "Deloitte · Forage",
    departmentOrganizer: "Deloitte Virtual Job Simulation on Forage",
    issuingAuthority: "Deloitte & Forage",
    eventScope: "Virtual Job Simulation · Nov 2025–Nov 2026",
    date: "2026-11-30",
    formattedDate: "30th November 2026",
    rankBadge: "Job Simulation",
    teamLabel: "Individual Completion",
    teammate: "",
    teammates: [],
    credentialId: "vBxdJYKxdwJjfWToG",
    verificationNote: "Enrolment Code: vBxdJYKxdwJjfWToG | User Code: 692698f14afd99a1b957983d | Issued by Forage",
    imageAsset: "/certificates/deloitte-data-analytics-2026.png",
    downloadFilename: "Deloitte_Data_Analytics_Certificate_Aneesh_Kashyap.png",
    status: "Verified Authentic",
    category: "Data Science",
    summary:
      "Completed Deloitte's Data Analytics Job Simulation on Forage (November 2025–November 2026), executing practical consulting tasks focused on structured data analysis and forensic technology.",
    highlightBox: {
      title: "Core Simulation Modules:",
      text: "Completed Deloitte's practical simulation tracks in Data Analysis and Forensic Technology—applying investigative analytical techniques to inspect records, detect anomalies, and support evidence-driven findings."
    },
    caseStudyTabLabel: "Program Details",
    storyButtonLabel: "Program Overview & Tasks",
    narrativeTitle: "Simulation Overview & Practical Tasks",
    solutionSectionTitle: "Data Analysis & Forensic Technology Execution",
    highlightsSectionTitle: "Practical Tasks Completed",
    takeawaysSectionTitle: "Key Analytical Takeaways",
    snapshotMetrics: [
      {
        label: "Partner",
        value: "Deloitte / Forage",
        sublabel: "Job Simulation",
        accent: "emerald"
      },
      {
        label: "Issued Date",
        value: "Nov 30, 2026",
        sublabel: "Nov 2025–Nov 2026",
        accent: "cyan"
      },
      {
        label: "Practical Tasks",
        value: "2 Core Tracks",
        sublabel: "Analysis & Forensics",
        accent: "white"
      },
      {
        label: "Focus Area",
        value: "Forensic Tech",
        sublabel: "Data Investigation",
        accent: "amber"
      }
    ],
    narrativeStory: {
      overview:
        "Over November 2025 to November 2026, completed the Deloitte Data Analytics Job Simulation via Forage, practicing consulting-oriented analytical and forensic technology workflows.",
      theChallenge:
        "Forensic and business analytics teams must examine operational datasets rigorously to isolate discrepancies, preserve data integrity, and produce clear, verifiable insights.",
      theProcess:
        "Worked through Deloitte's practical simulation tasks in data analysis and forensic technology, systematically auditing records and structuring findings for decision-makers.",
      theSolution:
        "Applied methodical data analysis and forensic inspection practices to surface anomalies accurately and summarize evidence with clarity.",
      theResult:
        "Completed all practical tasks and earned the official Certificate of Completion issued by Forage on November 30th, 2026 (Enrolment Verification Code: vBxdJYKxdwJjfWToG).",
      takeaway:
        "Combining structured data analysis with forensic technology principles builds strong habits around auditability, anomaly detection, and evidence-backed reporting."
    },
    technicalDetails: {
      modelsUsed: ["Data Analysis", "Forensic Technology", "Anomaly Investigation", "Reporting"],
      metrics: [
        { label: "Issuer", value: "Deloitte / Forage" },
        { label: "Modules", value: "2 Practical Tasks" },
        { label: "Completed", value: "30 Nov 2026" },
        { label: "Domain", value: "Analytics & Forensics" }
      ],
      featureEngineeringHighlights: [
        "Data analysis — structured dataset exploration, validation, and insight synthesis",
        "Forensic technology — investigative data inspection and anomaly-focused analysis"
      ],
      keyTakeaways: [
        "Forensic technology workflows prioritize precision, traceability, and verifiable evidence",
        "Structured data analysis makes irregular patterns immediately visible to stakeholders"
      ]
    },
    signatories: [
      {
        name: "Tina McCreery",
        role: "Chief Human Resources Officer",
        organization: "Deloitte"
      }
    ],
    tags: [
      "Data Analysis",
      "Forensic Technology",
      "Anomaly Investigation",
      "Business Analytics",
      "Deloitte",
      "Forage"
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
