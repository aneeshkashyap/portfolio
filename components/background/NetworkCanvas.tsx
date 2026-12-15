"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { useReducedMotionSafe } from "@/lib/hooks";

interface DataNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  tone: "green" | "blue" | "cyan";
}

export function NetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotionSafe();
  const { resolvedTheme } = useTheme();
  const isLightRef = useRef(resolvedTheme === "light");

  useEffect(() => {
    isLightRef.current = resolvedTheme === "light";
  }, [resolvedTheme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: -9999, y: -9999 };
    const nodeCount = width < 768 ? 26 : 56; // Cap <= 60 nodes
    const linkDist = width < 768 ? 110 : 135;

    const createNodes = (): DataNode[] =>
      Array.from({ length: nodeCount }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        radius: 1.2 + (idx % 3) * 0.5,
        tone: idx % 3 === 0 ? "green" : idx % 3 === 1 ? "blue" : "cyan",
      }));

    let nodes = createNodes();

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);
      const isLight = isLightRef.current;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (animate) {
          // Gentle mouse attraction/drift within 140px
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 8 && dist < 140) {
            n.x += (dx / dist) * 0.14;
            n.y += (dy / dist) * 0.14;
          }

          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }

        const fill =
          n.tone === "green"
            ? isLight
              ? "rgba(4, 120, 87, 0.35)"
              : "rgba(16, 245, 160, 0.4)"
            : n.tone === "blue"
            ? isLight
              ? "rgba(29, 78, 216, 0.32)"
              : "rgba(59, 130, 246, 0.38)"
            : isLight
            ? "rgba(14, 116, 144, 0.32)"
            : "rgba(34, 211, 238, 0.38)";

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = fill;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < linkDist) {
            const alpha = (1 - d / linkDist) * (isLight ? 0.12 : 0.14);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle =
              n.tone === "green"
                ? `rgba(16, 245, 160, ${alpha})`
                : `rgba(59, 130, 246, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
    };

    const tick = () => {
      if (!document.hidden) {
        drawFrame(true);
      }
      rafId = requestAnimationFrame(tick);
    };

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      nodes = createNodes();
      drawFrame(false);
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const onMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const onVisibilityChange = () => {
      if (!document.hidden && !reducedMotion) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);

    if (reducedMotion) {
      drawFrame(false);
    } else {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 opacity-75"
    />
  );
}
