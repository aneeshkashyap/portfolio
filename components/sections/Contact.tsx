"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Send,
  FileText,
  ShieldCheck,
  Clock,
  ExternalLink,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { personalInfo } from "@/data/resumeData";
import { GlowCard } from "@/components/ui/GlowCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tooltip } from "@/components/ui/Tooltip";
import { useToast } from "@/components/ui/Toast";
import { useReducedMotionSafe } from "@/lib/hooks";

interface ContactProps {
  onOpenResume: () => void;
  onOpenAtsScore: () => void;
}

const MAX_MESSAGE_CHARS = 500;

export function Contact({ onOpenResume, onOpenAtsScore }: ContactProps) {
  const reducedMotion = useReducedMotionSafe();
  const { pushToast } = useToast();
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [formName, setFormName] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const handleCopy = (value: string, field: string) => {
    navigator.clipboard.writeText(value);
    setCopiedField(field);
    pushToast(`${field} copied to clipboard`, "success");
    window.setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) {
      setErrorMsg("Please enter your name or organization.");
      return;
    }
    if (formMessage.trim().length < 8) {
      setErrorMsg("Please enter a short message (at least 8 characters).");
      return;
    }
    setErrorMsg(null);
    setSending(true);
    const mailto = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      `Inquiry from ${formName.trim()}`
    )}&body=${encodeURIComponent(formMessage.trim())}`;

    window.setTimeout(() => {
      setSending(false);
      window.open(mailto, "_blank");
      pushToast("opening mail client with prefilled dispatch", "success");
    }, 350);
  };

  const copyRows = [
    {
      key: "email",
      label: "Direct Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: <Mail size={15} className="text-[var(--green)]" />,
    },
    {
      key: "phone",
      label: "Phone / Mobile",
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
      icon: <Phone size={15} className="text-[var(--blue)]" />,
    },
    {
      key: "location",
      label: "Location",
      value: personalInfo.location,
      href: null,
      icon: <MapPin size={15} className="text-[var(--blue)]" />,
    },
    {
      key: "github",
      label: "GitHub",
      value: personalInfo.github,
      href: personalInfo.github,
      icon: <GithubIcon size={15} />,
    },
    {
      key: "linkedin",
      label: "LinkedIn",
      value: personalInfo.linkedin,
      href: personalInfo.linkedin,
      icon: <LinkedinIcon size={15} />,
    },
  ];

  return (
    <section
      id="contact"
      className="relative z-10 w-full max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-10"
    >
      <SectionHeader
        index="07"
        label="CONTACT"
        title="Have a project or opportunity?"
        subtitle="Open to data analytics, analytics engineering, AI/ML, and software engineering opportunities."
        rightSlot={
          <Badge category="data">
            <Clock size={11} />
            Response SLA: Typically within 24 hours.
          </Badge>
        }
      />

      <motion.div
        initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: reducedMotion ? 0 : 0.45 }}
      >
        <GlowCard>
          {/* Terminal Window Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-[var(--border)] bg-[var(--bg-1)]/90 font-mono text-xs">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]/85" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#38BDF8]/85" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#00F5A0]/85" />
              </div>
              <span className="text-[var(--green)] truncate">
                $ ./contact --open-to &quot;data analytics, analytics engineering, AI/ML, SWE&quot;
              </span>
            </div>

            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md border border-[#00F5A0]/35 bg-[#00F5A0]/10 text-[var(--green)] text-[11px] shrink-0">
              <span
                className={`w-2 h-2 rounded-full bg-[var(--green)] ${
                  reducedMotion ? "" : "animate-pulse"
                }`}
              />
              <span>Available for Opportunities</span>
            </div>
          </div>

          <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Copyable Direct Channel Rows */}
            <div className="lg:col-span-6 space-y-3 font-mono text-xs">
              {copyRows.map((row) => (
                <div
                  key={row.key}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/85 hover:border-[var(--blue)]/45 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="shrink-0">{row.icon}</span>
                    <div className="min-w-0">
                      <span className="text-[10px] text-[var(--text-2)] block">{row.label}</span>
                      {row.href ? (
                        <a
                          href={row.href}
                          target={row.href.startsWith("http") ? "_blank" : undefined}
                          rel={row.href.startsWith("http") ? "noreferrer" : undefined}
                          className="text-[var(--text-0)] hover:text-[var(--green)] font-semibold truncate inline-flex items-center gap-1 max-w-full"
                        >
                          <span className="truncate">{row.value}</span>
                          {row.href.startsWith("http") && <ExternalLink size={10} className="shrink-0 opacity-60" />}
                        </a>
                      ) : (
                        <span className="text-[var(--text-0)] font-semibold truncate block">
                          {row.value}
                        </span>
                      )}
                    </div>
                  </div>

                  <Tooltip content={copiedField === row.key ? "Copied!" : `Copy ${row.label}`}>
                    <button
                      type="button"
                      onClick={() => handleCopy(row.value, row.key)}
                      aria-label={`Copy ${row.label}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-1)] hover:border-[var(--green)]/50 text-[10px] text-[var(--text-1)] shrink-0"
                    >
                      {copiedField === row.key ? (
                        <>
                          <Check size={12} className="text-[var(--green)]" />
                          <span className="text-[var(--green)]">Copied!</span>
                        </>
                      ) : (
                        <Copy size={12} className="text-[var(--text-2)]" />
                      )}
                    </button>
                  </Tooltip>
                </div>
              ))}

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <Button variant="secondary" size="sm" onClick={onOpenAtsScore}>
                  <ShieldCheck size={13} className="text-[var(--green)]" />
                  ATS Score: 94%
                </Button>
                <Button variant="primary" size="sm" onClick={onOpenResume}>
                  <FileText size={13} />
                  Resume (CV)
                </Button>
              </div>
            </div>

            {/* Right: CLI Quick Dispatch Form */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-0)]/95 p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between font-mono text-xs border-b border-[var(--border)] pb-2.5">
                  <span className="text-[var(--green)]">$ send_message --to {personalInfo.email}</span>
                  <span className="text-[10px] text-[var(--text-2)]">mailto CLI</span>
                </div>

                <form onSubmit={handleSend} noValidate className="space-y-4 font-mono">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs text-[var(--blue)] mb-1.5">
                      --name <span className="text-[var(--text-2)] font-normal">(Name or Organization)</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Alex (Engineering Manager)"
                      value={formName}
                      onChange={(e) => {
                        setFormName(e.target.value);
                        if (errorMsg) setErrorMsg(null);
                      }}
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-1)] px-3.5 py-2.5 text-xs sm:text-sm text-[var(--text-0)] placeholder:text-[var(--text-2)] focus:outline-none focus:border-[var(--blue)] focus:shadow-[0_0_20px_-6px_rgba(56,189,248,0.45)] transition-all"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="contact-message" className="text-xs text-[var(--blue)]">
                        --message <span className="text-[var(--text-2)] font-normal">(Inquiry)</span>
                      </label>
                      <span className="text-[10px] text-[var(--text-2)] tabular-nums">
                        {formMessage.length} / {MAX_MESSAGE_CHARS}
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      maxLength={MAX_MESSAGE_CHARS}
                      placeholder="Hi Aneesh, we reviewed your Ola/Uber EDA & portfolio and would like to discuss..."
                      value={formMessage}
                      onChange={(e) => {
                        setFormMessage(e.target.value);
                        if (errorMsg) setErrorMsg(null);
                      }}
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-1)] px-3.5 py-2.5 text-xs sm:text-sm text-[var(--text-0)] placeholder:text-[var(--text-2)] focus:outline-none focus:border-[var(--blue)] focus:shadow-[0_0_20px_-6px_rgba(56,189,248,0.45)] transition-all resize-none"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-xs text-[var(--blue)] font-mono">
                      ! {errorMsg}
                    </p>
                  )}

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    loading={sending}
                    showArrow={!sending}
                    className="w-full"
                  >
                    <Send size={14} />
                    {sending ? "Preparing Dispatch..." : "Launch Mail Client"}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </GlowCard>
      </motion.div>
    </section>
  );
}
