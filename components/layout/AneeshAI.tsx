"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  X,
  Send,
  RotateCcw,
  ArrowUpRight,
  Square,
} from "lucide-react";
import {
  answerPortfolioQuestion,
  SUGGESTED_QUESTIONS,
  AiLink,
} from "@/lib/aneeshAi";
import { useReducedMotionSafe } from "@/lib/hooks";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  links?: AiLink[];
  streaming?: boolean;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi, I'm **Aneesh AI**. Ask me anything about Aneesh's **projects, Python/SQL skills, internships, education, certificates**, or why he's a strong fit for your team.",
  links: [
    { label: "Projects", href: "/projects" },
    { label: "Data Lab", href: "/data-lab" },
  ],
};

function renderFormattedText(text: string): React.ReactNode[] {
  const lines = text.split("\n");
  return lines.map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
    const renderedParts = parts.map((part, pIdx) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={pIdx} className="font-semibold text-[var(--text-0)]">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith("*") && part.endsWith("*")) {
        return (
          <em key={pIdx} className="italic text-[var(--text-1)]">
            {part.slice(1, -1)}
          </em>
        );
      }
      if (part.startsWith("`") && part.endsWith("`")) {
        return (
          <code
            key={pIdx}
            className="px-1 py-0.5 rounded bg-[var(--bg-0)] border border-[var(--border)] font-mono text-[11px] text-[var(--accent)]"
          >
            {part.slice(1, -1)}
          </code>
        );
      }
      return <React.Fragment key={pIdx}>{part}</React.Fragment>;
    });

    return (
      <React.Fragment key={lineIdx}>
        {renderedParts}
        {lineIdx < lines.length - 1 && <br />}
      </React.Fragment>
    );
  });
}

