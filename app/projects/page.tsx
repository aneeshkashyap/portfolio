import type { Metadata } from "next";
import PortfolioClient from "@/components/PortfolioClient";

export const metadata: Metadata = {
  title: "Projects | Aneesh Kashyap",
  description:
    "Selected data analytics, interactive dashboard, and software engineering case studies by Aneesh Kashyap K S.",
};

export default function ProjectsPage() {
  return <PortfolioClient page="projects" />;
}
