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
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { personalInfo } from "@/data/resumeData";
import { GlowCard } from "@/components/ui/GlowCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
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
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const [formName, setFormName] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleCopy = (value: string, field: "email" | "phone") => {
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
    const mailto = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      `Inquiry from ${formName.trim()}`
    )}&body=${encodeURIComponent(formMessage.trim())}`;
    window.open(mailto, "_blank");
    pushToast("opening mail client with prefilled dispatch", "success");
  };

  return (
    <section
      id="contact"
      className="relative z-10 w-full max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-10"
    >
      <motion.div
        initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: reducedMotion ? 0 : 0.45 }}
      >
        <GlowCard>
          {/* Terminal Window Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-[var(--border)] bg-[var(--bg-0)]/85 font-mono text-xs">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F5B83D]/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6]/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#10F5A0]/80" />
              </div>
              <span className="text-[var(--text-2)]">send_message.sh</span>
            </div>

            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md border border-[var(--green)]/35 bg-[var(--green)]/10 text-[var(--green)] text-[11px]">
              <span
                className={`w-2 h-2 rounded-full bg-[var(--green)] ${
                  reducedMotion ? "" : "animate-pulse"
                }`}
              />
              <span>Available for Opportunities</span>
            </div>
          </div>

          <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Direct Channels */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs uppercase tracking-widest text-[var(--green)]">
                  {"// 07 CONTACT"}
                </span>
                <Badge category="data">
                  <Clock size={11} className="text-[var(--green)]" />
                  Response SLA: Typically within 24 hours.
                </Badge>
              </div>

              <div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-0)]">
                  Have a project or opportunity?
                </h2>
                <p className="text-sm text-[var(--text-1)] mt-2 leading-relaxed">
                  Open to data analytics, analytics engineering, AI/ML, and software engineering opportunities. Reach out directly via email or connect through LinkedIn.
                </p>
              </div>

              <div className="space-y-2.5 font-mono text-xs">
                <div className="flex items-center justify-between p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/85">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail size={16} className="text-[var(--green)] shrink-0" />
                    <div className="min-w-0">
                      <span className="text-[10px] text-[var(--text-2)] block">Direct Email</span>
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="text-[var(--text-0)] hover:text-[var(--green)] font-semibold truncate block"
                      >
                        {personalInfo.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(personalInfo.email, "email")}
                    aria-label="Copy email address"
                    className="p-2 rounded-lg border border-[var(--border)] bg-[var(--bg-1)] hover:border-[var(--green)]/50 transition-colors"
                  >
                    {copiedField === "email" ? (
                      <Check size={14} className="text-[var(--green)]" />
                    ) : (
                      <Copy size={14} className="text-[var(--text-2)]" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/85">
                  <div className="flex items-center gap-3 min-w-0">
                    <Phone size={16} className="text-[var(--blue)] shrink-0" />
                    <div>
                      <span className="text-[10px] text-[var(--text-2)] block">Phone / Mobile</span>
                      <a
                        href={`tel:${personalInfo.phone}`}
                        className="text-[var(--text-0)] hover:text-[var(--cyan)] font-semibold tabular-nums"
                      >
                        {personalInfo.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(personalInfo.phone, "phone")}
                    aria-label="Copy phone number"
                    className="p-2 rounded-lg border border-[var(--border)] bg-[var(--bg-1)] hover:border-[var(--blue)]/50 transition-colors"
                  >
                    {copiedField === "phone" ? (
                      <Check size={14} className="text-[var(--green)]" />
                    ) : (
                      <Copy size={14} className="text-[var(--text-2)]" />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/85">
                  <MapPin size={16} className="text-[var(--cyan)] shrink-0" />
                  <div>
                    <span className="text-[10px] text-[var(--text-2)] block">Location</span>
                    <span className="text-[var(--text-0)]">{personalInfo.location}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <Button variant="secondary" size="sm" href={personalInfo.github} target="_blank" rel="noreferrer">
                  <GithubIcon size={13} />
                  GitHub
                </Button>
                <Button variant="secondary" size="sm" href={personalInfo.linkedin} target="_blank" rel="noreferrer">
                  <LinkedinIcon size={13} />
                  LinkedIn
                </Button>
                <Button variant="ghost" size="sm" onClick={onOpenAtsScore}>
                  <ShieldCheck size={13} className="text-[var(--green)]" />
                  ATS Score: 94%
                </Button>
                <Button variant="primary" size="sm" onClick={onOpenResume}>
                  <FileText size={13} />
                  Resume (CV)
                </Button>
              </div>
            </div>

            {/* Right: Terminal Quick Dispatch */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-0)]/95 p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between font-mono text-xs border-b border-[var(--border)] pb-2.5">
                  <span className="text-[var(--green)]">$ send_message --to aneesh</span>
                  <span className="text-[10px] text-[var(--text-2)]">mailto dispatch</span>
                </div>

                <form onSubmit={handleSend} noValidate className="space-y-4 font-mono">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs text-[var(--cyan)] mb-1.5">
                      name: <span className="text-[var(--text-2)] font-normal">(Your Name or Organization)</span>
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
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-1)] px-3.5 py-2.5 text-xs sm:text-sm text-[var(--text-0)] placeholder:text-[var(--text-2)] focus:outline-none focus:border-[var(--green)] focus:shadow-[0_0_20px_-6px_rgba(16,245,160,0.45)] transition-all"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="contact-message" className="text-xs text-[var(--cyan)]">
                        message: <span className="text-[var(--text-2)] font-normal">(Inquiry or Opportunity)</span>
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
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-1)] px-3.5 py-2.5 text-xs sm:text-sm text-[var(--text-0)] placeholder:text-[var(--text-2)] focus:outline-none focus:border-[var(--green)] focus:shadow-[0_0_20px_-6px_rgba(16,245,160,0.45)] transition-all resize-none"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-xs text-[var(--warn)] font-mono">
                      ! {errorMsg}
                    </p>
                  )}

                  <Button type="submit" variant="primary" size="lg" showArrow className="w-full">
                    <Send size={14} />
                    Launch Mail Client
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
