"use client";

import React from "react";
import { cn } from "@/lib/utils";

export type PipelineStageId = "ingest" | "clean" | "analyze" | "visualize" | "deploy";

const STAGES: Array<{ id: PipelineStageId; label: string; targetId: string }> = [
  { id: "ingest", label: "INGEST", targetId: "overview" },
  { id: "clean", label: "CLEAN", targetId: "projects" },
  { id: "analyze", label: "ANALYZE", targetId: "playground" },
  { id: "visualize", label: "VISUALIZE", targetId: "skills" },
  { id: "deploy", label: "DEPLOY", targetId: "experience" },
];

const SECTION_TO_STAGE_INDEX: Record<string, number> = {
  overview: 0,
  "what-i-build": 0,
  projects: 1,
  playground: 2,
  skills: 3,
  certificates: 3,
  experience: 4,
  contact: 4,
};

interface ScrollPipelineProps {
  activeSection: string;
  progress: number;
}

export function ScrollPipeline({ activeSection, progress }: ScrollPipelineProps) {
  const activeStageIdx = SECTION_TO_STAGE_INDEX[activeSection] ?? 0;

  return (
    <div className="w-full border-t border-[var(--border-subtle)]/70 bg-[var(--bg-inset)]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-6 flex items-center justify-between gap-2 relative">
        <div className="flex items-center gap-1.5 sm:gap-3 overflow-x-auto no-scrollbar">
          <span className="font-mono text-[9px] text-[var(--text-muted)] hidden sm:inline">
            PIPELINE:
          </span>
          {STAGES.map((stage, idx) => {
            const isComplete = idx < activeStageIdx;
            const isCurrent = idx === activeStageIdx;
            return (
              <React.Fragment key={stage.id}>
                <a
                  href={`#${stage.targetId}`}
                  className={cn(
                    "font-mono text-[9px] sm:text-[10px] tracking-wider inline-flex items-center gap-1 transition-colors whitespace-nowrap",
                    isCurrent
                      ? "text-[#22D3EE] font-bold"
                      : isComplete
                      ? "text-[#34D399]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  )}
                >
                  <span
                    className={cn(
                      "w-1.5 h-1.5 rounded-full inline-block",
                      isCurrent
                        ? "bg-[#22D3EE]"
                        : isComplete
                        ? "bg-[#34D399]"
                        : "bg-[var(--border-strong)]"
                    )}
                  />
                  {stage.label}
                </a>
                {idx < STAGES.length - 1 && (
                  <span aria-hidden="true" className="text-[10px] text-[var(--text-muted)]/50 font-mono">
                    →
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </div>

        <span className="font-mono text-[9px] text-[var(--text-muted)] tabular-nums shrink-0">
          {Math.round(progress * 100)}%
        </span>
      </div>

      {/* Hairline progress bar */}
      <div className="h-[2px] w-full bg-[var(--border-subtle)]/60">
        <div
          className="h-full bg-gradient-to-r from-[#22D3EE] via-[#34D399] to-[#A78BFA] transition-[width] duration-150 ease-out"
          style={{ width: `${Math.round(progress * 100)}%` }}
        />
      </div>
    </div>
  );
}
