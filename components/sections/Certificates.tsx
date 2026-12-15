"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ShieldCheck,
  Users,
  Eye,
  Sparkles,
  ExternalLink,
  FileText,
  Copy,
  Check,
  GitCommitHorizontal,
} from "lucide-react";
import certificatesData, { CertificateData } from "@/data/certificates";
import { Panel } from "@/components/ui/Panel";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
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

export function Certificates({ onOpenCertificate }: CertificatesProps) {
  const reducedMotion = useReducedMotionSafe();
  const { pushToast } = useToast();
  const [activeTab, setActiveTab] = useState<string>("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [tiltState, setTiltState] = useState<{
    id: string;
    rx: number;
    ry: number;
    gx: number;
    gy: number;
  } | null>(null);

  const filteredCertificates = certificatesData.filter((cert) => {
    if (activeTab === "All") return true;
    if (activeTab === "Data Analytics") return cert.category === "Data Science";
    if (activeTab === "Machine Learning")
      return cert.category === "Machine Learning" || cert.tags.includes("GenAI");
    if (activeTab === "Hackathons & Competitions")
      return (
        cert.category === "Hackathon" ||
        cert.tags.includes("Hackathon") ||
        cert.tags.includes("Competitive Coding") ||
        cert.tags.includes("Kaggle")
      );
    return true;
  });

  const handleCopyCredential = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    pushToast(`copied credential ID ${id}`, "success");
    window.setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>, id: string) => {
    if (reducedMotion) return;
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTiltState({
      id,
      rx: (0.5 - py) * 6,
      ry: (px - 0.5) * 6,
      gx: px * 100,
      gy: py * 100,
    });
  };

  return (
    <section
      id="certificates"
      className="relative z-10 w-full max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-10"
    >
      {/* Header & Filter Chips */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
        <div>
          <span className="font-mono text-xs text-[#34D399] block mb-1.5">
            {"// 05_CERTIFICATIONS_AND_HACKATHONS"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Certifications &amp; Hackathons
          </h2>
          <p className="text-sm text-[var(--text-secondary)] mt-1.5 max-w-2xl">
            Verified academic credentials, competitive hackathon builds, and industry data analytics simulations with inspectable documents.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          {CATEGORIES.map((cat) => (
            <Chip
              key={cat}
              active={activeTab === cat}
              layoutId="cert-filter-pill"
              onClick={() => setActiveTab(cat)}
              className="px-3 py-1.5 text-xs"
            >
              {cat}
            </Chip>
          ))}
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 gap-6">
        {filteredCertificates.map((cert) => {
          const isTilted = tiltState?.id === cert.id;
          const isHackathon =
            cert.category === "Hackathon" || cert.category === "Machine Learning";

          return (
            <div
              key={cert.id}
              onMouseMove={(e) => handleCardMove(e, cert.id)}
              onMouseLeave={() => setTiltState(null)}
              style={
                isTilted && !reducedMotion
                  ? {
                      transform: `perspective(1200px) rotateX(${tiltState.rx.toFixed(2)}deg) rotateY(${tiltState.ry.toFixed(2)}deg)`,
                      transition: "transform 120ms ease-out",
                    }
                  : {
                      transform: "perspective(1200px) rotateX(0deg) rotateY(0deg)",
                      transition: "transform 250ms ease-out",
                    }
              }
              className="relative"
            >
              {isTilted && !reducedMotion && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl z-20 opacity-25"
                  style={{
                    background: `radial-gradient(420px circle at ${tiltState.gx}% ${tiltState.gy}%, rgba(34,211,238,0.22), transparent 60%)`,
                  }}
                />
              )}

              <Panel
                title={`${cert.id}.cert`}
                status="✓ VERIFIED CREDENTIAL"
                statusTone="emerald"
                rightSlot={
                  cert.credentialId ? (
                    <button
                      type="button"
                      onClick={() => handleCopyCredential(cert.credentialId!)}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] font-mono text-[10px] text-[var(--text-secondary)] hover:text-[#22D3EE]"
                      title="Copy Credential ID"
                    >
                      {copiedId === cert.credentialId ? (
                        <Check size={10} className="text-[#34D399]" />
                      ) : (
                        <Copy size={10} />
                      )}
                      <span>{cert.credentialId}</span>
                    </button>
                  ) : (
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">
                      {cert.shortOrg}
                    </span>
                  )
                }
                bodyClassName="p-5 sm:p-6"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Left: Inspectable Certificate Preview */}
                  <div className="lg:col-span-5 space-y-3">
                    <button
                      type="button"
                      data-cursor="inspect"
                      onClick={() => onOpenCertificate(cert, "certificate")}
                      className="relative w-full rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-black/30 group block text-left"
                      aria-label={`Inspect ${cert.title} certificate`}
                    >
                      <Image
                        src={cert.imageAsset}
                        alt={`${cert.title} Certificate`}
                        width={800}
                        height={560}
                        className="w-full h-auto object-contain block transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1.5">
                        <Eye size={22} className="text-[#34D399]" />
                        <span className="font-mono text-xs font-bold text-white">
                          Click to Inspect / Zoom
                        </span>
                      </div>
                    </button>

                    <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)] px-1">
                      <span className="inline-flex items-center gap-1.5 text-[#34D399]">
                        <ShieldCheck size={13} />
                        Verified Official Credential
                      </span>
                      <span>{cert.formattedDate}</span>
                    </div>
                  </div>

                  {/* Right: Metadata, Build Log / Summary, Teammates & Actions */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <Chip tone="emerald">{cert.rankBadge}</Chip>
                      <Chip tone="cyan">
                        {cert.teamLabel ?? (cert.teamName ? `Team ${cert.teamName}` : "Individual")}
                      </Chip>
                      <Chip tone="neutral">{cert.formattedDate}</Chip>
                    </div>

                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] tracking-tight">
                        {cert.title}
                      </h3>
                      <p className="font-mono text-xs text-[#22D3EE] mt-1">
                        {cert.organizedBy} • {cert.departmentOrganizer}
                      </p>
                    </div>

                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {cert.summary}
                    </p>

                    {/* Mini Build Log Timeline for Hackathons */}
                    {isHackathon && (
                      <div className="p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] space-y-2">
                        <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#22D3EE]">
                          <GitCommitHorizontal size={13} />
                          <span>Build Log Timeline</span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-[11px]">
                          {cert.technicalDetails.metrics.map((m) => (
                            <div key={m.label} className="p-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                              <span className="text-[10px] text-[var(--text-muted)] block">{m.label}</span>
                              <span className="font-bold text-[var(--text-primary)] truncate block">
                                {m.value}
                              </span>
                            </div>
                          ))}
                        </div>
                        <p className="font-mono text-[11px] text-[var(--text-secondary)] pt-1">
                          &ldquo;{cert.highlightBox.text}&rdquo;
                        </p>
                      </div>
                    )}

                    {!isHackathon && (
                      <div className="p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] space-y-1.5">
                        <span className="font-mono text-[11px] font-bold text-[#22D3EE] block">
                          {cert.highlightBox.title}
                        </span>
                        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                          {cert.highlightBox.text}
                        </p>
                      </div>
                    )}

                    {/* Collaborators */}
                    {cert.teammates.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
                        <span className="inline-flex items-center gap-1 text-[#A78BFA] mr-1">
                          <Users size={13} />
                          Worked with:
                        </span>
                        {cert.teammates.map((member) => (
                          <Chip key={member} tone="violet" className="text-[11px]">
                            {member}
                          </Chip>
                        ))}
                      </div>
                    )}

                    {/* Tech & Event Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {cert.tags.map((tag) => (
                        <Chip key={tag} tone="neutral" className="text-[10px] px-2 py-0.5">
                          {tag}
                        </Chip>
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
                        variant="ghost"
                        size="sm"
                        onClick={() => onOpenCertificate(cert, "story")}
                      >
                        <Sparkles size={13} className="text-[#22D3EE]" />
                        {cert.storyButtonLabel}
                      </Button>

                      {cert.presentationPdf && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onOpenCertificate(cert, "presentation")}
                        >
                          <FileText size={13} className="text-[#A78BFA]" />
                          {cert.presentationPdf.label}
                        </Button>
                      )}

                      {cert.externalLinks?.map((link) => (
                        <Button
                          key={link.url}
                          variant="terminal"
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
              </Panel>
            </div>
          );
        })}
      </div>
    </section>
  );
}
