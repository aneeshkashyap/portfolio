import type { Metadata } from "next";
import PortfolioClient from "@/components/PortfolioClient";

export const metadata: Metadata = {
  title: "Contact | Aneesh Kashyap",
  description:
    "Connect with Aneesh Kashyap K S for internships and opportunities in software engineering, data analytics, and AI/ML.",
};

export default function ContactPage() {
  return <PortfolioClient page="contact" />;
}
