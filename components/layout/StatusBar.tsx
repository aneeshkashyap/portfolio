"use client";

import React, { useEffect, useState } from "react";
import { MapPin, Clock, Terminal } from "lucide-react";
import { personalInfo } from "@/data/resumeData";
import { useMounted } from "@/lib/hooks";

interface StatusBarProps {
  activeSection: string;
}

export function StatusBar({ activeSection }: StatusBarProps) {
  const mounted = useMounted();
  const [istTime, setIstTime] = useState("");

  useEffect(() => {
    const update = () => {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      setIstTime(`${formatted} IST`);
    };
    update();
    const timer = window.setInterval(update, 30000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      aria-label="Workstation status bar"
      className="fixed bottom-0 left-0 right-0 z-40 h-7 border-t border-[var(--border)] bg-[var(--bg-0)]/95 backdrop-blur-md font-mono text-[10px] sm:text-[11px] text-[var(--text-1)]"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-10 h-full flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="inline-flex items-center gap-1.5 text-[var(--green)] font-semibold whitespace-nowrap">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--green)] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--green)]" />
            </span>
            Available for internships
          </span>

          <span className="hidden sm:inline-flex items-center gap-1 text-[var(--text-1)]">
            <MapPin size={10} className="text-[var(--cyan)]" />
            {personalInfo.location}
          </span>

          {mounted && istTime && (
            <span className="hidden md:inline-flex items-center gap-1 tabular-nums text-[var(--text-2)]">
              <Clock size={10} className="text-[var(--blue)]" />
              {istTime}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden sm:inline text-[var(--text-2)]">
            Next.js · TypeScript
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[var(--bg-2)] text-[var(--cyan)] border border-[var(--border)]">
            <Terminal size={10} />
            #{activeSection}
          </span>
        </div>
      </div>
    </div>
  );
}
