"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const MINIMAP_ITEMS = [
  { id: "overview", label: "overview.tsx" },
  { id: "what-i-build", label: "modules.py" },
  { id: "projects", label: "projects.sql" },
  { id: "playground", label: "data_lab.ipynb" },
  { id: "skills", label: "skills.json" },
  { id: "certificates", label: "certs.log" },
  { id: "experience", label: "exp.git" },
  { id: "contact", label: "contact.sh" },
];

export function Minimap() {
  const [activeId, setActiveId] = useState("overview");
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const elements = MINIMAP_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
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
                    ? "w-6 bg-[var(--green)] shadow-[0_0_10px_rgba(16,245,160,0.85)]"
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
