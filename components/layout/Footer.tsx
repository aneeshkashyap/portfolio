"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { personalInfo } from "@/data/resumeData";

export function Footer() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  const radius = 14;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - scrollProgress);

  return (
    <footer className="relative z-10 w-full border-t border-[var(--border)] bg-[var(--bg-0)]/90 backdrop-blur-md font-mono text-xs text-[var(--text-2)] pb-12">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:pl-8 xl:pr-16 2xl:pl-10 2xl:pr-20 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Identity: Name, Role, College */}
        <div className="text-center sm:text-left space-y-1">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span className="font-bold text-[var(--text-0)]">
              {personalInfo.name}
            </span>
            <span className="text-[var(--green)]">·</span>
            <span className="text-[var(--cyan)]">
              Software Engineering Candidate &amp; Data Analyst
            </span>
          </div>
          <p className="text-[11px] text-[var(--text-2)]">
            SVCE Chennai · B.E. CSE (2024–2028) · {personalInfo.location} ·{" "}
            <span className="text-[var(--green)]">build: passing ✓ · deployed on Vercel</span>
          </p>
        </div>

        {/* Social Links + Progress-Ring Back to Top */}
        <div className="flex items-center gap-3">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="p-2 rounded-lg border border-[var(--border)] bg-[var(--bg-1)] text-[var(--text-1)] hover:text-[var(--green)] hover:border-[var(--green)]/40 transition-colors"
          >
            <GithubIcon size={14} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="p-2 rounded-lg border border-[var(--border)] bg-[var(--bg-1)] text-[var(--text-1)] hover:text-[var(--blue)] hover:border-[var(--blue)]/40 transition-colors"
          >
            <LinkedinIcon size={14} />
          </a>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="group inline-flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-1)] hover:border-[var(--green)]/50 text-[var(--text-1)] hover:text-[var(--green)] transition-colors"
          >
            <span className="relative w-8 h-8 flex items-center justify-center">
              <svg className="w-8 h-8 -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
                <circle
                  cx="18"
                  cy="18"
                  r={radius}
                  fill="none"
                  stroke="var(--bg-2)"
                  strokeWidth="2.5"
                />
                <circle
                  cx="18"
                  cy="18"
                  r={radius}
                  fill="none"
                  stroke="url(#footerTopGrad)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                />
                <defs>
                  <linearGradient id="footerTopGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="var(--accent)" />
                    <stop offset="100%" stopColor="var(--accent)" />
                  </linearGradient>
                </defs>
              </svg>
              <ArrowUp
                size={13}
                className="absolute transition-transform group-hover:-translate-y-0.5"
              />
            </span>
            <span className="text-[11px] font-semibold">Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
