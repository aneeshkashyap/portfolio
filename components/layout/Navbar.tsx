"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { Sun, Moon, Search, Menu, X, Terminal } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { personalInfo } from "@/data/resumeData";
import { useMounted, useReducedMotionSafe } from "@/lib/hooks";
import { ScrollProgress } from "./ScrollProgress";
import { StatusBar } from "./StatusBar";
import { cn } from "@/lib/utils";

interface NavbarProps {
  onOpenResume: () => void;
  onOpenAtsScore: () => void;
  onOpenCommandPalette: () => void;
}

const NAV_TABS = [
  { id: "overview", label: "Overview", href: "#overview" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "playground", label: "Data Lab", href: "#playground" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "certificates", label: "Certificates", href: "#certificates" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export function Navbar({
  onOpenResume,
  onOpenAtsScore,
  onOpenCommandPalette,
}: NavbarProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const reducedMotion = useReducedMotionSafe();
  const [activeSection, setActiveSection] = useState("overview");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const clickLockedRef = useRef<boolean>(false);
  const lockTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const sections = [
      "overview",
      "what-i-build",
      "projects",
      "playground",
      "skills",
      "certificates",
      "experience",
      "contact",
    ];

    const lockBriefly = () => {
      clickLockedRef.current = true;
      if (lockTimerRef.current !== null) {
        window.clearTimeout(lockTimerRef.current);
      }
      lockTimerRef.current = window.setTimeout(() => {
        clickLockedRef.current = false;
      }, 800);
    };

    const updateActiveAndProgress = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(1, Math.max(0, scrollY / docHeight)));
      }

      if (clickLockedRef.current) return;

      // If near the very bottom of the page, always highlight Contact
      if (docHeight > 0 && scrollY >= docHeight - 80) {
        setActiveSection("contact");
        return;
      }

      const triggerLine = Math.max(120, window.innerHeight * 0.3);
      let current = "overview";

      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerLine) {
          current = id === "what-i-build" ? "overview" : id;
        }
      }

      setActiveSection(current);
    };

    const handleHashChange = () => {
      const hashId = window.location.hash.replace("#", "").trim();
      if (NAV_TABS.some((t) => t.id === hashId)) {
        setActiveSection(hashId);
        lockBriefly();
      }
    };

    updateActiveAndProgress();
    window.addEventListener("scroll", updateActiveAndProgress, { passive: true });
    window.addEventListener("resize", updateActiveAndProgress, { passive: true });
    window.addEventListener("hashchange", handleHashChange);

    return () => {
      if (lockTimerRef.current !== null) {
        window.clearTimeout(lockTimerRef.current);
      }
      window.removeEventListener("scroll", updateActiveAndProgress);
      window.removeEventListener("resize", updateActiveAndProgress);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    clickLockedRef.current = true;
    if (lockTimerRef.current !== null) {
      window.clearTimeout(lockTimerRef.current);
    }
    lockTimerRef.current = window.setTimeout(() => {
      clickLockedRef.current = false;
    }, 800);
  };

  const ringRadius = 8.5;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const strokeDashoffset = ringCircumference * (1 - 0.94);

  return (
    <>
      <ScrollProgress progress={scrollProgress} />

      <header className="fixed top-0 inset-x-0 z-40 bg-[var(--bg-0)]/75 backdrop-blur-md transition-colors">
        <div className="w-full px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 min-w-0">
          {/* Brand + Compact Live Status Dot */}
          <div className="flex items-center gap-2.5 shrink-0 min-w-0">
            <Link
              href="/"
              className="flex items-center gap-2.5 group shrink-0"
              aria-label="Aneesh Kashyap home"
            >
              <div className="w-8 h-8 rounded-full border border-[var(--green)]/35 bg-[var(--green)]/12 text-[var(--green)] flex items-center justify-center font-mono font-bold text-xs shrink-0 transition-transform group-hover:scale-105">
                AK
              </div>
              <span className="font-mono font-semibold text-xs sm:text-sm tracking-wide text-[var(--text-0)] whitespace-nowrap">
                ANEESH
              </span>
            </Link>

            <span
              className="relative hidden sm:inline-flex h-2 w-2 shrink-0"
              title="Open to internships"
              aria-label="Open to internships"
            >
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--green)] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--green)]" />
            </span>
          </div>

          {/* Primary Navigation — Segmented Center Dock */}
          <nav
            aria-label="Primary sections"
            className="hidden lg:flex items-center gap-0.5 p-1 rounded-full border border-[var(--border)] bg-[var(--bg-1)]/80 backdrop-blur-md shadow-[var(--elevated-shadow)] min-w-0"
          >
            {NAV_TABS.map((tab) => {
              const isActive = activeSection === tab.id;
              return (
                <Link
                  key={tab.id}
                  href={tab.href}
                  onClick={() => handleNavClick(tab.id)}
                  className={cn(
                    "relative px-3 xl:px-3.5 py-1.5 font-sans text-xs font-medium rounded-full transition-colors whitespace-nowrap text-center",
                    isActive
                      ? "text-[var(--green)] font-semibold"
                      : "text-[var(--text-1)] hover:text-[var(--text-0)]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 32 }
                      }
                      className="absolute inset-0 rounded-full bg-[var(--green)]/14 border border-[var(--green)]/25"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-[var(--border)] text-[var(--text-1)] hover:text-[var(--text-0)] hover:border-[var(--green)]/40 font-mono text-[11px] transition-colors shrink-0"
              aria-label="Open command palette"
              title="Command Palette (Ctrl/Cmd + K)"
            >
              <Search size={13} />
              <span>⌘K</span>
            </button>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="hidden xl:inline-flex p-2 rounded-full text-[var(--text-1)] hover:text-[var(--text-0)] hover:bg-[var(--bg-1)] transition-colors shrink-0"
            >
              <GithubIcon size={15} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="hidden xl:inline-flex p-2 rounded-full text-[var(--text-1)] hover:text-[var(--text-0)] hover:bg-[var(--bg-1)] transition-colors shrink-0"
            >
              <LinkedinIcon size={15} />
            </a>

            {/* Resume · 94% Pill with Mini Gauge */}
            <button
              type="button"
              onClick={onOpenAtsScore}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--green)]/30 bg-[var(--green)]/12 hover:bg-[var(--green)]/20 text-[var(--green)] font-mono text-xs font-medium transition-colors tabular-nums whitespace-nowrap shrink-0"
              title="Inspect Resume & ATS 94% Diagnostic"
            >
              <svg width="14" height="14" viewBox="0 0 22 22" className="-rotate-90 shrink-0" aria-hidden="true">
                <circle
                  cx="11"
                  cy="11"
                  r={ringRadius}
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.22"
                  strokeWidth="2.6"
                />
                <motion.circle
                  cx="11"
                  cy="11"
                  r={ringRadius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  initial={{ strokeDashoffset: reducedMotion ? strokeDashoffset : ringCircumference }}
                  animate={{ strokeDashoffset }}
                  transition={{ duration: reducedMotion ? 0 : 0.9, ease: [0.16, 1, 0.3, 1] }}
                />
              </svg>
              <span>Resume · 94%</span>
            </button>

            {mounted && (
              <button
                type="button"
                onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                aria-label="Toggle color theme"
                className="p-2 rounded-full text-[var(--text-1)] hover:text-[var(--text-0)] hover:bg-[var(--bg-1)] transition-colors shrink-0"
              >
                {resolvedTheme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
              </button>
            )}

            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label={drawerOpen ? "Close navigation drawer" : "Open navigation drawer"}
              aria-expanded={drawerOpen}
              className="lg:hidden p-2 rounded-full border border-[var(--border)] bg-[var(--bg-1)] text-[var(--text-0)] shrink-0"
            >
              {drawerOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {drawerOpen && (
          <div className="lg:hidden fixed inset-x-0 top-[4.25rem] bottom-7 z-50 bg-black/50 backdrop-blur-sm">
            <div className="mx-3 mt-2 rounded-xl border border-[var(--border)] bg-[var(--bg-1)] p-4 shadow-2xl space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2.5">
                <span className="font-mono text-xs text-[var(--green)] font-semibold flex items-center gap-1.5">
                  <Terminal size={13} />
                  Navigation
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenCommandPalette();
                  }}
                  className="px-2.5 py-1 rounded-lg border border-[var(--border)] bg-[var(--bg-0)] font-mono text-[11px] text-[var(--text-1)] flex items-center gap-1.5"
                >
                  <Search size={12} />
                  <span>⌘K</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {NAV_TABS.map((tab) => (
                  <Link
                    key={tab.id}
                    href={tab.href}
                    onClick={() => {
                      handleNavClick(tab.id);
                      setDrawerOpen(false);
                    }}
                    className={cn(
                      "px-3 py-2 rounded-lg border font-mono text-xs transition-colors",
                      activeSection === tab.id
                        ? "bg-[var(--green)]/15 text-[var(--green)] border-[var(--green)]/40 font-semibold"
                        : "bg-[var(--bg-0)] text-[var(--text-1)] border-[var(--border)]"
                    )}
                  >
                    {tab.label}
                  </Link>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[var(--border)]">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenAtsScore();
                  }}
                  className="px-3 py-2 rounded-lg bg-[var(--green)]/15 border border-[var(--green)]/35 text-[var(--green)] font-mono text-xs font-semibold"
                >
                  ATS Score: 94%
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenResume();
                  }}
                  className="px-3 py-2 rounded-lg bg-[var(--blue)]/15 border border-[var(--blue)]/35 text-[var(--blue)] font-mono text-xs font-semibold"
                >
                  Open Resume
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      <StatusBar activeSection={activeSection} />
    </>
  );
}
