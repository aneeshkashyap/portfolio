import {
  internships,
  leadership,
  education,
  verifiedAchievements,
  Internship,
  LeadershipRole,
  Achievement,
} from "@/data/resumeData";

export type { Internship, LeadershipRole, Achievement };
export { internships, leadership, education, verifiedAchievements };

export interface GitCommitEntry {
  hash: string;
  branch: string;
  title: string;
  organization: string;
  period: string;
  badge: string;
  tone: "cyan" | "emerald" | "violet" | "amber";
  summaryBullets: string[];
  deliverablesDiff: string[];
  techStack: string[];
}

export const experienceCommits: GitCommitEntry[] = [
  {
    hash: "f9c4a12",
    branch: "feat/ml-intern",
    title: internships[0].role,
    organization: internships[0].company,
    period: `${internships[0].duration} · ${internships[0].period}`,
    badge: internships[0].badge,
    tone: "cyan",
    summaryBullets: internships[0].bullets,
    deliverablesDiff: internships[0].keyHighlights,
    techStack: internships[0].techStack,
  },
  {
    hash: "3b71e08",
    branch: "feat/data-intern",
    title: internships[1].role,
    organization: internships[1].company,
    period: `${internships[1].duration} · ${internships[1].period}`,
    badge: internships[1].badge,
    tone: "emerald",
    summaryBullets: internships[1].bullets,
    deliverablesDiff: internships[1].keyHighlights,
    techStack: internships[1].techStack,
  },
  {
    hash: "a2d904c",
    branch: "chore/acm-chair",
    title: `${leadership.title} (${leadership.previousRole})`,
    organization: leadership.organization,
    period: leadership.period,
    badge: "Elected Leadership",
    tone: "violet",
    summaryBullets: [leadership.description],
    deliverablesDiff: leadership.achievements,
    techStack: ["Member Engagement", "Event Coordination", "Team Leadership"],
  },
];
