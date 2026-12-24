"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { SPRING } from "@/lib/motion";
import { useMounted, useReducedMotionSafe } from "@/lib/hooks";

type CursorMode = "default" | "run" | "open" | "chart" | "drag" | "text";

interface RippleBurst {
  id: number;
  x: number;
  y: number;
}

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

function subscribeFinePointer(cb: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const mql = window.matchMedia(FINE_POINTER_QUERY);
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

function getFinePointerSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

export function DataCursor() {
  const mounted = useMounted();
  const reducedMotion = useReducedMotionSafe();
  const finePointer = useSyncExternalStore(subscribeFinePointer, getFinePointerSnapshot, () => false);
  const enabled = mounted && !reducedMotion && finePointer;

  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [chartValue, setChartValue] = useState<string>("");
  const [ripples, setRipples] = useState<RippleBurst[]>([]);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const dotX = useSpring(rawX, SPRING.cursorDot);
  const dotY = useSpring(rawY, SPRING.cursorDot);
  const ringX = useSpring(rawX, SPRING.cursorRing);
  const ringY = useSpring(rawY, SPRING.cursorRing);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove("workstation-cursor-active");
      return;
    }

    document.body.classList.add("workstation-cursor-active");

    const detectContext = (target: HTMLElement | null) => {
      if (!target) {
        setMode("default");
        setChartValue("");
        return;
      }

      const textInput = target.closest(
        'input:not([type="range"]):not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"]'
      );
      if (textInput) {
        setMode("text");
        setChartValue("");
        return;
      }

      const dragEl = target.closest('[data-cursor="drag"], input[type="range"]');
      if (dragEl) {
        setMode("drag");
        setChartValue("");
        return;
      }

      const chartEl = target.closest('[data-cursor="chart"], .recharts-wrapper') as HTMLElement | null;
      if (chartEl) {
        setMode("chart");
        setChartValue(chartEl.getAttribute("data-cursor-value") ?? "");
        return;
      }

      const projectOrInspect = target.closest('[data-cursor="project"], [data-cursor="inspect"], a');
      if (projectOrInspect) {
        setMode("open");
        setChartValue("");
        return;
      }

      const runBtn = target.closest('button, select, [role="button"]');
      if (runBtn) {
        setMode("run");
        setChartValue("");
        return;
      }

      setMode("default");
      setChartValue("");
    };

    const handleMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);
      detectContext(e.target as HTMLElement | null);
    };

    const handleLeave = () => setVisible(false);

    const handleDown = (e: MouseEvent) => {
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 550);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    window.addEventListener("mousedown", handleDown);

    return () => {
      document.body.classList.remove("workstation-cursor-active");
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("mousedown", handleDown);
    };
  }, [enabled, rawX, rawY]);

  // Never obscure text inputs with a custom cursor
  if (!enabled || !visible || mode === "text") return null;

  const badgeLabel =
    mode === "run"
      ? "[ run ]"
      : mode === "open"
      ? "[ open ]"
      : mode === "drag"
      ? "[ drag ]"
      : mode === "chart"
      ? chartValue || "[ snap ]"
      : null;

  const ringSize = mode === "chart" || mode === "open" ? 40 : mode === "run" || mode === "drag" ? 34 : 26;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[9999] select-none overflow-hidden"
    >
      {/* Full-length faint crosshair guides over grid */}
      {mode === "default" && (
        <>
          <motion.div
            style={{ y: dotY }}
            className="fixed left-0 right-0 top-0 h-[1px] bg-[#00F5A0]/12"
          />
          <motion.div
            style={{ x: dotX }}
            className="fixed top-0 bottom-0 left-0 w-[1px] bg-[#00F5A0]/12"
          />
        </>
      )}

      {/* Chart hover vertical crosshair */}
      {mode === "chart" && (
        <motion.div
          style={{ x: dotX }}
          className="fixed top-0 bottom-0 left-0 w-[1px] bg-[#38BDF8]/40"
        />
      )}

      {/* Data-point click ping ripple (green -> deep green -> blue) */}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <React.Fragment key={ripple.id}>
            {[
              { delay: 0, color: "#00F5A0", maxScale: 1.9 },
              { delay: 0.06, color: "#10B981", maxScale: 2.5 },
              { delay: 0.12, color: "#38BDF8", maxScale: 3.1 },
            ].map((ring, idx) => (
              <motion.span
                key={`${ripple.id}-${idx}`}
                initial={{ opacity: 0.75, scale: 0.25 }}
                animate={{ opacity: 0, scale: ring.maxScale }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, delay: ring.delay, ease: "easeOut" }}
                style={{
                  left: ripple.x - 14,
                  top: ripple.y - 14,
                  borderColor: ring.color,
                }}
                className="fixed w-7 h-7 rounded-full border"
              />
            ))}
          </React.Fragment>
        ))}
      </AnimatePresence>

      {/* Blue trailing spring ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          width: ringSize,
          height: ringSize,
          marginLeft: -ringSize / 2,
          marginTop: -ringSize / 2,
        }}
        className={`fixed top-0 left-0 rounded-full border flex items-center justify-center transition-[width,height,margin,border-color,background-color] duration-150 ${
          mode === "run"
            ? "border-[#00F5A0] bg-[#00F5A0]/12"
            : mode === "open"
            ? "border-[#38BDF8] bg-[#38BDF8]/12"
            : mode === "chart"
            ? "border-[#00F5A0] bg-[#38BDF8]/15"
            : mode === "drag"
            ? "border-[#38BDF8] bg-[#2563EB]/18"
            : "border-[#38BDF8]/80"
        }`}
      >
        {(mode === "chart" || mode === "open") && <Plus size={12} className="text-[#00F5A0]" />}
      </motion.div>

      {/* Center 6px green dot */}
      <motion.div
        style={{ x: dotX, y: dotY }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2"
      >
        <span className="block w-1.5 h-1.5 rounded-full bg-[#00F5A0] shadow-[0_0_8px_rgba(0,245,160,0.9)]" />
      </motion.div>

      {/* Context Label */}
      {badgeLabel && (
        <motion.div
          style={{ x: ringX, y: ringY }}
          className="fixed top-0 left-0 translate-x-6 translate-y-4"
        >
          <span className="px-2 py-0.5 rounded bg-[var(--bg-0)]/95 border border-[var(--border-strong)] font-mono text-[9px] font-bold tracking-wider text-[var(--green)] whitespace-nowrap shadow-lg">
            {badgeLabel}
          </span>
        </motion.div>
      )}
    </div>
  );
}
