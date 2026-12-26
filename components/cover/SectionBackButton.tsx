"use client";

import React from "react";
import { ArrowLeft, Search, FileText, Sun, Moon, Terminal } from "lucide-react";
import { useTheme } from "next-themes";
import { useMounted } from "@/lib/hooks";

export type PortfolioSectionId =
  | "overview"
  | "projects"
  | "data-lab"
  | "skills"
  | "certificates"
  | "experience"
  | "contact";

interface SectionBackButtonProps {
  activeSection: PortfolioSectionId;
  onBack: () => void;
  onSelectSection: (section: PortfolioSectionId) => void;
  onOpenCommandPalette: () => void;
  onOpenResume: () => void;
  onOpenTerminal: () => void;
}

const QUICK_SECTIONS: { id: PortfolioSectionId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "projects", label: "Projects" },
  { id: "data-lab", label: "Data Lab" },
  { id: "skills", label: "Skills" },
  { id: "certificates", label: "Certificates" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function SectionBackButton({
  activeSection,
  onBack,
  onSelectSection,
  onOpenCommandPalette,
  onOpenResume,
  onOpenTerminal,
}: SectionBackButtonProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();

  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--bg-0)]/85 backdrop-blur-md border-b border-[var(--border)] transition-colors">
      <div className="w-full px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Back to Navigation Grid */}
        <button
          type="button"
          onClick={onBack}
          className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[var(--border)] bg-[var(--bg-1)] hover:border-[var(--accent-border)] font-mono text-xs font-medium text-[var(--text-0)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0"
        >
          <ArrowLeft
            size={14}
            className="transition-transform duration-150 group-hover:-translate-x-0.5"
          />
          <span className="hidden sm:inline">Back to Navigation</span>
          <span className="sm:hidden">Menu</span>
        </button>

        {/* Center Compact Quick Switcher (Desktop) */}
        <nav
          aria-label="Quick section navigation"
          className="hidden xl:flex items-center gap-0.5 p-1 rounded-full border border-[var(--border)] bg-[var(--bg-1)]"
        >
          {QUICK_SECTIONS.map((sec) => {
            const active = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => onSelectSection(sec.id)}
                className={`px-3 py-1.5 rounded-full font-sans text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? "bg-[var(--accent-soft)] text-[var(--accent)] font-semibold border border-[var(--accent-border)]"
                    : "text-[var(--text-1)] hover:text-[var(--text-0)]"
                }`}
              >
                {sec.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenTerminal}
            aria-label="Open Developer Terminal"
            title="Developer Terminal (`)"
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-[var(--border)] text-[var(--text-1)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] font-mono text-[11px] transition-colors"
          >
            <Terminal size={13} />
          </button>

          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-[var(--border)] text-[var(--text-1)] hover:text-[var(--text-0)] hover:border-[var(--accent-border)] font-mono text-[11px] transition-colors"
          >
            <Search size={13} />
            <span>⌘K</span>
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] font-mono text-xs font-semibold text-[var(--accent)] transition-colors whitespace-nowrap"
          >
            <FileText size={13} />
            <span>Resume</span>
          </button>

          {mounted && (
            <button
              type="button"
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              aria-label="Toggle color theme"
              className="p-2 rounded-full text-[var(--text-1)] hover:text-[var(--text-0)] hover:bg-[var(--bg-1)] transition-colors"
            >
              {resolvedTheme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
