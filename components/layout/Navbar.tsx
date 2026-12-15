"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { Sun, Moon, Search, Menu, X, Terminal } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { personalInfo } from "@/data/resumeData";
import { useMounted, useReducedMotionSafe } from "@/lib/hooks";
import { ScrollPipeline } from "./ScrollPipeline";
import { cn } from "@/lib/utils";

interface NavbarProps {
  onOpenResume: () => void;
  onOpenAtsScore: () => void;
  onOpenCommandPalette: () => void;
}

const NAV_LINKS = [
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
    const elements = sections
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          setActiveSection(id === "what-i-build" ? "overview" : id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));

    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const ringRadius = 9;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const atsProgress = 0.94;
  const strokeDashoffset = ringCircumference * (1 - atsProgress);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[var(--bg-base)]/85 backdrop-blur-xl border-b border-[var(--border-subtle)] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-14 flex items-center justify-between gap-3">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group shrink-0"
          aria-label="Aneesh Kashyap home"
        >
          <div className="w-8 h-8 rounded-lg bg-[var(--bg-surface)] border border-[#22D3EE]/50 flex items-center justify-center font-mono font-bold text-xs text-[#22D3EE] shadow-[0_0_16px_-6px_rgba(34,211,238,0.6)] group-hover:border-[#22D3EE] transition-colors">
            AK_
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-mono font-bold text-xs sm:text-sm tracking-tight text-[var(--text-primary)]">
              ANEESH KASHYAP
            </span>
            <span className="hidden xl:flex items-center gap-1.5 text-[10px] font-mono text-[var(--text-muted)] mt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
              SWE CANDIDATE &amp; DATA ANALYST
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links with Scroll-Spy Active Underline */}
        <nav
          aria-label="Primary sections"
          className="hidden lg:flex items-center gap-1 px-1.5 py-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <Link
                key={link.id}
                href={link.href}
                className={cn(
                  "relative px-2.5 py-1.5 font-mono text-[11px] rounded-lg transition-colors whitespace-nowrap",
                  isActive
                    ? "text-[#22D3EE] font-semibold"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                )}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 32 }
                    }
                    className="absolute left-2 right-2 -bottom-0.5 h-[2px] rounded-full bg-[#22D3EE]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Command Palette Trigger */}
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[#22D3EE]/50 text-[var(--text-muted)] hover:text-[var(--text-primary)] font-mono text-[11px] transition-colors"
            aria-label="Open command palette"
            title="Command Palette (Ctrl/Cmd + K)"
          >
            <Search size={13} className="text-[#22D3EE]" />
            <span className="hidden md:inline">Search</span>
            <kbd className="px-1.5 py-0.5 text-[10px] rounded bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
              ⌘K
            </kbd>
          </button>

          {/* Socials */}
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="hidden md:inline-flex p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[#22D3EE]/40 transition-colors"
          >
            <GithubIcon size={15} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="hidden md:inline-flex p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[#22D3EE]/40 transition-colors"
          >
            <LinkedinIcon size={15} />
          </a>

          {/* Resume / ATS 94% Progress Ring Button */}
          <button
            type="button"
            onClick={onOpenAtsScore}
            className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1 rounded-lg border border-[#34D399]/35 bg-[#34D399]/10 hover:bg-[#34D399]/20 text-[#34D399] font-mono text-[11px] font-semibold transition-colors tabular-nums"
            title="Inspect ATS Diagnostic (94%) & Resume"
          >
            <svg width="22" height="22" viewBox="0 0 22 22" className="-rotate-90 shrink-0" aria-hidden="true">
              <circle
                cx="11"
                cy="11"
                r={ringRadius}
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.2"
                strokeWidth="2.2"
              />
              <motion.circle
                cx="11"
                cy="11"
                r={ringRadius}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                initial={{ strokeDashoffset: reducedMotion ? strokeDashoffset : ringCircumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: reducedMotion ? 0 : 0.9, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>
            <span>Resume / ATS 94%</span>
          </button>

          {/* Theme Toggle */}
          {mounted && (
            <button
              type="button"
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              aria-label="Toggle color theme"
              className="p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[#FBBF24] hover:border-[#FBBF24]/40 transition-colors"
            >
              {resolvedTheme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          )}

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label={drawerOpen ? "Close navigation drawer" : "Open navigation drawer"}
            aria-expanded={drawerOpen}
            className="lg:hidden p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
          >
            {drawerOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Scroll Pipeline Bar */}
      <ScrollPipeline activeSection={activeSection} progress={scrollProgress} />

      {/* Mobile Bottom Sheet / Drawer */}
      {drawerOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[5.25rem] bottom-0 z-50 bg-black/65 backdrop-blur-sm">
          <div className="mx-3 mt-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 shadow-2xl space-y-3">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
              <span className="font-mono text-xs text-[#22D3EE] flex items-center gap-1.5">
                <Terminal size={13} />
                navigation.menu
              </span>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenCommandPalette();
                }}
                className="px-2.5 py-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] font-mono text-[11px] text-[var(--text-muted)] flex items-center gap-1.5"
              >
                <Search size={12} />
                <span>⌘K Search</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.id}
                  href={link.href}
                  onClick={() => setDrawerOpen(false)}
                  className={cn(
                    "px-3 py-2 rounded-xl border font-mono text-xs transition-colors",
                    activeSection === link.id
                      ? "bg-[#22D3EE]/15 text-[#22D3EE] border-[#22D3EE]/40 font-semibold"
                      : "bg-[var(--bg-inset)] text-[var(--text-secondary)] border-[var(--border-subtle)]"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[var(--border-subtle)]">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenAtsScore();
                }}
                className="px-3 py-2 rounded-xl bg-[#34D399]/15 border border-[#34D399]/35 text-[#34D399] font-mono text-xs font-semibold"
              >
                ATS Score: 94%
              </button>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenResume();
                }}
                className="px-3 py-2 rounded-xl bg-[#22D3EE]/15 border border-[#22D3EE]/35 text-[#22D3EE] font-mono text-xs font-semibold"
              >
                Open Resume
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
