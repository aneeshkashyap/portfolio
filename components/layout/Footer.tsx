"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp, GitBranch, MapPin, Clock } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { personalInfo } from "@/data/resumeData";
import { useMounted } from "@/lib/hooks";

export function Footer() {
  const mounted = useMounted();
  const [istTime, setIstTime] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      setIstTime(`${formatted} IST`);
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <footer className="relative z-10 w-full border-t border-[var(--border-subtle)] bg-[var(--bg-inset)]/95 backdrop-blur-md font-mono text-[11px] text-[var(--text-muted)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-3 flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Left VS Code Status-Bar Items */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-1.5">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#22D3EE]/15 text-[#22D3EE] border border-[#22D3EE]/30 font-semibold">
            <GitBranch size={11} />
            main
          </span>
          <span className="inline-flex items-center gap-1 text-[var(--text-secondary)]">
            <MapPin size={11} className="text-[#34D399]" />
            {personalInfo.location}
          </span>
          <span className="text-[var(--border-strong)]">|</span>
          <span>UTF-8</span>
          <span className="text-[var(--border-strong)]">|</span>
          <span className="inline-flex items-center gap-1.5 text-[#34D399]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
            deployed on Vercel
          </span>
        </div>

        {/* Right Identity, Live Clock & Quick Links */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {mounted && istTime && (
            <span className="inline-flex items-center gap-1 tabular-nums text-[var(--text-secondary)]">
              <Clock size={11} className="text-[#22D3EE]" />
              {istTime}
            </span>
          )}
          <span className="hidden sm:inline text-[var(--border-strong)]">|</span>
          <span className="font-semibold text-[var(--text-primary)]">ANEESH KASHYAP K S</span>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="p-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:text-[#22D3EE] hover:border-[#22D3EE]/40 transition-colors"
          >
            <GithubIcon size={13} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="p-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:text-[#22D3EE] hover:border-[#22D3EE]/40 transition-colors"
          >
            <LinkedinIcon size={13} />
          </a>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll to top"
            className="p-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:text-[#22D3EE] hover:border-[#22D3EE]/40 transition-colors"
          >
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
