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
  const [formEmail, setFormEmail] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [sentSuccess, setSentSuccess] = useState<boolean>(false);
  const [sending, setSending] = useState(false);

  const handleCopy = (value: string, field: string) => {
    navigator.clipboard.writeText(value);
    setCopiedField(field);
    pushToast(`${field} copied to clipboard`, "success");
    window.setTimeout(() => setCopiedField(null), 2000);
  };

  const gmailComposeHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    personalInfo.email
  )}&su=${encodeURIComponent(
    `Portfolio Inquiry from ${formName.trim() || "Visitor"}`
  )}&body=${encodeURIComponent(
    `${formMessage.trim()}${formEmail.trim() ? `\n\nReply to: ${formEmail.trim()}` : ""}`
  )}`;

  const gmailDirectHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    personalInfo.email
  )}`;

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    setSentSuccess(false);

    if (!formName.trim()) {
      setErrorMsg("Please enter your name or organization.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formEmail.trim())) {
      setErrorMsg("Please enter a valid email address so I can reply.");
      return;
    }
    if (formMessage.trim().length < 8) {
      setErrorMsg("Please enter a short message (at least 8 characters).");
      return;
    }

    setErrorMsg(null);
    setSending(true);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${personalInfo.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formName.trim(),
          email: formEmail.trim(),
          message: formMessage.trim(),
          _subject: `Portfolio Inquiry from ${formName.trim()}`,
          _replyto: formEmail.trim(),
          _template: "table",
        }),
      });

      const data = await response.json().catch(() => null);
      const isOk =
        response.ok &&
        data &&
        (data.success === true || data.success === "true");

      if (!isOk) {
        throw new Error(
          typeof data?.message === "string" && data.message.trim()
            ? data.message
            : "Could not deliver message right now."
        );
      }

      setSentSuccess(true);
      setFormName("");
      setFormEmail("");
      setFormMessage("");
      pushToast(`Message sent to ${personalInfo.email}`, "success");
    } catch (err) {
      const fallbackMsg =
        err instanceof Error ? err.message : "Network error while sending message.";
      setErrorMsg(`${fallbackMsg} You can also open Google Gmail below.`);
    } finally {
      setSending(false);
    }
  };

  const copyRows = [
    {
      key: "email",
      label: "Direct Email (Gmail)",
      value: personalInfo.email,
      href: gmailDirectHref,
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
      className="relative z-10 w-full py-16 px-4 sm:px-6 lg:px-8 xl:pl-8 xl:pr-16 2xl:pl-10 2xl:pr-20"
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
          {/* Direct Channels Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-[var(--border)] bg-[var(--bg-1)] font-mono text-xs">
            <span className="text-[var(--text-1)] truncate">
              Open to data analytics, analytics engineering, AI/ML &amp; software engineering
            </span>

            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] text-[11px] shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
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

            {/* Right: Direct Email Form connected to ksaneeshkashyap@gmail.com */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-0)] p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between font-mono text-xs border-b border-[var(--border)] pb-2.5 gap-2">
                  <span className="text-[var(--accent)] font-semibold truncate">
                    Send Message → {personalInfo.email}
                  </span>
                  <span className="text-[10px] text-[var(--text-2)] shrink-0">Direct Email</span>
                </div>

                <form onSubmit={handleSend} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="contact-name" className="block font-mono text-xs text-[var(--text-1)] mb-1.5">
                        Name <span className="text-[var(--text-2)]">(or Org)</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        placeholder="Alex (Recruiter)"
                        value={formName}
                        onChange={(e) => {
                          setFormName(e.target.value);
                          if (errorMsg) setErrorMsg(null);
                          if (sentSuccess) setSentSuccess(false);
                        }}
                        className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-1)] px-3.5 py-2.5 font-mono text-xs sm:text-sm text-[var(--text-0)] placeholder:text-[var(--text-2)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block font-mono text-xs text-[var(--text-1)] mb-1.5">
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        placeholder="alex@company.com"
                        value={formEmail}
                        onChange={(e) => {
                          setFormEmail(e.target.value);
                          if (errorMsg) setErrorMsg(null);
                          if (sentSuccess) setSentSuccess(false);
                        }}
                        className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-1)] px-3.5 py-2.5 font-mono text-xs sm:text-sm text-[var(--text-0)] placeholder:text-[var(--text-2)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="contact-message" className="font-mono text-xs text-[var(--text-1)]">
                        Message
                      </label>
                      <span className="font-mono text-[10px] text-[var(--text-2)] tabular-nums">
                        {formMessage.length} / {MAX_MESSAGE_CHARS}
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={4}
                      maxLength={MAX_MESSAGE_CHARS}
                      placeholder="Hi Aneesh, we reviewed your portfolio and would like to discuss..."
                      value={formMessage}
                      onChange={(e) => {
                        setFormMessage(e.target.value);
                        if (errorMsg) setErrorMsg(null);
                        if (sentSuccess) setSentSuccess(false);
                      }}
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-1)] px-3.5 py-2.5 font-mono text-xs sm:text-sm text-[var(--text-0)] placeholder:text-[var(--text-2)] focus:outline-none focus:border-[var(--accent)] transition-colors resize-none"
                    />
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="p-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-1)] space-y-2 text-xs font-mono text-[var(--text-0)]"
                    >
                      <p>{errorMsg}</p>
                      <a
                        href={gmailComposeHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-[var(--accent)] hover:underline"
                      >
                        <Mail size={12} />
                        Open Google Gmail instead
                      </a>
                    </div>
                  )}

                  {sentSuccess && (
                    <div
                      role="status"
                      className="p-3 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] flex items-start gap-2 text-xs font-mono text-[var(--accent)]"
                    >
                      <Check size={14} className="shrink-0 mt-0.5" />
                      <span>
                        Delivered to <strong>{personalInfo.email}</strong>. I&apos;ll reply soon.
                      </span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-3">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      loading={sending}
                      showArrow={!sending}
                      className="flex-1 min-w-[180px]"
                    >
                      <Send size={14} />
                      {sending ? "Sending..." : "Send Message"}
                    </Button>

                    <a
                      href={gmailComposeHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-1)] hover:border-[var(--border-strong)] font-mono text-xs text-[var(--text-1)] hover:text-[var(--text-0)] transition-colors"
                    >
                      <Mail size={13} />
                      Open Gmail
                    </a>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </GlowCard>
      </motion.div>
    </section>
  );
}
