"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { SPRING } from "@/lib/motion";
import { useMounted, useReducedMotionSafe } from "@/lib/hooks";

type CursorMode = "default" | "click" | "chart" | "view" | "text" | "drag" | "inspect";

interface RippleBurst {
  id: number;
  x: number;
  y: number;
}

const FINE_POINTER_QUERY = "(pointer: fine)";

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

      const inspectEl = target.closest('[data-cursor="inspect"]');
      if (inspectEl) {
        setMode("inspect");
        setChartValue("");
        return;
      }

      const interactiveEl = target.closest('a, button, select, [role="button"]');
      if (interactiveEl) {
        setMode("click");
        setChartValue("");
        return;
      }

      const projectEl = target.closest('[data-cursor="project"]');
      if (projectEl) {
        setMode("view");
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

  if (!enabled || !visible) return null;

  const badgeLabel =
    mode === "click"
      ? "CLICK"
      : mode === "view"
      ? "VIEW"
      : mode === "inspect"
      ? "INSPECT"
      : mode === "drag"
      ? "DRAG"
      : mode === "chart"
      ? chartValue || "POINT"
      : null;

  const ringSize =
    mode === "view" || mode === "chart"
      ? 42
      : mode === "click" || mode === "inspect" || mode === "drag"
      ? 36
      : 28;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[9999] select-none overflow-hidden"
    >
      {/* Full-length faint crosshair guides over page background/grid */}
      {mode === "default" && (
        <>
          <motion.div
            style={{ y: dotY }}
            className="fixed left-0 right-0 top-0 h-[1px] bg-[#10F5A0]/15"
          />
          <motion.div
            style={{ x: dotX }}
            className="fixed top-0 bottom-0 left-0 w-[1px] bg-[#10F5A0]/15"
          />
        </>
      )}

      {/* Grafana-style vertical guide when hovering charts */}
      {mode === "chart" && (
        <motion.div
          style={{ x: dotX }}
          className="fixed top-0 bottom-0 left-0 w-[1px] bg-[#22D3EE]/35"
        />
      )}

      {/* 3-ring expanding ripple (green -> cyan -> blue) on click */}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <React.Fragment key={ripple.id}>
            {[
              { delay: 0, color: "#10F5A0", maxScale: 2.0 },
              { delay: 0.06, color: "#22D3EE", maxScale: 2.6 },
              { delay: 0.12, color: "#3B82F6", maxScale: 3.2 },
            ].map((ring, idx) => (
              <motion.span
                key={`${ripple.id}-${idx}`}
                initial={{ opacity: 0.75, scale: 0.25 }}
                animate={{ opacity: 0, scale: ring.maxScale }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.48, delay: ring.delay, ease: "easeOut" }}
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

      {/* Trailing spring ring (28px blue default, translucent green fill on click) */}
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
          mode === "click"
            ? "border-[#10F5A0] bg-[#10F5A0]/15"
            : mode === "view"
            ? "border-[#22D3EE] bg-[#22D3EE]/12 backdrop-blur-[1px]"
            : mode === "chart"
            ? "border-[#22D3EE] bg-[#3B82F6]/12"
            : mode === "inspect"
            ? "border-[#10F5A0] bg-[#10F5A0]/12"
            : mode === "drag"
            ? "border-[#F5B83D] bg-[#F5B83D]/12"
            : mode === "text"
            ? "border-[#3B82F6]/50 opacity-30"
            : "border-[#3B82F6]/80"
        }`}
      >
        {mode === "view" && <Search size={13} className="text-[#22D3EE]" />}
      </motion.div>

      {/* Center 6px green dot or blinking terminal caret over inputs */}
      <motion.div
        style={{ x: dotX, y: dotY }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2"
      >
        {mode === "text" ? (
          <div className="w-[2px] h-4 bg-[#10F5A0] rounded-full animate-pulse shadow-[0_0_8px_rgba(16,245,160,0.85)]" />
        ) : (
          <span className="block w-1.5 h-1.5 rounded-full bg-[#10F5A0] shadow-[0_0_8px_rgba(16,245,160,0.9)]" />
        )}
      </motion.div>

      {/* Context Label */}
      {badgeLabel && (
        <motion.div
          style={{ x: ringX, y: ringY }}
          className="fixed top-0 left-0 translate-x-6 translate-y-4"
        >
          <span className="px-2 py-0.5 rounded bg-[#050A10]/92 border border-[#10F5A0]/45 font-mono text-[9px] font-bold tracking-wider text-[#10F5A0] whitespace-nowrap shadow-lg">
            {badgeLabel}
          </span>
        </motion.div>
      )}
    </div>
  );
}
