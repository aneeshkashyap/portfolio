"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, X } from "lucide-react";
import { personalInfo } from "@/data/resumeData";
import projects from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { internships, leadership, education } from "@/data/experience";
import certificatesData from "@/data/certificates";
import { PortfolioSectionId } from "@/components/cover/SectionBackButton";
import { useReducedMotionSafe } from "@/lib/hooks";

interface DevTerminalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSection: (section: PortfolioSectionId) => void;
}

interface TermLine {
  id: number;
  kind: "input" | "output" | "error";
  text: string;
}

const WELCOME_LINES: TermLine[] = [
  {
    id: 0,
    kind: "output",
    text: "Aneesh Kashyap Portfolio Terminal · Type 'help' to list commands.",
  },
];

function runCommand(cmdRaw: string): { lines: string[]; kind: "output" | "error"; nav?: PortfolioSectionId } {
  const cmd = cmdRaw.trim().toLowerCase();

  switch (cmd) {
    case "help":
      return {
        kind: "output",
        lines: [
          "Available commands:",
          "  about         — Background, education & leadership",
          "  projects      — Verified projects (5 case studies)",
          "  skills        — Evidence-backed technical stack",
          "  certificates  — Verified certifications & hackathons",
          "  experience    — Internships & ACM leadership",
          "  contact       — Email, phone, GitHub & LinkedIn",
          "  clear         — Clear terminal output",
          "  open <page>   — Jump to overview|projects|data-lab|skills|certificates|experience|contact",
        ],
      };

    case "about":
      return {
        kind: "output",
        lines: [
          `${personalInfo.name}`,
          `Role: Software Engineering | Data Analytics | AI/ML`,
          `Education: ${education.degree}`,
          `College: ${education.college} (${education.graduation})`,
          `CGPA: ${education.cgpa} · ${education.currentStatus}`,
          `Leadership: ${leadership.title} (${leadership.period})`,
        ],
      };

    case "projects":
      return {
        kind: "output",
        lines: [
          `Verified Projects (${projects.length}):`,
          ...projects.map(
            (p, idx) =>
              `  ${idx + 1}. ${p.title} [${p.highlightMetric.value}] — ${p.category}`
          ),
          "Tip: type 'open projects' to inspect full case studies.",
        ],
      };

    case "skills":
      return {
        kind: "output",
        lines: [
          "Evidence-Backed Technical Stack:",
          ...skillCategories.map(
            (cat) => `  ${cat.category}: ${cat.skills.map((s) => s.name).join(", ")}`
          ),
        ],
      };

    case "certificates":
      return {
        kind: "output",
        lines: [
          `Verified Credentials (${certificatesData.length}):`,
          ...certificatesData.map(
            (c) => `  • ${c.title} — ${c.organizedBy} (${c.formattedDate})`
          ),
        ],
      };

    case "experience":
      return {
        kind: "output",
        lines: [
          "Internships & Leadership:",
          ...internships.map(
            (i) => `  • ${i.role} @ ${i.company} (${i.duration}, ${i.period})`
          ),
          `  • ${leadership.title} @ ${leadership.organization} (${leadership.period})`,
        ],
      };

    case "contact":
      return {
        kind: "output",
        lines: [
          `Email:    ${personalInfo.email}`,
          `Phone:    ${personalInfo.phone}`,
          `Location: ${personalInfo.location}`,
          `GitHub:   ${personalInfo.github}`,
          `LinkedIn: ${personalInfo.linkedin}`,
        ],
      };

    default: {
      if (cmd.startsWith("open ")) {
        const target = cmd.replace("open ", "").trim() as PortfolioSectionId;
        const allowed: PortfolioSectionId[] = [
          "overview",
          "projects",
          "data-lab",
          "skills",
          "certificates",
          "experience",
          "contact",
        ];
        if (allowed.includes(target)) {
          return {
            kind: "output",
            lines: [`Opening section: ${target}...`],
            nav: target,
          };
        }
      }
      return {
        kind: "error",
        lines: [`Command not found: '${cmdRaw.trim()}'. Type 'help' for available commands.`],
      };
    }
  }
}

