"use client";

import React, { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";
import projects, { Project } from "@/data/projects";
import certificatesData, { CertificateData } from "@/data/certificates";
import { WorkstationBackground } from "@/components/layout/WorkstationBackground";
import { AneeshAI } from "@/components/layout/AneeshAI";
import { DevTerminal } from "@/components/layout/DevTerminal";
import { PortfolioCover } from "@/components/cover/PortfolioCover";
import { NavigationCardGrid } from "@/components/cover/NavigationCardGrid";
import { PortfolioSectionRenderer } from "@/components/cover/PortfolioSectionRenderer";
import { PortfolioSectionId } from "@/components/cover/SectionBackButton";
import { useHotkeys } from "@/lib/hooks";

export type PageRoute = PortfolioSectionId;

type ViewState = "cover" | "navigation" | "section";

interface PortfolioClientProps {
  page?: PageRoute;
}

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

export default function PortfolioClient({ page }: PortfolioClientProps) {
  const [view, setView] = useState<ViewState>(() => (page && page !== "overview" ? "section" : "cover"));
  const [activeSection, setActiveSection] = useState<PortfolioSectionId>(page ?? "overview");
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [resumeTab, setResumeTab] = useState<"resume" | "ats-score">("resume");
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [selectedToolFilter, setSelectedToolFilter] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [certModalState, setCertModalState] = useState<{
    index: number | null;
    tab: "certificate" | "story" | "presentation" | "verification";
  }>({ index: null, tab: "certificate" });

  // Deep-link URL hash support (#project=<id>)
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash.startsWith("#project=")) return;
    const id = hash.replace("#project=", "").trim();
    const match = projects.find((p) => p.id === id);
    if (!match) return;
    const timer = window.setTimeout(() => {
      setActiveSection("projects");
      setView("section");
      setSelectedProject(match);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  // Browser history sync (Back/Forward navigates cover <-> navigation <-> section)
  useEffect(() => {
    const onPopState = (e: PopStateEvent) => {
      const state = e.state as { view?: ViewState; section?: PortfolioSectionId } | null;
      if (!state?.view) {
        setView("cover");
        return;
      }
      setView(state.view);
      if (state.section) {
        setActiveSection(state.section);
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const pushViewState = useCallback((nextView: ViewState, nextSection?: PortfolioSectionId) => {
    try {
      window.history.pushState(
        { view: nextView, section: nextSection ?? activeSection },
        "",
        nextView === "section" && nextSection ? `#${nextSection}` : window.location.pathname
      );
    } catch {
      // Ignore history restrictions
    }
  }, [activeSection]);

  const openNavigation = useCallback(() => {
    setView("navigation");
    pushViewState("navigation");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pushViewState]);

  const openCover = useCallback(() => {
    setView("cover");
    pushViewState("cover");
  }, [pushViewState]);

  const openSection = useCallback((section: PortfolioSectionId) => {
    setActiveSection(section);
    setView("section");
    pushViewState("section", section);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pushViewState]);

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
        window.history.replaceState(null, "", window.location.pathname);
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
    const onShortcut = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select" || target?.isContentEditable) {
        return;
      }
      if (e.key === "/") {
        e.preventDefault();
        setIsPaletteOpen(true);
      } else if (e.key === "`") {
        e.preventDefault();
        setIsTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onShortcut);
    return () => window.removeEventListener("keydown", onShortcut);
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
    setActiveSection("projects");
    setView("section");
    window.scrollTo({ top: 0, behavior: "smooth" });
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
    <div className="relative min-h-screen w-full overflow-x-clip bg-[var(--bg-0)] text-[var(--text-0)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[9999] focus:px-3 focus:py-2 focus:rounded-lg focus:bg-[var(--bg-0)] focus:text-[var(--accent)] focus:border focus:border-[var(--accent)] font-mono text-xs font-semibold"
      >
        Skip to main content
      </a>

      <WorkstationBackground />

      <AnimatePresence mode="wait">
        {view === "cover" && (
          <PortfolioCover
            key="state-cover"
            onExplore={openNavigation}
          />
        )}

        {view === "navigation" && (
          <NavigationCardGrid
            key="state-navigation"
            onSelectSection={openSection}
            onBackToCover={openCover}
            onOpenResume={handleOpenResume}
            onOpenTerminal={() => setIsTerminalOpen(true)}
          />
        )}

        {view === "section" && (
          <PortfolioSectionRenderer
            key={`state-section-${activeSection}`}
            section={activeSection}
            selectedToolFilter={selectedToolFilter}
            onClearToolFilter={() => setSelectedToolFilter(null)}
            onSelectToolFilter={setSelectedToolFilter}
            onSelectToolFromCompetencies={handleSelectToolFromCompetencies}
            onSelectSection={openSection}
            onBackToGrid={openNavigation}
            onOpenCaseStudy={openProjectCaseStudy}
            onOpenCertificate={handleOpenCertificate}
            onOpenResume={handleOpenResume}
            onOpenAtsScore={handleOpenAtsScore}
            onOpenCommandPalette={() => setIsPaletteOpen(true)}
            onOpenTerminal={() => setIsTerminalOpen(true)}
          />
        )}
      </AnimatePresence>

      <AneeshAI />

      <DevTerminal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
        onOpenSection={openSection}
      />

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
        onOpenPlayground={() => openSection("data-lab")}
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
