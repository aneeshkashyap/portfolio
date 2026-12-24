"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useReducedMotionSafe } from "@/lib/hooks";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "command" | "terminal" | "chip";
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
  const [flashed, setFlashed] = useState(false);

  const normalizedVariant =
    variant === "terminal" ? "command" : variant === "chip" ? "secondary" : variant;

  // Magnetic pull within ~60px proximity on desktop fine-pointer devices
  useEffect(() => {
    if (!magnetic || reducedMotion || disabled || loading) return;
    if (typeof window === "undefined" || !window.matchMedia("(pointer: fine)").matches) return;

    const handleGlobalMove = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const distX = Math.max(0, Math.abs(dx) - rect.width / 2);
      const distY = Math.max(0, Math.abs(dy) - rect.height / 2);
      const edgeDist = Math.hypot(distX, distY);

      if (edgeDist <= 60) {
        const pull = 1 - edgeDist / 60;
        const maxPull = 7;
        const norm = Math.hypot(dx, dy) || 1;
        setOffset({
          x: (dx / norm) * maxPull * pull,
          y: (dy / norm) * maxPull * pull,
        });
      } else {
        setOffset((prev) => (prev.x === 0 && prev.y === 0 ? prev : { x: 0, y: 0 }));
      }
    };

    window.addEventListener("mousemove", handleGlobalMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleGlobalMove);
  }, [magnetic, reducedMotion, disabled, loading]);

  const triggerPressFlash = () => {
    if (reducedMotion) return;
    setFlashed(true);
    window.setTimeout(() => setFlashed(false), 180);
  };

  const variantClasses = {
    primary:
      "relative overflow-hidden bg-[var(--accent)] text-[var(--on-accent)] font-mono font-bold border border-transparent hover:brightness-105",
    secondary: cn(
      "relative overflow-hidden font-mono text-[var(--text-0)] bg-[var(--bg-1)] border transition-colors",
      active
        ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-semibold"
        : "border-[var(--border)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-2)]"
    ),
    ghost:
      "relative font-mono text-[var(--text-1)] hover:text-[var(--text-0)] bg-transparent border border-transparent px-1.5 py-1",
    command:
      "relative overflow-hidden bg-[var(--bg-1)] text-[var(--accent)] font-mono border border-[var(--border)] hover:border-[var(--accent-border)]",
  }[normalizedVariant];

  const innerContent = (
    <>
      {normalizedVariant === "primary" && !reducedMotion && (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-y-0 -left-full w-1/2 bg-gradient-to-r from-transparent via-white/45 to-transparent skew-x-[-20deg] transition-transform duration-500",
            hovered ? "translate-x-[360%]" : "translate-x-0"
          )}
        />
      )}

      {flashed && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[var(--accent)]/20 rounded-[inherit]"
        />
      )}

      {loading && <Loader2 size={14} className="animate-spin shrink-0" />}

      {normalizedVariant === "command" && !loading && (
        <span className="text-[var(--blue)] select-none font-bold">$</span>
      )}

      <span className="relative z-10 inline-flex items-center gap-1.5">{children}</span>

      {normalizedVariant === "command" && !loading && (
        <span
          aria-hidden="true"
          className={cn(
            "inline-block w-1.5 h-3.5 bg-[var(--green)] ml-0.5 transition-opacity",
            hovered ? "animate-pulse opacity-100" : "opacity-35"
          )}
        />
      )}

      {normalizedVariant === "primary" && showArrow && !loading && (
        <ArrowRight
          size={14}
          className={cn(
            "relative z-10 transition-transform duration-200",
            hovered && !reducedMotion ? "translate-x-1" : "translate-x-0"
          )}
        />
      )}

      {normalizedVariant === "ghost" && (
        <span
          aria-hidden="true"
          className={cn(
            "absolute left-1.5 right-1.5 bottom-0 h-[2px] rounded-full bg-[var(--green)] origin-left transition-transform duration-200",
            hovered ? "scale-x-100" : "scale-x-0"
          )}
        />
      )}

      {kbdHint && (
        <kbd
          className={cn(
            "ml-1 px-1.5 py-0.5 text-[10px] rounded border border-[var(--border)] bg-[var(--bg-0)] text-[var(--text-2)] transition-opacity",
            hovered ? "opacity-100" : "opacity-75"
          )}
        >
          {kbdHint}
        </kbd>
      )}
    </>
  );

  const sharedClassName = cn(
    "inline-flex items-center justify-center select-none whitespace-nowrap transition-all duration-150 active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-[var(--blue)] focus-visible:outline-offset-2",
    normalizedVariant !== "ghost" && SIZE_CLASSES[size],
    variantClasses,
    className
  );

  return (
    <motion.span
      ref={containerRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      animate={reducedMotion ? undefined : { x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 360, damping: 24 }}
      className="inline-flex"
    >
      {href ? (
        href.startsWith("/") && !target ? (
          <Link
            href={href}
            onMouseDown={triggerPressFlash}
            className={sharedClassName}
            aria-label={rest["aria-label"]}
            title={rest.title}
          >
            {innerContent}
          </Link>
        ) : (
          <a
            href={href}
            target={target}
            rel={rel}
            onMouseDown={triggerPressFlash}
            className={sharedClassName}
            aria-label={rest["aria-label"]}
            title={rest.title}
          >
            {innerContent}
          </a>
        )
      ) : (
        <button
          type={type}
          disabled={disabled || loading}
          onMouseDown={triggerPressFlash}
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
