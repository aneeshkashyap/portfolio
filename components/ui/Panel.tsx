import React from "react";
import { cn } from "@/lib/utils";

interface PanelProps {
  children: React.ReactNode;
  title?: string;
  status?: string;
  statusTone?: "cyan" | "emerald" | "amber" | "violet" | "rose";
  rightSlot?: React.ReactNode;
  lineNumbers?: number;
  className?: string;
  bodyClassName?: string;
  showTrafficLights?: boolean;
}

const STATUS_STYLE: Record<NonNullable<PanelProps["statusTone"]>, string> = {
  cyan: "text-[#22D3EE] bg-[#22D3EE]/10 border-[#22D3EE]/30",
  emerald: "text-[#34D399] bg-[#34D399]/10 border-[#34D399]/30",
  amber: "text-[#FBBF24] bg-[#FBBF24]/10 border-[#FBBF24]/30",
  violet: "text-[#A78BFA] bg-[#A78BFA]/10 border-[#A78BFA]/30",
  rose: "text-[#FB7185] bg-[#FB7185]/10 border-[#FB7185]/30",
};

export function Panel({
  children,
  title,
  status,
  statusTone = "emerald",
  rightSlot,
  lineNumbers,
  className,
  bodyClassName,
  showTrafficLights = true,
}: PanelProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-xl shadow-xl overflow-hidden transition-colors",
        className
      )}
    >
      {(title || status || rightSlot) && (
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-[var(--border-subtle)] bg-[var(--bg-inset)]/90">
          <div className="flex items-center gap-2.5 min-w-0">
            {showTrafficLights && (
              <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FB7185]/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FBBF24]/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#34D399]/80" />
              </div>
            )}
            {title && (
              <span className="font-mono text-xs text-[var(--text-muted)] truncate">
                {title}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {status && (
              <span
                className={cn(
                  "px-2 py-0.5 rounded-md border font-mono text-[10px] font-semibold tracking-wide",
                  STATUS_STYLE[statusTone]
                )}
              >
                {status}
              </span>
            )}
            {rightSlot}
          </div>
        </div>
      )}

      {lineNumbers ? (
        <div className={cn("flex", bodyClassName)}>
          <div
            aria-hidden="true"
            className="hidden sm:flex flex-col select-none px-3 py-4 border-r border-[var(--border-subtle)] bg-[var(--bg-inset)]/50 font-mono text-[10px] leading-6 text-[var(--text-muted)]/60 tabular-nums"
          >
            {Array.from({ length: lineNumbers }, (_, idx) => (
              <span key={idx}>{String(idx + 1).padStart(2, "0")}</span>
            ))}
          </div>
          <div className="flex-1 min-w-0">{children}</div>
        </div>
      ) : (
        <div className={bodyClassName}>{children}</div>
      )}
    </div>
  );
}
