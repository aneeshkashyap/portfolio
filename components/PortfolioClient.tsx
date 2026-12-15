"use client";

import React, { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Lenis from "lenis";
import projects, { Project } from "@/data/projects";
import certificatesData, { CertificateData } from "@/data/certificates";
import { WorkstationBackground } from "@/components/layout/WorkstationBackground";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BootIntro } from "@/components/layout/BootIntro";
import { Minimap } from "@/components/layout/Minimap";
import { DataCursor } from "@/components/cursor/DataCursor";
import { Hero } from "@/components/sections/Hero";
import { Competencies } from "@/components/sections/Competencies";
import { Projects } from "@/components/sections/Projects";
import { Stack } from "@/components/sections/Stack";
import { Certificates } from "@/components/sections/Certificates";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";
import { useHotkeys, useReducedMotionSafe } from "@/lib/hooks";

const DataLab = dynamic(
  () => import("@/components/sections/DataLab").then((mod) => mod.DataLab),
  {
    ssr: false,
    loading: () => (
      <section
        id="playground"
        className="w-full max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-10 relative z-10"
      >
        <div className="h-80 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] animate-pulse flex items-center justify-center font-mono text-xs text-[var(--text-muted)]">
          Loading Interactive EDA Lab...
        </div>
      </section>
    ),
  }
);

const ProjectNotebookModal = dynamic(
  () =>
    import("@/components/sections/ProjectNotebookModal").then(
      (mod) => mod.ProjectNotebookModal
    ),
  { ssr: false }
);

const CertificateInspectModal = dynamic(
  () =>
    import("@/components/sections/CertificateInspectModal").then(
      (mod) => mod.CertificateInspectModal
    ),
  { ssr: false }
);

const CommandPalette = dynamic(
  () =>
    import("@/components/layout/CommandPalette").then((mod) => mod.CommandPalette),
  { ssr: false }
);

const ResumeModal = dynamic(() => import("@/components/ResumeModal"), {
  ssr: false,
});

export default function PortfolioClient() {
  const reducedMotion = useReducedMotionSafe();
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [resumeTab, setResumeTab] = useState<"resume" | "ats-score">("resume");
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [selectedToolFilter, setSelectedToolFilter] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [certModalState, setCertModalState] = useState<{
    index: number | null;
    tab: "certificate" | "story" | "presentation" | "verification";
  }>({ index: null, tab: "certificate" });

  // Smooth scrolling via Lenis, disabled automatically under reduced motion
  useEffect(() => {
    if (reducedMotion) return;
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reducedMotion]);

  // Deep-link URL hash support (#project=<id>)
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash.startsWith("#project=")) return;
    const id = hash.replace("#project=", "").trim();
    const match = projects.find((p) => p.id === id);
    if (!match) return;
    const timer = window.setTimeout(() => setSelectedProject(match), 0);
    return () => window.clearTimeout(timer);
  }, []);

  const openProjectCaseStudy = useCallback((project: Project) => {
    setSelectedProject(project);
    try {
      window.history.replaceState(null, "", `#project=${project.id}`);
    } catch {
      // Ignore history errors in restricted contexts
    }
  }, []);

  const closeProjectCaseStudy = useCallback(() => {
    setSelectedProject(null);
    if (window.location.hash.startsWith("#project=")) {
      try {
        window.history.replaceState(null, "", "#projects");
      } catch {
        // Ignore history errors
      }
    }
  }, []);

  // Keyboard shortcuts: Cmd/Ctrl+K and '/'
  useHotkeys(
    { key: "k", metaOrCtrl: true },
    useCallback(() => setIsPaletteOpen((prev) => !prev), [])
  );

  useEffect(() => {
    const onSlash = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select" || target?.isContentEditable) {
        return;
      }
      e.preventDefault();
      setIsPaletteOpen(true);
    };
    window.addEventListener("keydown", onSlash);
    return () => window.removeEventListener("keydown", onSlash);
  }, []);

  const handleOpenResume = useCallback(() => {
    setResumeTab("resume");
    setIsResumeOpen(true);
  }, []);

  const handleOpenAtsScore = useCallback(() => {
    setResumeTab("ats-score");
    setIsResumeOpen(true);
  }, []);

  const handleSelectToolFromCompetencies = useCallback((tool: string) => {
    setSelectedToolFilter(tool);
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const handleScrollToPlayground = useCallback(() => {
    document.getElementById("playground")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const handleOpenCertificate = useCallback(
    (
      cert: CertificateData,
      tab: "certificate" | "story" | "presentation" | "verification" = "certificate"
    ) => {
      const idx = certificatesData.findIndex((c) => c.id === cert.id);
      setCertModalState({ index: idx >= 0 ? idx : 0, tab });
    },
    []
  );

  return (
    <div className="relative min-h-screen flex flex-col justify-between">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[9999] focus:px-3 focus:py-2 focus:rounded-lg focus:bg-[var(--bg-0)] focus:text-[var(--green)] focus:border focus:border-[var(--green)] font-mono text-xs font-semibold"
      >
        Skip to main content
      </a>
      <BootIntro />
      <DataCursor />
      <WorkstationBackground />
      <Minimap />

      <Navbar
        onOpenResume={handleOpenResume}
        onOpenAtsScore={handleOpenAtsScore}
        onOpenCommandPalette={() => setIsPaletteOpen(true)}
      />

      <main id="main-content" className="relative z-10 flex-1 w-full">
        {/* 1. Overview / Hero */}
        <Hero onOpenResume={handleOpenResume} onOpenAtsScore={handleOpenAtsScore} />

        {/* 2. Core Competencies */}
        <Competencies onSelectToolFilter={handleSelectToolFromCompetencies} />

        {/* 3. Projects */}
        <Projects
          selectedToolFilter={selectedToolFilter}
          onClearToolFilter={() => setSelectedToolFilter(null)}
          onSelectToolFilter={setSelectedToolFilter}
          onOpenCaseStudy={openProjectCaseStudy}
          onOpenPlayground={handleScrollToPlayground}
          onOpenResume={handleOpenResume}
          onOpenAtsScore={handleOpenAtsScore}
        />

        {/* 4. Interactive Data Lab */}
        <DataLab />

        {/* 5. Technical Stack */}
        <Stack onOpenProject={openProjectCaseStudy} />

        {/* 6. Certificates & Hackathons */}
        <Certificates onOpenCertificate={handleOpenCertificate} />

        {/* 7. Experience, Education & Leadership */}
        <Experience />

        {/* 8. Contact */}
        <Contact onOpenResume={handleOpenResume} onOpenAtsScore={handleOpenAtsScore} />
      </main>

      <Footer />

      {/* Modals & Command Palette */}
      <CommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        onSelectProject={openProjectCaseStudy}
        onSelectCertificate={(cert) => handleOpenCertificate(cert, "certificate")}
        onOpenResume={handleOpenResume}
        onOpenAtsScore={handleOpenAtsScore}
      />

      <ProjectNotebookModal
        project={selectedProject}
        onClose={closeProjectCaseStudy}
        onOpenPlayground={handleScrollToPlayground}
      />

      <CertificateInspectModal
        key={`${certModalState.index ?? "closed"}-${certModalState.tab}`}
        certificates={certificatesData}
        selectedIndex={certModalState.index}
        initialTab={certModalState.tab}
        onChangeIndex={(index) => setCertModalState((prev) => ({ ...prev, index }))}
        onClose={() => setCertModalState((prev) => ({ ...prev, index: null }))}
      />

      <ResumeModal
        key={resumeTab}
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        initialTab={resumeTab}
      />
    </div>
  );
}
