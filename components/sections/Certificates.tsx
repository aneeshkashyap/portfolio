"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Users,
  Eye,
  Sparkles,
  ExternalLink,
  FileText,
  Copy,
  Check,
  Shield,
  Search,
  X,
} from "lucide-react";
import certificatesData, { CertificateData } from "@/data/certificates";
import { GlowCard } from "@/components/ui/GlowCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useToast } from "@/components/ui/Toast";
import { useReducedMotionSafe } from "@/lib/hooks";

interface CertificatesProps {
  onOpenCertificate: (
    cert: CertificateData,
    tab?: "certificate" | "story" | "presentation" | "verification"
  ) => void;
}

const CATEGORIES = [
  "All",
  "Data Analytics",
  "Machine Learning",
  "Hackathons & Competitions",
] as const;

const PEKKA_PROXY_STAGES = [
  { id: "01", label: "Role Policy" },
  { id: "02", label: "Injection Detect" },
  { id: "03", label: "PII / Secret Mask" },
  { id: "04", label: "Flow Quarantine" },
  { id: "05", label: "0–100 Risk Score" },
];

function PekkaProxyPipeline() {
  return (
    <div className="p-3.5 rounded-xl border border-[var(--accent-border)] bg-[var(--bg-0)] space-y-2.5">
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="inline-flex items-center gap-1.5 text-[var(--accent)] font-semibold">
          <Shield size={12} />
          PEKKA Guard · 5-Stage Security Proxy Pipeline
        </span>
        <span className="text-[var(--text-2)]">request inspection</span>
      </div>

      <div className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 font-mono text-[10px]">
        {PEKKA_PROXY_STAGES.map((stage, idx) => (
          <React.Fragment key={stage.id}>
            <div className="flex-1 min-w-[95px] px-2 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg-1)] text-center">
              <span className="text-[9px] text-[var(--text-2)] block">{stage.id}</span>
              <span className="text-[var(--text-0)] font-semibold block truncate">
                {stage.label}
              </span>
            </div>
            {idx < PEKKA_PROXY_STAGES.length - 1 && (
              <div
                aria-hidden="true"
                className="hidden sm:flex items-center justify-center w-4 shrink-0 text-[var(--accent)]"
              >
                →
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

export function Certificates({ onOpenCertificate }: CertificatesProps) {
  const reducedMotion = useReducedMotionSafe();
  const { pushToast } = useToast();
  const [activeTab, setActiveTab] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredCertificates = certificatesData.filter((cert) => {
    const matchesCat =
      activeTab === "All"
        ? true
        : activeTab === "Data Analytics"
        ? cert.category === "Data Science"
        : activeTab === "Machine Learning"
        ? cert.category === "Machine Learning" || cert.tags.includes("GenAI")
        : cert.category === "Hackathon" ||
          cert.tags.includes("Hackathon") ||
          cert.tags.includes("Competitive Coding") ||
          cert.tags.includes("Kaggle");

    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      cert.title.toLowerCase().includes(q) ||
      cert.organizedBy.toLowerCase().includes(q) ||
      cert.tags.some((t) => t.toLowerCase().includes(q)) ||
      (cert.teamName?.toLowerCase().includes(q) ?? false);

    return matchesCat && matchesSearch;
  });

  const handleCopyCredential = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    pushToast(`copied credential ID ${id}`, "success");
    window.setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section
      id="certificates"
      className="relative z-10 w-full py-16 px-4 sm:px-6 lg:px-8 xl:pl-8 xl:pr-16 2xl:pl-10 2xl:pr-20"
    >
      <SectionHeader
        index="05"
        label="CERTIFICATIONS & HACKATHONS"
        title="Certifications & Hackathons"
        subtitle="Verified official credentials, competitive hackathon builds, and industry data analytics simulations with inspectable documents."
        rightSlot={
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
            <div className="relative w-full sm:w-56">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-2)]" />
              <input
                type="text"
                aria-label="Search certificates"
                placeholder="Search credentials..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-7 py-2 rounded-xl border border-[var(--border)] bg-[var(--bg-1)] font-mono text-xs text-[var(--text-0)] placeholder:text-[var(--text-2)] focus:outline-none focus:border-[var(--accent)]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear certificate search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-2)] hover:text-[var(--text-0)]"
                >
                  <X size={12} />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-1)]">
              {CATEGORIES.map((cat) => {
                const active = activeTab === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveTab(cat)}
                    className={`relative px-3 py-1.5 rounded-lg font-mono text-xs transition-colors ${
                      active ? "text-[var(--on-accent)] font-bold" : "text-[var(--text-1)] hover:text-[var(--text-0)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="cert-filter-pill"
                        transition={
                          reducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 32 }
                        }
                        className="absolute inset-0 rounded-lg bg-[var(--accent)]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>
        }
      />

      {filteredCertificates.length === 0 ? (
        <GlowCard>
          <div className="p-8 text-center space-y-3">
            <h3 className="font-heading text-lg font-semibold text-[var(--text-0)]">
              No matching certificates found
            </h3>
            <p className="text-sm text-[var(--text-1)]">
              Try clearing your search query or switching back to All categories.
            </p>
            <div className="pt-1">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setActiveTab("All");
                  setSearchQuery("");
                }}
              >
                Show All Credentials
              </Button>
            </div>
          </div>
        </GlowCard>
      ) : (
      /* Timeline Connecting Certificate Cards */
      <div className="relative pl-6 sm:pl-9 space-y-6 before:content-[''] before:absolute before:left-[11px] sm:before:left-[15px] before:top-6 before:bottom-6 before:w-[1px] before:bg-[var(--border-strong)]">
        {filteredCertificates.map((cert) => {
          const isHackathon =
            cert.category === "Hackathon" || cert.category === "Machine Learning";
          const isPekka = cert.id === "clash-of-commits-2026";

          return (
            <div key={cert.id} className="relative">
              {/* Timeline Node on Rail */}
              <span
                aria-hidden="true"
                className="absolute -left-6 sm:-left-9 top-7 w-[22px] sm:w-[30px] flex items-center justify-center"
              >
                <span className="w-3 h-3 rounded-full bg-[var(--bg-0)] border-2 border-[var(--accent)] flex items-center justify-center">
                  <span className="w-1 h-1 rounded-full bg-[var(--accent)]" />
                </span>
              </span>

              <GlowCard>
                {/* Header strip */}
                <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-2.5 border-b border-[var(--border)] bg-[var(--bg-1)]/90 font-mono text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    {/* Verified badge */}
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] text-[10px] font-semibold">
                      <Check size={10} />
                      <span>Verified Official Credential</span>
                    </span>
                  </div>

                  {cert.credentialId ? (
                    <button
                      type="button"
                      onClick={() => handleCopyCredential(cert.credentialId!)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md border border-[var(--border)] bg-[var(--bg-0)] text-[11px] text-[var(--text-1)] hover:border-[var(--green)]/50 hover:text-[var(--green)] transition-colors"
                      title="Copy Credential ID"
                    >
                      {copiedId === cert.credentialId ? (
                        <Check size={11} className="text-[var(--green)]" />
                      ) : (
                        <Copy size={11} />
                      )}
                      <span className="tabular-nums">{cert.credentialId}</span>
                    </button>
                  ) : (
                    <span className="text-[11px] text-[var(--text-2)]">{cert.shortOrg}</span>
                  )}
                </div>

                <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Left: Thumbnail with Scan-Line Hover */}
                  <div className="lg:col-span-5 space-y-3">
                    <button
                      type="button"
                      data-cursor="inspect"
                      onClick={() => onOpenCertificate(cert, "certificate")}
                      className="relative w-full rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--bg-0)] group/img block text-left"
                      aria-label={`Inspect ${cert.title} certificate`}
                    >
                      <Image
                        src={cert.imageAsset}
                        alt={`${cert.title} Certificate`}
                        width={800}
                        height={560}
                        className="w-full h-auto object-contain block transition-transform duration-300 group-hover/img:scale-[1.02]"
                      />
                      {!reducedMotion && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 h-[2px] -top-2 bg-gradient-to-r from-transparent via-[#00F5A0] to-transparent shadow-[0_0_12px_#00F5A0] opacity-0 group-hover/img:opacity-90 group-hover/img:translate-y-[260px] transition-all duration-1000 ease-in-out"
                        />
                      )}
                      <div className="absolute inset-0 bg-[#030712]/72 bg-overlay-scrim opacity-0 group-hover/img:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1.5">
                        <Eye size={22} className="text-[#00F5A0] overlay-scrim-text" />
                        <span className="font-mono text-xs font-bold text-[#E6F1FF] overlay-scrim-text">
                          Inspect Certificate / Zoom
                        </span>
                      </div>
                    </button>

                    <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-2)] px-1">
                      <span className="inline-flex items-center gap-1.5 text-[var(--green)]">
                        <ShieldCheck size={13} />
                        Verified Official Credential
                      </span>
                      <span className="tabular-nums">{cert.formattedDate}</span>
                    </div>
                  </div>

                  {/* Right: Metadata, 5-Stage Proxy Pipeline (PEKKA), Stats, Teammates & Actions */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge category="data">{cert.rankBadge}</Badge>
                      <Badge category="web">
                        {cert.teamLabel ?? (cert.teamName ? `Team ${cert.teamName}` : "Individual")}
                      </Badge>
                      <Badge category="neutral">{cert.formattedDate}</Badge>
                    </div>

                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-0)] tracking-tight">
                        {cert.title}
                      </h3>
                      <p className="font-mono text-xs text-[var(--blue)] mt-1">
                        {cert.organizedBy} • {cert.departmentOrganizer}
                      </p>
                    </div>

                    <p className="text-sm text-[var(--text-1)] leading-relaxed">
                      {cert.summary}
                    </p>

                    {isPekka && <PekkaProxyPipeline />}

                    {/* 4-Column Mono Stats Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-[11px]">
                      {cert.technicalDetails.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="p-2.5 rounded-lg bg-[var(--bg-0)]/90 border border-[var(--border)]"
                        >
                          <span className="text-[10px] text-[var(--text-2)] block truncate">
                            {m.label}
                          </span>
                          <span className="font-bold text-[var(--text-0)] truncate block mt-0.5 tabular-nums">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Highlight Quote */}
                    <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]/80 space-y-1.5">
                      <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-[var(--green)]">
                        {isHackathon && <Sparkles size={13} />}
                        <span>{cert.highlightBox.title}</span>
                      </div>
                      <p className="text-xs text-[var(--text-1)] leading-relaxed">
                        {cert.highlightBox.text}
                      </p>
                    </div>

                    {/* Teammates */}
                    {cert.teammates.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
                        <span className="inline-flex items-center gap-1 text-[var(--blue)] mr-1">
                          <Users size={13} />
                          Worked with:
                        </span>
                        {cert.teammates.map((member) => (
                          <Badge key={member} category="web" className="text-[11px]">
                            {member}
                          </Badge>
                        ))}
                      </div>
                    )}

                    {/* Tech & Event Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {cert.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md border border-[var(--border)] bg-[var(--bg-0)]/80 font-mono text-[10px] text-[var(--text-1)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => onOpenCertificate(cert, "certificate")}
                      >
                        <Eye size={13} />
                        Inspect Certificate
                      </Button>

                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => onOpenCertificate(cert, "story")}
                      >
                        <Sparkles size={13} className="text-[var(--blue)]" />
                        {cert.storyButtonLabel}
                      </Button>

                      {cert.presentationPdf && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onOpenCertificate(cert, "presentation")}
                        >
                          <FileText size={13} className="text-[var(--blue)]" />
                          {cert.presentationPdf.label}
                        </Button>
                      )}

                      {cert.externalLinks?.map((link) => (
                        <Button
                          key={link.url}
                          variant="command"
                          size="sm"
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <ExternalLink size={13} />
                          {link.label}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </GlowCard>
            </div>
          );
        })}
      </div>
      )}
    </section>
  );
}
