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
  cyan: "text-[#38BDF8] bg-[#38BDF8]/10 border-[#38BDF8]/30",
  emerald: "text-[#00F5A0] bg-[#00F5A0]/10 border-[#00F5A0]/30",
  amber: "text-[#10B981] bg-[#10B981]/10 border-[#10B981]/30",
  violet: "text-[#38BDF8] bg-[#2563EB]/15 border-[#2563EB]/35",
  rose: "text-[#38BDF8] bg-[#38BDF8]/10 border-[#38BDF8]/30",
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
        "rounded-xl border border-[var(--border)] bg-[var(--surface)] backdrop-blur-xl shadow-xl overflow-hidden transition-colors",
        className
      )}
    >
      {(title || status || rightSlot) && (
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-1)]/90">
          <div className="flex items-center gap-2.5 min-w-0">
            {showTrafficLights && (
              <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#38BDF8]/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#00F5A0]/85" />
              </div>
            )}
            {title && (
              <span className="font-mono text-xs text-[var(--text-2)] truncate">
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
            className="hidden sm:flex flex-col select-none px-3 py-4 border-r border-[var(--border)] bg-[var(--bg-1)]/50 font-mono text-[10px] leading-6 text-[var(--text-2)]/70 tabular-nums"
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
