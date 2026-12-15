"use client";

import React, { useState } from "react";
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
import { Panel } from "@/components/ui/Panel";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";

interface ContactProps {
  onOpenResume: () => void;
  onOpenAtsScore: () => void;
}

const MAX_MESSAGE_CHARS = 500;

export function Contact({ onOpenResume, onOpenAtsScore }: ContactProps) {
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
      <Panel
        title="send_message.sh"
        status="Response SLA: typically within 24 hours"
        statusTone="emerald"
        bodyClassName="p-6 sm:p-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-[#22D3EE]">
                {"// 07_CONTACT"}
              </span>
              <Chip tone="emerald">
                <Clock size={11} />
                Response SLA: typically within 24 hours
              </Chip>
            </div>

            <div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                Have a project or opportunity?
              </h2>
              <p className="text-sm text-[var(--text-secondary)] mt-2 leading-relaxed">
                I&apos;m open to data analytics, analytics engineering, AI/ML, and software engineering opportunities. Reach out directly via email or connect through LinkedIn.
              </p>
            </div>

            <div className="space-y-2.5 font-mono text-xs">
              <div className="flex items-center justify-between p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)]">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail size={16} className="text-[#22D3EE] shrink-0" />
                  <div className="min-w-0">
                    <span className="text-[10px] text-[var(--text-muted)] block">Direct Email</span>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-[var(--text-primary)] hover:text-[#22D3EE] font-semibold truncate block"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(personalInfo.email, "email")}
                  aria-label="Copy email address"
                  className="p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[#22D3EE]/50"
                >
                  {copiedField === "email" ? (
                    <Check size={14} className="text-[#34D399]" />
                  ) : (
                    <Copy size={14} className="text-[var(--text-muted)]" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)]">
                <div className="flex items-center gap-3 min-w-0">
                  <Phone size={16} className="text-[#34D399] shrink-0" />
                  <div>
                    <span className="text-[10px] text-[var(--text-muted)] block">Phone / Mobile</span>
                    <a
                      href={`tel:${personalInfo.phone}`}
                      className="text-[var(--text-primary)] hover:text-[#34D399] font-semibold tabular-nums"
                    >
                      {personalInfo.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(personalInfo.phone, "phone")}
                  aria-label="Copy phone number"
                  className="p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[#34D399]/50"
                >
                  {copiedField === "phone" ? (
                    <Check size={14} className="text-[#34D399]" />
                  ) : (
                    <Copy size={14} className="text-[var(--text-muted)]" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)]">
                <MapPin size={16} className="text-[#A78BFA] shrink-0" />
                <div>
                  <span className="text-[10px] text-[var(--text-muted)] block">Location</span>
                  <span className="text-[var(--text-primary)]">{personalInfo.location}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Button variant="ghost" size="sm" href={personalInfo.github} target="_blank" rel="noreferrer">
                <GithubIcon size={13} />
                GitHub
              </Button>
              <Button variant="ghost" size="sm" href={personalInfo.linkedin} target="_blank" rel="noreferrer">
                <LinkedinIcon size={13} />
                LinkedIn
              </Button>
              <Button variant="ghost" size="sm" onClick={onOpenAtsScore}>
                <ShieldCheck size={13} className="text-[#34D399]" />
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
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-5 sm:p-6 space-y-4">
              <div className="font-mono text-xs text-[#22D3EE] border-b border-[var(--border-subtle)] pb-2.5">
                $ send_message --to aneesh
              </div>

              <form onSubmit={handleSend} noValidate className="space-y-4 font-mono">
                <div>
                  <label htmlFor="contact-name" className="block text-[11px] text-[var(--text-muted)] mb-1.5">
                    --sender (Name or Organization)
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="e.g. Alex (Engineering Manager)"
                    value={formName}
                    onChange={(e) => {
                      setFormName(e.target.value);
                      if (errorMsg) setErrorMsg(null);
                    }}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#22D3EE] transition-colors"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="contact-message" className="text-[11px] text-[var(--text-muted)]">
                      --body (Message or Project Query)
                    </label>
                    <span className="text-[10px] text-[var(--text-muted)] tabular-nums">
                      {formMessage.length} / {MAX_MESSAGE_CHARS}
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    maxLength={MAX_MESSAGE_CHARS}
                    placeholder="Hi Aneesh, we loved your Ola/Uber EDA and would like to discuss..."
                    value={formMessage}
                    onChange={(e) => {
                      setFormMessage(e.target.value);
                      if (errorMsg) setErrorMsg(null);
                    }}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#22D3EE] transition-colors resize-none"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs text-[#FB7185] font-mono">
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
      </Panel>
    </section>
  );
}
