"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { SPRING } from "@/lib/motion";
import { useMounted, useReducedMotionSafe } from "@/lib/hooks";

type CursorMode = "default" | "open" | "chart" | "text" | "drag" | "inspect";

interface PingRipple {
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

export function Cursor() {
  const mounted = useMounted();
  const reducedMotion = useReducedMotionSafe();
  const finePointer = useSyncExternalStore(subscribeFinePointer, getFinePointerSnapshot, () => false);
  const enabled = mounted && !reducedMotion && finePointer;

  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [chartValue, setChartValue] = useState<string>("");
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [ripples, setRipples] = useState<PingRipple[]>([]);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const dotX = useSpring(rawX, SPRING.cursorDot);
  const dotY = useSpring(rawY, SPRING.cursorDot);
  const ringX = useSpring(rawX, SPRING.cursorRing);
  const ringY = useSpring(rawY, SPRING.cursorRing);

  const latestCoordsRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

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
        setMode("open");
        setChartValue("");
        return;
      }

      setMode("default");
      setChartValue("");
    };

    const handleMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      latestCoordsRef.current = { x: Math.round(e.clientX), y: Math.round(e.clientY) };
      setVisible(true);
      detectContext(e.target as HTMLElement | null);

      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(() => {
          setCoords({ ...latestCoordsRef.current });
          rafRef.current = null;
        });
      }
    };

    const handleLeave = () => setVisible(false);

    const handleDown = (e: MouseEvent) => {
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 450);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    window.addEventListener("mousedown", handleDown);

    return () => {
      document.body.classList.remove("workstation-cursor-active");
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("mousedown", handleDown);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled || !visible) return null;

  const badgeLabel =
    mode === "open"
      ? "OPEN"
      : mode === "inspect"
      ? "INSPECT"
      : mode === "drag"
      ? "DRAG"
      : mode === "chart"
      ? chartValue || "DATA LENS"
      : null;

  const ringSize =
    mode === "chart" ? 44 : mode === "open" || mode === "inspect" || mode === "drag" ? 36 : 26;

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-[9999] select-none overflow-hidden">
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            initial={{ opacity: 0.75, scale: 0.3 }}
            animate={{ opacity: 0, scale: 2.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.42, ease: "easeOut" }}
            style={{ left: ripple.x - 14, top: ripple.y - 14 }}
            className="fixed w-7 h-7 rounded-full border border-[#22D3EE]"
          />
        ))}
      </AnimatePresence>

      <motion.div
        style={{
          x: ringX,
          y: ringY,
          width: ringSize,
          height: ringSize,
          marginLeft: -ringSize / 2,
          marginTop: -ringSize / 2,
        }}
        className={`fixed top-0 left-0 rounded-full border transition-[width,height,margin,border-color,background-color] duration-150 ${
          mode === "chart"
            ? "border-[#22D3EE] bg-[#22D3EE]/10 backdrop-blur-[1px]"
            : mode === "inspect"
            ? "border-[#34D399] bg-[#34D399]/10"
            : mode === "open" || mode === "drag"
            ? "border-[#22D3EE]/90 bg-[#22D3EE]/5"
            : mode === "text"
            ? "border-[#A78BFA]/70 opacity-40"
            : "border-[#22D3EE]/55"
        }`}
      />

      <motion.div
        style={{ x: dotX, y: dotY }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2"
      >
        {mode === "text" ? (
          <div className="w-[2px] h-4 bg-[#A78BFA] rounded-full shadow-[0_0_8px_rgba(167,139,250,0.8)]" />
        ) : (
          <div className="relative flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
            <span className="absolute w-3 h-[1px] bg-[#22D3EE]/70" />
            <span className="absolute h-3 w-[1px] bg-[#22D3EE]/70" />
          </div>
        )}
      </motion.div>

      <motion.div
        style={{ x: ringX, y: ringY }}
        className="fixed top-0 left-0 translate-x-5 translate-y-4 flex flex-col gap-0.5"
      >
        {badgeLabel && (
          <span className="px-1.5 py-0.5 rounded bg-[#0A0E14]/90 border border-[#22D3EE]/50 font-mono text-[9px] font-bold tracking-wider text-[#22D3EE] whitespace-nowrap">
            {badgeLabel}
          </span>
        )}
        <span className="font-mono text-[9px] text-[var(--text-muted)]/85 tabular-nums whitespace-nowrap bg-[#0A0E14]/65 px-1 rounded">
          x: {coords.x}  y: {coords.y}
        </span>
      </motion.div>
    </div>
  );
}