export function AneeshAI() {
  const reducedMotion = useReducedMotionSafe();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const streamTimerRef = useRef<number | null>(null);
  const streamMetaRef = useRef<{ id: string; fullText: string; links?: AiLink[] } | null>(null);
  const msgCounterRef = useRef<number>(0);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  useEffect(() => {
    if (isOpen) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 120);
      return () => window.clearTimeout(t);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (streamTimerRef.current !== null) {
        window.clearInterval(streamTimerRef.current);
      }
    };
  }, []);

  const stopStreaming = () => {
    if (streamTimerRef.current !== null) {
      window.clearInterval(streamTimerRef.current);
      streamTimerRef.current = null;
    }
    const meta = streamMetaRef.current;
    if (meta) {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === meta.id
            ? { ...m, content: meta.fullText, links: meta.links, streaming: false }
            : m
        )
      );
      streamMetaRef.current = null;
    }
    setIsStreaming(false);
  };

  const askQuestion = (rawText: string) => {
    const query = rawText.trim();
    if (!query || isStreaming) return;

    setInput("");
    msgCounterRef.current += 1;
    const userMsg: ChatMessage = {
      id: `u-${msgCounterRef.current}`,
      role: "user",
      content: query,
    };

    const reply = answerPortfolioQuestion(query);
    msgCounterRef.current += 1;
    const assistantId = `a-${msgCounterRef.current}`;

    if (reducedMotion) {
      setMessages((prev) => [
        ...prev,
        userMsg,
        {
          id: assistantId,
          role: "assistant",
          content: reply.text,
          links: reply.links,
          streaming: false,
        },
      ]);
      return;
    }

    setMessages((prev) => [
      ...prev,
      userMsg,
      { id: assistantId, role: "assistant", content: "", streaming: true },
    ]);
    setIsStreaming(true);
    streamMetaRef.current = { id: assistantId, fullText: reply.text, links: reply.links };

    let cursor = 0;
    const chunkSize = 3;

    streamTimerRef.current = window.setInterval(() => {
      cursor = Math.min(reply.text.length, cursor + chunkSize);
      const slice = reply.text.slice(0, cursor);
      const done = cursor >= reply.text.length;

      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? {
                ...m,
                content: slice,
                links: done ? reply.links : undefined,
                streaming: !done,
              }
            : m
        )
      );

      if (done) {
        if (streamTimerRef.current !== null) {
          window.clearInterval(streamTimerRef.current);
          streamTimerRef.current = null;
        }
        streamMetaRef.current = null;
        setIsStreaming(false);
      }
    }, 16);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    askQuestion(input);
  };

  const handleReset = () => {
    stopStreaming();
    setMessages([INITIAL_MESSAGE]);
  };

  return (
    <div className="fixed bottom-10 right-4 sm:right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="Aneesh AI Portfolio Assistant"
            className="w-[calc(100vw-2rem)] sm:w-[390px] max-h-[72vh] sm:max-h-[540px] rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-1)] shadow-[var(--elevated-shadow)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-[var(--border)] bg-[var(--bg-0)] flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-7 h-7 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center text-[var(--accent)] shrink-0">
                  <Sparkles size={13} />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-xs font-semibold text-[var(--text-0)] flex items-center gap-1.5">
                    <span>Aneesh AI</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                  </div>
                  <div className="font-mono text-[10px] text-[var(--text-2)] truncate">
                    Grounded in verified portfolio data
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleReset}
                  title="Reset chat"
                  aria-label="Reset chat"
                  className="p-1.5 rounded-lg text-[var(--text-2)] hover:text-[var(--text-0)] hover:bg-[var(--bg-2)] transition-colors"
                >
                  <RotateCcw size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close Aneesh AI"
                  className="p-1.5 rounded-lg text-[var(--text-2)] hover:text-[var(--text-0)] hover:bg-[var(--bg-2)] transition-colors"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs sm:text-[13px] leading-relaxed">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[90%] px-3.5 py-2.5 rounded-2xl ${
                      msg.role === "user"
                        ? "bg-[var(--accent)] text-[var(--on-accent)] font-medium rounded-br-sm"
                        : "bg-[var(--bg-0)] border border-[var(--border)] text-[var(--text-1)] rounded-bl-sm"
                    }`}
                  >
                    {msg.role === "user" ? (
                      msg.content
                    ) : (
                      <>
                        {renderFormattedText(msg.content)}
                        {msg.streaming && (
                          <span
                            aria-hidden="true"
                            className="inline-block w-1.5 h-3.5 ml-0.5 align-middle bg-[var(--accent)] animate-pulse"
                          />
                        )}
                      </>
                    )}
                  </div>

                  {msg.links && msg.links.length > 0 && !msg.streaming && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {msg.links.map((link) =>
                        link.external ? (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-[var(--border)] bg-[var(--bg-0)] hover:border-[var(--accent-border)] font-mono text-[10px] text-[var(--text-1)] hover:text-[var(--accent)] transition-colors"
                          >
                            {link.label}
                            <ArrowUpRight size={10} />
                          </a>
                        ) : (
                          <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] font-mono text-[10px] text-[var(--accent)] transition-colors"
                          >
                            {link.label}
                            <ArrowUpRight size={10} />
                          </Link>
                        )
                      )}
                    </div>
                  )}
                </div>
              ))}

              {/* Suggested Question Chips (shown on fresh chat) */}
              {messages.length === 1 && !isStreaming && (
                <div className="pt-1 space-y-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-2)] block">
                    Suggested questions
                  </span>
                  <div className="flex flex-col gap-1.5">
                    {SUGGESTED_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => askQuestion(q)}
                        className="text-left px-3 py-2 rounded-xl border border-[var(--border)] bg-[var(--bg-0)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] font-mono text-[11px] text-[var(--text-1)] transition-colors"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSubmit}
              className="p-3 border-t border-[var(--border)] bg-[var(--bg-0)] flex items-center gap-2 shrink-0"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, SQL, experience..."
                disabled={isStreaming}
                className="flex-1 min-w-0 rounded-xl border border-[var(--border)] bg-[var(--bg-1)] px-3 py-2 font-mono text-xs text-[var(--text-0)] placeholder:text-[var(--text-2)] focus:outline-none focus:border-[var(--accent)] disabled:opacity-60"
              />
              {isStreaming ? (
                <button
                  type="button"
                  onClick={stopStreaming}
                  aria-label="Stop response"
                  className="p-2 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] shrink-0"
                >
                  <Square size={14} className="fill-current" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim()}
                  aria-label="Send message"
                  className="p-2 rounded-xl bg-[var(--accent)] text-[var(--on-accent)] disabled:opacity-40 hover:brightness-105 transition-all shrink-0"
                >
                  <Send size={14} />
                </button>
              )}
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close Aneesh AI assistant" : "Open Aneesh AI assistant"}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[var(--accent-border)] bg-[var(--bg-1)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] text-[var(--text-0)] shadow-[var(--elevated-shadow)] font-mono text-xs font-semibold transition-all duration-150 group"
      >
        {isOpen ? (
          <X size={14} className="text-[var(--accent)] group-hover:text-[var(--on-accent)]" />
        ) : (
          <Sparkles size={14} className="text-[var(--accent)] group-hover:text-[var(--on-accent)]" />
        )}
        <span>Aneesh AI</span>
      </button>
    </div>
  );
}
