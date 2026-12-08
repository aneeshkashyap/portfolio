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
    teamLabel: "5-Member Team",
    teammate: "Ananya Kannan, T Fayaz Ahmed, Akshaya, Gayatri V",
    teammates: ["Ananya Kannan", "T Fayaz Ahmed", "Akshaya", "Gayatri V"],
    verificationNote: "Officially issued at VIT Chennai · 4–5 December 2026",
    imageAsset: "/certificates/clash-of-commits-2026.jpg",
    downloadFilename: "Clash_of_Commits_2026_Certificate_Aneesh_Kashyap.jpg",
    status: "Verified Authentic",
    category: "Hackathon",
    summary:
      "Participated in Clash of Commits, an intensive 24-hour hackathon held on 4–5 December 2026 at VIT Chennai, organized by IEEE Robotics & Automation Society, SENSE, and Atom Robotics. Collaborated closely in a 5-member team alongside Ananya Kannan, T Fayaz Ahmed, Akshaya, and Gayatri V.",
    highlightBox: {
      title: "Team Collaboration & 24-Hour Sprint:",
      text: "Worked alongside teammates Ananya Kannan, T Fayaz Ahmed, Akshaya, and Gayatri V throughout the 24-hour hackathon at VIT Chennai—combining creativity, perseverance, and collaborative execution in a true battle of ideas."
    },
    caseStudyTabLabel: "Hackathon Story",
    storyButtonLabel: "Event Story & Team",
    solutionSectionTitle: "Teamwork & 24-Hour Execution",
    highlightsSectionTitle: "Event & Collaboration Highlights",
    takeawaysSectionTitle: "Key Experience Takeaways",
    snapshotMetrics: [
      {
        label: "Format",
        value: "24 Hours",
        sublabel: "Non-Stop Hackathon",
        accent: "emerald"
      },
      {
        label: "Host Venue",
        value: "VIT Chennai",
        sublabel: "4–5 December 2026",
        accent: "cyan"
      },
      {
        label: "Team Size",
        value: "5 Members",
        sublabel: "Cross-Functional Squad",
        accent: "white"
      },
      {
        label: "Organizers",
        value: "IEEE RAS & SENSE",
        sublabel: "With Atom Robotics",
        accent: "amber"
      }
    ],
    narrativeStory: {
      overview:
        "On 4–5 December 2026, participated in Clash of Commits, a 24-hour hackathon hosted at VIT Chennai and jointly organized by the IEEE Robotics & Automation Society, School of Electronics Engineering (SENSE), and Atom Robotics.",
      theChallenge:
        "Over an intense 24-hour build window, teams were challenged to conceptualize, engineer, and iterate on a working technical solution under tight time constraints—turning raw ideas into demonstrable prototypes amidst continuous rounds of evaluation.",
      theProcess:
        "Working side by side with Ananya Kannan, T Fayaz Ahmed, Akshaya, and Gayatri V, we divided responsibilities across ideation, architecture, implementation, debugging, and presentation—maintaining momentum through overnight coding sprints and rapid iteration.",
      theSolution:
        "By combining diverse perspectives across our 5-member team, we coordinated commits cleanly, resolved integration bottlenecks quickly, and refined our prototype to address the problem statement with clarity and practical focus.",
      theResult:
        "Completed the full 24-hour Clash of Commits sprint at VIT Chennai and received the official Certificate of Participation recognizing our creativity, perseverance, and spirit of collaboration.",
      takeaway:
        "Building under a 24-hour clock with Ananya Kannan, T Fayaz Ahmed, Akshaya, and Gayatri V reinforced how clear communication, shared ownership, and steady teamwork turn high-pressure hackathons into rewarding engineering experiences."
    },
    technicalDetails: {
      modelsUsed: ["Rapid Prototyping", "Team Git Workflow", "Problem Solving", "Pitching"],
      metrics: [
        { label: "Duration", value: "24 Hours" },
        { label: "Host Campus", value: "VIT Chennai" },
        { label: "Team Size", value: "5 Collaborators" },
        { label: "Dates", value: "4–5 Dec 2026" }
      ],
      featureEngineeringHighlights: [
        "24-hour continuous ideation, engineering, and rapid prototyping sprint at VIT Chennai",
        "Coordinated multi-member team workflow alongside Ananya Kannan, T Fayaz Ahmed, Akshaya, and Gayatri V",
        "Jointly organized by IEEE Robotics & Automation Society, SENSE, and Atom Robotics",
        "Focused on creative problem-solving, iterative commits, and collaborative delivery"
      ],
      keyTakeaways: [
        "Effective task delegation across a 5-person team keeps momentum high during 24-hour sprints",
        "Rapid prototyping and frequent integration checks prevent last-hour bottlenecks",
        "Strong peer collaboration amplifies both technical execution and final presentation quality"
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
      "Hackathon",
      "24-Hour Sprint",
      "VIT Chennai",
      "IEEE RAS",
      "SENSE",
      "Atom Robotics",
      "Team Collaboration",
      "Rapid Prototyping"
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
