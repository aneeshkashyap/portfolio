"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const MINIMAP_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "what-i-build", label: "What I Build" },
  { id: "projects", label: "Projects" },
  { id: "playground", label: "Data Lab" },
  { id: "skills", label: "Skills" },
  { id: "certificates", label: "Certificates" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function Minimap() {
  const [activeId, setActiveId] = useState("overview");
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const updateActive = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0 && window.scrollY >= docHeight - 80) {
        setActiveId("contact");
        return;
      }

      const triggerLine = Math.max(120, window.innerHeight * 0.3);
      let current = "overview";

      for (const item of MINIMAP_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerLine) {
          current = item.id;
        }
      }

      setActiveId(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  return (
    <aside
      aria-label="Section minimap"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2 select-none"
    >
      <div className="p-2 rounded-xl border border-[var(--border)] bg-[var(--bg-1)]/75 backdrop-blur-md flex flex-col items-end gap-2 shadow-lg">
        {MINIMAP_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-label={`Jump to ${item.label}`}
              className="group flex items-center gap-2 py-0.5"
            >
              <span
                className={cn(
                  "font-mono text-[10px] transition-all duration-150",
                  hovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2 pointer-events-none",
                  isActive ? "text-[var(--green)] font-bold" : "text-[var(--text-2)] group-hover:text-[var(--text-0)]"
                )}
              >
                {item.label}
              </span>
              <span
                className={cn(
                  "h-[3px] rounded-full transition-all duration-200",
                  isActive
                    ? "w-6 bg-[var(--green)] shadow-[0_0_10px_rgba(0,245,160,0.85)]"
                    : "w-3 bg-[var(--text-2)]/45 group-hover:w-5 group-hover:bg-[var(--blue)]"
                )}
              />
            </a>
          );
        })}
      </div>
    </aside>
  );
}
