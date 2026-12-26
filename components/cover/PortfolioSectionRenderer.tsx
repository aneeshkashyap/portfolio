"use client";

import React from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Project } from "@/data/projects";
import { CertificateData } from "@/data/certificates";
import { Hero } from "@/components/sections/Hero";
import { AnalystSnapshot } from "@/components/sections/AnalystSnapshot";
import { Competencies } from "@/components/sections/Competencies";
import { Projects } from "@/components/sections/Projects";
import { Stack } from "@/components/sections/Stack";
import { Certificates } from "@/components/sections/Certificates";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";
import { SectionBackButton, PortfolioSectionId } from "./SectionBackButton";
import { useReducedMotionSafe } from "@/lib/hooks";

const DataLab = dynamic(
  () => import("@/components/sections/DataLab").then((mod) => mod.DataLab),
  {
    ssr: false,
    loading: () => (
      <section className="w-full max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-10">
        <div className="h-80 rounded-2xl border border-[var(--border)] bg-[var(--bg-1)] animate-pulse flex items-center justify-center font-mono text-xs text-[var(--text-2)]">
          Loading Interactive EDA Lab...
        </div>
      </section>
    ),
  }
);

interface PortfolioSectionRendererProps {
  section: PortfolioSectionId;
  selectedToolFilter: string | null;
  onClearToolFilter: () => void;
  onSelectToolFilter: (tool: string | null) => void;
  onSelectToolFromCompetencies: (tool: string) => void;
  onSelectSection: (section: PortfolioSectionId) => void;
  onBackToGrid: () => void;
  onOpenCaseStudy: (project: Project) => void;
  onOpenCertificate: (
    cert: CertificateData,
    tab?: "certificate" | "story" | "presentation" | "verification"
  ) => void;
  onOpenResume: () => void;
  onOpenAtsScore: () => void;
  onOpenCommandPalette: () => void;
  onOpenTerminal: () => void;
}

export function PortfolioSectionRenderer({
  section,
  selectedToolFilter,
  onClearToolFilter,
  onSelectToolFilter,
  onSelectToolFromCompetencies,
  onSelectSection,
  onBackToGrid,
  onOpenCaseStudy,
  onOpenCertificate,
  onOpenResume,
  onOpenAtsScore,
  onOpenCommandPalette,
  onOpenTerminal,
}: PortfolioSectionRendererProps) {
  const reducedMotion = useReducedMotionSafe();

  return (
    <motion.div
      key={`section-${section}`}
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -14, scale: 0.99 }}
      transition={{ duration: reducedMotion ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 min-h-screen w-full flex flex-col"
    >
      <SectionBackButton
        activeSection={section}
        onBack={onBackToGrid}
        onSelectSection={onSelectSection}
        onOpenCommandPalette={onOpenCommandPalette}
        onOpenResume={onOpenResume}
        onOpenTerminal={onOpenTerminal}
      />

      <main id="main-content" className="flex-1 w-full">
        {section === "overview" && (
          <>
            <Hero onOpenResume={onOpenResume} onOpenAtsScore={onOpenAtsScore} />
            <AnalystSnapshot />
            <Competencies onSelectToolFilter={onSelectToolFromCompetencies} />
          </>
        )}

        {section === "projects" && (
          <Projects
            selectedToolFilter={selectedToolFilter}
            onClearToolFilter={onClearToolFilter}
            onSelectToolFilter={onSelectToolFilter}
            onOpenCaseStudy={onOpenCaseStudy}
            onOpenPlayground={() => onSelectSection("data-lab")}
            onOpenResume={onOpenResume}
            onOpenAtsScore={onOpenAtsScore}
          />
        )}

        {section === "data-lab" && <DataLab />}

        {section === "skills" && <Stack onOpenProject={onOpenCaseStudy} />}

        {section === "certificates" && (
          <Certificates onOpenCertificate={onOpenCertificate} />
        )}

        {section === "experience" && <Experience />}

        {section === "contact" && (
          <Contact onOpenResume={onOpenResume} onOpenAtsScore={onOpenAtsScore} />
        )}
      </main>

      <Footer />
    </motion.div>
  );
}
