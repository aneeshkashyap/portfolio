import type { Metadata } from "next";
import PortfolioClient from "@/components/PortfolioClient";

export const metadata: Metadata = {
  title: "Experience | Aneesh Kashyap",
  description:
    "Internships, B.E. CSE education at SVCE Chennai, and ACM Student Chapter leadership timeline for Aneesh Kashyap K S.",
};

export default function ExperiencePage() {
  return <PortfolioClient page="experience" />;
}
