import type { Metadata } from "next";
import PortfolioClient from "@/components/PortfolioClient";

export const metadata: Metadata = {
  title: "Data Lab | Aneesh Kashyap",
  description:
    "Interactive exploratory data analysis workbench across Ola/Uber bookings, Delhi AQI, Footwear Sales, and ICC T20 World Cup 2024.",
};

export default function DataLabPage() {
  return <PortfolioClient page="data-lab" />;
}
