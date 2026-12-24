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
}

const STATUS_STYLE: Record<NonNullable<PanelProps["statusTone"]>, string> = {
  cyan: "text-[var(--blue)] bg-[var(--blue)]/10 border-[var(--blue)]/30",
  emerald: "text-[var(--green)] bg-[var(--green)]/10 border-[var(--green)]/30",
  amber: "text-[var(--green-deep)] bg-[var(--green-deep)]/10 border-[var(--green-deep)]/30",
  violet: "text-[var(--blue)] bg-[var(--blue-deep)]/12 border-[var(--blue-deep)]/35",
  rose: "text-[var(--blue)] bg-[var(--blue)]/10 border-[var(--blue)]/30",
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