export function DevTerminal({ isOpen, onClose, onOpenSection }: DevTerminalProps) {
  const reducedMotion = useReducedMotionSafe();
  const [lines, setLines] = useState<TermLine[]>(WELCOME_LINES);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const idCounterRef = useRef(1);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 80);
      return () => window.clearTimeout(t);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [lines, isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = input.trim();
    if (!raw) return;

    setHistory((prev) => [raw, ...prev].slice(0, 20));
    setHistoryIdx(-1);
    setInput("");

    if (raw.toLowerCase() === "clear") {
      setLines(WELCOME_LINES);
      return;
    }

    const inputLine: TermLine = {
      id: idCounterRef.current++,
      kind: "input",
      text: raw,
    };

    const result = runCommand(raw);
    const outLines: TermLine[] = result.lines.map((t) => ({
      id: idCounterRef.current++,
      kind: result.kind,
      text: t,
    }));

    setLines((prev) => [...prev, inputLine, ...outLines]);

    if (result.nav) {
      window.setTimeout(() => {
        onOpenSection(result.nav!);
        onClose();
      }, 280);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(history.length - 1, historyIdx + 1);
      setHistoryIdx(next);
      setInput(history[next] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput("");
        return;
      }
      const next = historyIdx - 1;
      setHistoryIdx(next);
      setInput(history[next] ?? "");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.18 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Developer Terminal"
          className="fixed inset-0 z-[70] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: reducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl h-[min(74vh,500px)] rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-0)] shadow-[var(--elevated-shadow)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-[var(--border)] bg-[var(--bg-1)] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-0)] font-semibold">
                <Terminal size={14} className="text-[var(--accent)]" />
                <span>Developer Terminal</span>
                <span className="hidden sm:inline text-[10px] font-normal text-[var(--text-2)]">
                  (Esc to close)
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close terminal"
                className="p-1.5 rounded-lg text-[var(--text-2)] hover:text-[var(--text-0)] hover:bg-[var(--bg-2)] transition-colors"
              >
                <X size={15} />
              </button>
            </div>

            {/* Output */}
            <div className="flex-1 overflow-y-auto p-4 space-y-1.5 font-mono text-xs leading-relaxed">
              {lines.map((line) => (
                <div
                  key={line.id}
                  className={
                    line.kind === "input"
                      ? "text-[var(--accent)] font-semibold pt-1.5"
                      : line.kind === "error"
                      ? "text-[var(--text-0)]"
                      : "text-[var(--text-1)] whitespace-pre-wrap"
                  }
                >
                  {line.kind === "input" ? `> ${line.text}` : line.text}
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Quick Command Chips */}
            <div className="px-4 py-2 border-t border-[var(--border)] bg-[var(--bg-1)]/60 flex items-center gap-1.5 overflow-x-auto whitespace-nowrap">
              {["help", "about", "projects", "skills", "certificates", "experience", "contact", "clear"].map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => {
                    setInput(cmd);
                    inputRef.current?.focus();
                  }}
                  className="px-2 py-1 rounded border border-[var(--border)] bg-[var(--bg-0)] hover:border-[var(--accent-border)] font-mono text-[10px] text-[var(--text-2)] hover:text-[var(--accent)] transition-colors"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="px-4 py-3 border-t border-[var(--border)] bg-[var(--bg-1)] flex items-center gap-2 font-mono text-xs"
            >
              <span className="text-[var(--accent)] font-bold select-none">$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a command (e.g. help, projects, skills)..."
                aria-label="Terminal command input"
                className="flex-1 bg-transparent text-[var(--text-0)] placeholder:text-[var(--text-2)] focus:outline-none"
              />
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
