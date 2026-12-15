"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useReducedMotionSafe } from "@/lib/hooks";

export type ButtonVariant = "primary" | "ghost" | "terminal" | "chip";
export type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  active?: boolean;
  kbdHint?: string;
  showArrow?: boolean;
  magnetic?: boolean;
  href?: string;
  target?: string;
  rel?: string;
  asAnchor?: boolean;
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs gap-1.5 rounded-lg",
  md: "px-4 py-2.5 text-xs sm:text-sm gap-2 rounded-xl",
  lg: "px-5 py-3 text-xs sm:text-sm gap-2 rounded-xl",
};

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  active = false,
  kbdHint,
  showArrow = false,
  magnetic = true,
  href,
  target,
  rel,
  className,
  children,
  disabled,
  onClick,
  type = "button",
  ...rest
}: ButtonProps) {
  const reducedMotion = useReducedMotionSafe();
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    if (!magnetic || reducedMotion || disabled || loading) return;
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setOffset({
      x: Math.max(-8, Math.min(8, relX * 6)),
      y: Math.max(-8, Math.min(8, relY * 5)),
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setOffset({ x: 0, y: 0 });
  };

  const variantClasses = {
    primary:
      "relative overflow-hidden bg-[#22D3EE] text-[#0A0E14] font-mono font-bold border border-[#22D3EE] hover:bg-[#38bdf8] shadow-[0_0_24px_-6px_rgba(34,211,238,0.55)]",
    ghost:
      "relative overflow-hidden bg-[var(--bg-surface)] text-[var(--text-primary)] font-mono border border-[var(--border-subtle)] hover:border-[#22D3EE]/50 hover:bg-gradient-to-r hover:from-[#22D3EE]/10 hover:to-[#34D399]/10",
    terminal:
      "relative overflow-hidden bg-[var(--bg-inset)] text-[#34D399] font-mono border border-[#1C2433] hover:border-[#34D399]/60 shadow-inner",
    chip: cn(
      "relative font-mono border transition-colors",
      active
        ? "bg-[#22D3EE]/15 text-[#22D3EE] border-[#22D3EE]/50 font-semibold"
        : "bg-[var(--bg-surface)] text-[var(--text-muted)] border-[var(--border-subtle)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]"
    ),
  }[variant];

  const innerContent = (
    <>
      {variant === "primary" && !reducedMotion && (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-y-0 -left-full w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-20deg] transition-transform duration-500",
            hovered ? "translate-x-[360%]" : "translate-x-0"
          )}
        />
      )}

      {loading && <Loader2 size={14} className="animate-spin shrink-0" />}

      {variant === "terminal" && !loading && (
        <span className="text-[#22D3EE] select-none font-bold">$</span>
      )}

      <span className="relative z-10 inline-flex items-center gap-1.5">{children}</span>

      {variant === "terminal" && !loading && (
        <span
          aria-hidden="true"
          className={cn(
            "inline-block w-1.5 h-3.5 bg-[#34D399] ml-0.5 transition-opacity",
            hovered ? "animate-pulse opacity-100" : "opacity-40"
          )}
        />
      )}

      {variant === "primary" && showArrow && !loading && (
        <ArrowRight
          size={14}
          className={cn(
            "relative z-10 transition-transform duration-200",
            hovered && !reducedMotion ? "translate-x-1" : "translate-x-0"
          )}
        />
      )}

      {variant === "ghost" && kbdHint && (
        <kbd
          className={cn(
            "ml-1 px-1.5 py-0.5 text-[10px] rounded border border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-muted)] transition-opacity",
            hovered ? "opacity-100" : "opacity-65"
          )}
        >
          {kbdHint}
        </kbd>
      )}
    </>
  );

  const sharedClassName = cn(
    "inline-flex items-center justify-center select-none whitespace-nowrap transition-all duration-150 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-[#22D3EE] focus-visible:outline-offset-2",
    SIZE_CLASSES[size],
    variantClasses,
    className
  );

  return (
    <motion.span
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      animate={reducedMotion ? undefined : { x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 350, damping: 24 }}
      className="inline-flex"
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          className={sharedClassName}
          aria-label={rest["aria-label"]}
          title={rest.title}
        >
          {innerContent}
        </a>
      ) : (
        <button
          type={type}
          disabled={disabled || loading}
          onClick={onClick}
          className={sharedClassName}
          {...rest}
        >
          {innerContent}
        </button>
      )}
    </motion.span>
  );
}
