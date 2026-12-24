import type { Metadata } from "next";
import PortfolioClient from "@/components/PortfolioClient";

export const metadata: Metadata = {
  title: "Skills | Aneesh Kashyap",
  description:
    "Evidence-backed technical stack across programming, data analytics, machine learning, databases, and web engineering.",
};

export default function SkillsPage() {
  return <PortfolioClient page="skills" />;
}
