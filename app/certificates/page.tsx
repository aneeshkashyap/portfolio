import type { Metadata } from "next";
import PortfolioClient from "@/components/PortfolioClient";

export const metadata: Metadata = {
  title: "Certificates | Aneesh Kashyap",
  description:
    "Verified certifications, job simulations, and hackathon achievements including Clash of Commits, HEATCODE 2025, Tata GenAI, and Deloitte.",
};

export default function CertificatesPage() {
  return <PortfolioClient page="certificates" />;
}
