"use client";

import React, { useState } from "react";
import { Command } from "cmdk";
import { useTheme } from "next-themes";
import {
  Search,
  Compass,
  FolderGit2,
  Award,
  Sun,
  Moon,
  Copy,
  FileText,
  Download,
  ExternalLink,
  History,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import projects, { Project } from "@/data/projects";
import certificatesData, { CertificateData } from "@/data/certificates";
import { personalInfo } from "@/data/resumeData";
import { setReducedEffectsOverride, useReducedMotionSafe } from "@/lib/hooks";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
  onSelectCertificate: (cert: CertificateData) => void;
  onOpenResume: () => void;
  onOpenAtsScore: () => void;
}

export function CommandPalette({
  isOpen,
  onClose,
  onSelectProject,
  onSelectCertificate,
  onOpenResume,
  onOpenAtsScore,
}: CommandPaletteProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const { pushToast } = useToast();
  const reducedEffects = useReducedMotionSafe();
  const [recentActions, setRecentActions] = useState<string[]>([]);

  const recordAndRun = (label: string, fn: () => void) => {
    setRecentActions((prev) => [label, ...prev.filter((item) => item !== label)].slice(0, 3));
    onClose();
    fn();
  };

  const jumpToSection = (id: string, label: string) => {
    recordAndRun(label, () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      labelledBy="cmdk-title"
      maxWidthClass="max-w-2xl"
      className="bg-[var(--bg-1)]"
    >
      <Command label="Portfolio command palette" className="flex flex-col w-full">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--border)] bg-[var(--bg-0)]">
          <Search size={16} className="text-[var(--green)] shrink-0" />
          <Command.Input
            id="cmdk-title"
            autoFocus
            placeholder="SELECT * FROM portfolio WHERE ..."
            className="flex-1 bg-transparent text-sm font-mono text-[var(--text-0)] placeholder:text-[var(--text-2)] focus:outline-none"
          />
          <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono rounded border border-[var(--border)] text-[var(--text-2)]">
            Esc
          </kbd>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="p-1 rounded-lg text-[var(--text-2)] hover:text-[var(--text-0)]"
          >
            <X size={15} />
          </button>
        </div>

        <Command.List className="max-h-[60vh] overflow-y-auto p-2 space-y-2">
          <Command.Empty className="py-10 text-center font-mono text-xs text-[var(--text-2)]">
            No matching rows returned.
          </Command.Empty>

          {recentActions.length > 0 && (
            <Command.Group
              heading="Recent"
              className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-[var(--text-2)]"
            >
              {recentActions.map((recent) => (
                <Command.Item
                  key={`recent-${recent}`}
                  value={`recent ${recent}`}
                  onSelect={() => onClose()}
                  className="flex items-center gap-2.5 px-3 py-2 mt-1 rounded-lg font-mono text-xs text-[var(--text-1)] aria-selected:bg-[var(--green)]/12 aria-selected:text-[var(--green)] cursor-pointer"
                >
                  <History size={13} />
                  <span>{recent}</span>
                </Command.Item>
              ))}
            </Command.Group>
          )}

          <Command.Group
            heading="Sections"
            className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-[var(--text-2)]"
          >
            {[
              { id: "overview", label: "overview.tsx — Hero" },
              { id: "what-i-build", label: "modules.ipynb — What I Build" },
              { id: "projects", label: "projects.sql — Projects" },
              { id: "playground", label: "data_lab.ipynb — Interactive Data Lab" },
              { id: "skills", label: "skills.df — Technical Stack" },
              { id: "certificates", label: "certs.log — Certificates & Hackathons" },
              { id: "experience", label: "exp.git — Experience & Education" },
              { id: "contact", label: "contact.sh — Contact" },
            ].map((sec) => (
              <Command.Item
                key={sec.id}
                value={`jump section ${sec.label}`}
                onSelect={() => jumpToSection(sec.id, `Jump: ${sec.label}`)}
                className="flex items-center justify-between px-3 py-2 mt-1 rounded-lg font-mono text-xs text-[var(--text-0)] aria-selected:bg-[var(--green)]/12 aria-selected:text-[var(--green)] cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <Compass size={13} className="text-[var(--green)]" />
                  <span>{sec.label}</span>
                </span>
                <span className="text-[10px] text-[var(--text-2)]">#{sec.id}</span>
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group
            heading="Project Case Studies"
            className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-[var(--text-2)]"
          >
            {projects.map((project) => (
              <Command.Item
                key={project.id}
                value={`project ${project.title} ${project.tags.join(" ")}`}
                onSelect={() =>
                  recordAndRun(`Project: ${project.title}`, () => onSelectProject(project))
                }
                className="flex items-center justify-between px-3 py-2 mt-1 rounded-lg font-mono text-xs text-[var(--text-0)] aria-selected:bg-[var(--blue)]/15 aria-selected:text-[var(--blue)] cursor-pointer"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <FolderGit2 size={13} className="text-[var(--blue)] shrink-0" />
                  <span className="truncate">{project.title}</span>
                </span>
                <span className="text-[10px] text-[var(--green)] shrink-0 ml-2">
                  {project.highlightMetric.value}
                </span>
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group
            heading="Certificates & Hackathons"
            className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-[var(--text-2)]"
          >
            {certificatesData.map((cert) => (
              <Command.Item
                key={cert.id}
                value={`certificate ${cert.title} ${cert.organizedBy} ${cert.tags.join(" ")}`}
                onSelect={() =>
                  recordAndRun(`Certificate: ${cert.title}`, () => onSelectCertificate(cert))
                }
                className="flex items-center justify-between px-3 py-2 mt-1 rounded-lg font-mono text-xs text-[var(--text-0)] aria-selected:bg-[var(--green)]/12 aria-selected:text-[var(--green)] cursor-pointer"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Award size={13} className="text-[var(--blue)] shrink-0" />
                  <span className="truncate">{cert.title}</span>
                </span>
                <span className="text-[10px] text-[var(--text-2)] shrink-0 ml-2">
                  {cert.formattedDate}
                </span>
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group
            heading="Actions"
            className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-[var(--text-2)]"
          >
            <Command.Item
              value="toggle reduced effects motion calm static"
              onSelect={() =>
                recordAndRun("Toggle Reduced Effects", () => {
                  const next = !reducedEffects;
                  setReducedEffectsOverride(next);
                  pushToast(
                    next ? "reduced effects enabled (calm mode)" : "full animations restored",
                    "info"
                  );
                })
              }
              className="flex items-center gap-2.5 px-3 py-2 mt-1 rounded-lg font-mono text-xs text-[var(--text-0)] aria-selected:bg-[var(--blue)]/15 aria-selected:text-[var(--blue)] cursor-pointer"
            >
              <SlidersHorizontal size={13} className="text-[var(--blue)]" />
              <span>Toggle Reduced Effects ({reducedEffects ? "On" : "Off"})</span>
            </Command.Item>

            <Command.Item
              value="toggle dark light theme"
              onSelect={() =>
                recordAndRun("Toggle Theme", () => {
                  const next = resolvedTheme === "dark" ? "light" : "dark";
                  setTheme(next);
                  pushToast(`theme switched to ${next}`, "info");
                })
              }
              className="flex items-center gap-2.5 px-3 py-2 mt-1 rounded-lg font-mono text-xs text-[var(--text-0)] aria-selected:bg-[var(--green)]/12 aria-selected:text-[var(--green)] cursor-pointer"
            >
              {resolvedTheme === "dark" ? <Sun size={13} /> : <Moon size={13} />}
              <span>Toggle Theme ({resolvedTheme === "dark" ? "Light" : "Dark"})</span>
            </Command.Item>

            <Command.Item
              value="copy email address ksaneeshkashyap"
              onSelect={() =>
                recordAndRun("Copy Email", () => {
                  navigator.clipboard.writeText(personalInfo.email);
                  pushToast("Email copied to clipboard", "success");
                })
              }
              className="flex items-center gap-2.5 px-3 py-2 mt-1 rounded-lg font-mono text-xs text-[var(--text-0)] aria-selected:bg-[var(--green)]/12 aria-selected:text-[var(--green)] cursor-pointer"
            >
              <Copy size={13} className="text-[var(--green)]" />
              <span>Copy Email ({personalInfo.email})</span>
            </Command.Item>

            <Command.Item
              value="open resume cv modal"
              onSelect={() => recordAndRun("Open Resume", onOpenResume)}
              className="flex items-center gap-2.5 px-3 py-2 mt-1 rounded-lg font-mono text-xs text-[var(--text-0)] aria-selected:bg-[var(--green)]/12 aria-selected:text-[var(--green)] cursor-pointer"
            >
              <FileText size={13} className="text-[var(--blue)]" />
              <span>Open Resume (CV)</span>
            </Command.Item>

            <Command.Item
              value="open ats score diagnostic 94"
              onSelect={() => recordAndRun("Open ATS Diagnostic", onOpenAtsScore)}
              className="flex items-center gap-2.5 px-3 py-2 mt-1 rounded-lg font-mono text-xs text-[var(--text-0)] aria-selected:bg-[var(--green)]/12 aria-selected:text-[var(--green)] cursor-pointer"
            >
              <FileText size={13} className="text-[var(--green)]" />
              <span>Inspect ATS Score (94/100)</span>
            </Command.Item>

            <Command.Item
              value="download resume pdf"
              onSelect={() =>
                recordAndRun("Download Resume PDF", () => {
                  const link = document.createElement("a");
                  link.href = "/Aneesh_Kashyap_Resume.pdf";
                  link.download = "Aneesh_Kashyap_Resume.pdf";
                  link.click();
                  pushToast("downloading Aneesh_Kashyap_Resume.pdf", "info");
                })
              }
              className="flex items-center gap-2.5 px-3 py-2 mt-1 rounded-lg font-mono text-xs text-[var(--text-0)] aria-selected:bg-[var(--green)]/12 aria-selected:text-[var(--green)] cursor-pointer"
            >
              <Download size={13} className="text-[var(--blue)]" />
              <span>Download Resume PDF</span>
            </Command.Item>

            <Command.Item
              value="open github profile"
              onSelect={() =>
                recordAndRun("Open GitHub", () => {
                  window.open(personalInfo.github, "_blank", "noopener,noreferrer");
                })
              }
              className="flex items-center gap-2.5 px-3 py-2 mt-1 rounded-lg font-mono text-xs text-[var(--text-0)] aria-selected:bg-[var(--green)]/12 aria-selected:text-[var(--green)] cursor-pointer"
            >
              <ExternalLink size={13} />
              <span>Open GitHub</span>
            </Command.Item>

            <Command.Item
              value="open linkedin profile"
              onSelect={() =>
                recordAndRun("Open LinkedIn", () => {
                  window.open(personalInfo.linkedin, "_blank", "noopener,noreferrer");
                })
              }
              className="flex items-center gap-2.5 px-3 py-2 mt-1 rounded-lg font-mono text-xs text-[var(--text-0)] aria-selected:bg-[var(--green)]/12 aria-selected:text-[var(--green)] cursor-pointer"
            >
              <ExternalLink size={13} />
              <span>Open LinkedIn</span>
            </Command.Item>
          </Command.Group>
        </Command.List>
      </Command>
    </Modal>
  );
}
