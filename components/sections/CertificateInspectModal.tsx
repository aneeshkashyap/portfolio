"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Download,
  Copy,
  Check,
  ShieldCheck,
  ExternalLink,
  FileText,
  Users,
  Award,
} from "lucide-react";
import { CertificateData } from "@/data/certificates";
import { Modal } from "@/components/ui/Modal";
import { Chip } from "@/components/ui/Chip";
import { useToast } from "@/components/ui/Toast";

interface CertificateInspectModalProps {
  certificates: CertificateData[];
  selectedIndex: number | null;
  initialTab?: "certificate" | "story" | "presentation" | "verification";
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

export function CertificateInspectModal({
  certificates,
  selectedIndex,
  initialTab = "certificate",
  onChangeIndex,
  onClose,
}: CertificateInspectModalProps) {
  const { pushToast } = useToast();
  const [activeTab, setActiveTab] = useState<
    "certificate" | "story" | "presentation" | "verification"
  >(initialTab);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [copiedId, setCopiedId] = useState(false);

  const isOpen = selectedIndex !== null && certificates[selectedIndex] !== undefined;
  const cert = isOpen ? certificates[selectedIndex] : null;

  const switchIndex = (nextIdx: number) => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setCopiedId(false);
    onChangeIndex(nextIdx);
  };

  useEffect(() => {
    if (!isOpen || selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setZoom(1);
        setPan({ x: 0, y: 0 });
        setCopiedId(false);
        onChangeIndex((selectedIndex + 1) % certificates.length);
      } else if (e.key === "ArrowLeft") {
        setZoom(1);
        setPan({ x: 0, y: 0 });
        setCopiedId(false);
        onChangeIndex((selectedIndex - 1 + certificates.length) % certificates.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, selectedIndex, certificates.length, onChangeIndex]);

  if (!cert || selectedIndex === null) return null;

  const handleCopyId = () => {
    if (!cert.credentialId) return;
    navigator.clipboard.writeText(cert.credentialId);
    setCopiedId(true);
    pushToast(`copied credential ID ${cert.credentialId}`, "success");
    window.setTimeout(() => setCopiedId(false), 2000);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      labelledBy="cert-modal-title"
      maxWidthClass="max-w-5xl"
    >
      {/* Top Bar */}
      <div className="p-4 border-b border-[var(--border-subtle)] bg-[var(--bg-inset)] flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="p-2 rounded-xl border border-[#34D399]/30 bg-[#34D399]/10 text-[#34D399]">
            <Award size={18} />
          </div>
          <div className="min-w-0">
            <h3
              id="cert-modal-title"
              className="font-mono text-sm sm:text-base font-bold text-[var(--text-primary)] truncate"
            >
              {cert.title}
            </h3>
            <p className="font-mono text-[11px] text-[var(--text-muted)] truncate">
              {cert.formattedDate} · {cert.shortOrg}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <button
            type="button"
            onClick={() => setActiveTab("certificate")}
            className={`px-2.5 py-1 rounded-lg font-mono text-xs transition-colors ${
              activeTab === "certificate"
                ? "bg-[#34D399]/20 text-[#34D399] font-semibold"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            Certificate
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("story")}
            className={`px-2.5 py-1 rounded-lg font-mono text-xs transition-colors ${
              activeTab === "story"
                ? "bg-[#22D3EE]/20 text-[#22D3EE] font-semibold"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            {cert.caseStudyTabLabel}
          </button>
          {cert.presentationPdf && (
            <button
              type="button"
              onClick={() => setActiveTab("presentation")}
              className={`px-2.5 py-1 rounded-lg font-mono text-xs transition-colors ${
                activeTab === "presentation"
                  ? "bg-[#A78BFA]/20 text-[#A78BFA] font-semibold"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {cert.presentationPdf.label}
            </button>
          )}
          <button
            type="button"
            onClick={() => setActiveTab("verification")}
            className={`px-2.5 py-1 rounded-lg font-mono text-xs transition-colors ${
              activeTab === "verification"
                ? "bg-[#34D399]/20 text-[#34D399] font-semibold"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            Verification
          </button>
        </div>

        {/* Prev / Next + Download + Close */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => switchIndex((selectedIndex - 1 + certificates.length) % certificates.length)}
            aria-label="Previous certificate"
            title="Previous certificate (Left arrow)"
            className="p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <ChevronLeft size={15} />
          </button>
          <button
            type="button"
            onClick={() => switchIndex((selectedIndex + 1) % certificates.length)}
            aria-label="Next certificate"
            title="Next certificate (Right arrow)"
            className="p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <ChevronRight size={15} />
          </button>
          <a
            href={cert.imageAsset}
            download={cert.downloadFilename}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#34D399]/40 bg-[#34D399]/15 text-[#34D399] font-mono text-xs font-semibold"
          >
            <Download size={13} />
            <span className="hidden sm:inline">Download</span>
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
        {activeTab === "certificate" && (
          <div className="space-y-4">
            {/* Zoom & Pan Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] font-mono text-xs">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                  aria-label="Zoom out"
                  className="p-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:text-[#22D3EE]"
                >
                  <ZoomOut size={14} />
                </button>
                <span className="tabular-nums text-[var(--text-secondary)]">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
                  aria-label="Zoom in"
                  className="p-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:text-[#22D3EE]"
                >
                  <ZoomIn size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setZoom(1);
                    setPan({ x: 0, y: 0 });
                  }}
                  aria-label="Reset zoom"
                  className="p-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:text-[#34D399]"
                >
                  <RotateCcw size={14} />
                </button>
              </div>
              <span className="text-[11px] text-[var(--text-muted)]">
                {zoom > 1 ? "Drag image to pan · ←/→ switch certificates" : "Zoom to pan · ←/→ switch certificates"}
              </span>
            </div>

            {/* Pan/Zoom Viewport */}
            <div
              data-cursor={zoom > 1 ? "drag" : "inspect"}
              onMouseDown={(e) => {
                if (zoom <= 1) return;
                setDragging(true);
                setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
              }}
              onMouseMove={(e) => {
                if (!dragging || zoom <= 1) return;
                setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
              }}
              onMouseUp={() => setDragging(false)}
              onMouseLeave={() => setDragging(false)}
              className="w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-black/40 flex items-center justify-center p-2 select-none"
            >
              <Image
                src={cert.imageAsset}
                alt={`${cert.title} Official Certificate`}
                width={1200}
                height={850}
                draggable={false}
                style={{
                  transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                  transition: dragging ? "none" : "transform 150ms ease-out",
                }}
                className="max-h-[60vh] w-auto object-contain rounded-lg"
              />
            </div>

            {/* Credential Sub-bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] font-mono text-xs">
              <div className="flex items-center gap-2 text-[#34D399]">
                <ShieldCheck size={16} />
                <span>Verified Official Credential</span>
                {cert.credentialId && (
                  <span className="text-[var(--text-secondary)] ml-2 select-all">
                    ID: {cert.credentialId}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {cert.credentialId && (
                  <button
                    type="button"
                    onClick={handleCopyId}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs"
                  >
                    {copiedId ? <Check size={12} className="text-[#34D399]" /> : <Copy size={12} />}
                    {copiedId ? "Copied" : "Copy ID"}
                  </button>
                )}
                {cert.externalLinks?.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#22D3EE]/40 bg-[#22D3EE]/15 text-[#22D3EE] text-xs font-semibold"
                  >
                    <ExternalLink size={12} />
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "story" && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {cert.snapshotMetrics.map((m) => (
                <div
                  key={m.label}
                  className="p-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] font-mono"
                >
                  <span className="text-[10px] text-[var(--text-muted)] block">{m.label}</span>
                  <span className="text-base font-bold text-[var(--text-primary)] block mt-0.5">
                    {m.value}
                  </span>
                  <span className="text-[10px] text-[var(--text-muted)]">{m.sublabel}</span>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] space-y-3 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              <h4 className="font-mono text-xs font-bold uppercase text-[#22D3EE]">
                {cert.narrativeTitle ?? "Experience & Execution"}
              </h4>
              <p>{cert.narrativeStory.overview}</p>
              <p>
                <strong className="text-[var(--text-primary)]">Challenge:</strong>{" "}
                {cert.narrativeStory.theChallenge}
              </p>
              <p>
                <strong className="text-[var(--text-primary)]">Process:</strong>{" "}
                {cert.narrativeStory.theProcess}
              </p>
              <p>
                <strong className="text-[var(--text-primary)]">Solution:</strong>{" "}
                {cert.narrativeStory.theSolution}
              </p>
              <p className="text-[#34D399] font-medium">{cert.narrativeStory.theResult}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] space-y-2">
                <h5 className="font-mono text-xs font-bold text-[#22D3EE]">
                  {cert.highlightsSectionTitle}
                </h5>
                <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                  {cert.technicalDetails.featureEngineeringHighlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[#22D3EE]">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] space-y-2">
                <h5 className="font-mono text-xs font-bold text-[#34D399]">
                  {cert.takeawaysSectionTitle}
                </h5>
                <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                  {cert.technicalDetails.keyTakeaways.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[#34D399]">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {cert.teammates.length > 0 && (
              <div className="p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] flex flex-wrap items-center gap-2 font-mono text-xs">
                <Users size={14} className="text-[#A78BFA]" />
                <span className="text-[var(--text-muted)]">Collaborators:</span>
                <Chip tone="cyan">{cert.recipientName}</Chip>
                {cert.teammates.map((member) => (
                  <Chip key={member} tone="violet">
                    {member}
                  </Chip>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "presentation" && cert.presentationPdf && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] font-mono text-xs">
              <div className="flex items-center gap-2 text-[#A78BFA]">
                <FileText size={15} />
                <span>{cert.presentationPdf.label}</span>
                {cert.presentationPdf.pages && (
                  <Chip tone="violet">{cert.presentationPdf.pages} Slides</Chip>
                )}
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={cert.presentationPdf.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                >
                  <ExternalLink size={12} />
                  Open PDF
                </a>
                <a
                  href={cert.presentationPdf.url}
                  download={cert.presentationPdf.filename}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#A78BFA]/40 bg-[#A78BFA]/15 text-[#A78BFA] font-semibold"
                >
                  <Download size={12} />
                  Download PDF
                </a>
              </div>
            </div>
            <iframe
              src={cert.presentationPdf.url}
              title={`${cert.title} Pitch Deck`}
              className="w-full h-[62vh] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)]"
            />
          </div>
        )}

        {activeTab === "verification" && (
          <div className="space-y-4 font-mono text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)]">
                <span className="text-[10px] text-[var(--text-muted)] block">Recipient</span>
                <span className="text-sm font-bold text-[var(--text-primary)]">{cert.recipientName}</span>
                <span className="text-[11px] text-[var(--text-secondary)] block">
                  {cert.department}, {cert.yearOfStudy}
                </span>
              </div>
              <div className="p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)]">
                <span className="text-[10px] text-[var(--text-muted)] block">Issuing Authority</span>
                <span className="text-sm font-bold text-[var(--text-primary)]">{cert.issuingAuthority}</span>
                <span className="text-[11px] text-[var(--text-secondary)] block">
                  {cert.departmentOrganizer}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {cert.signatories.map((sig) => (
                <div
                  key={sig.name}
                  className="p-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] flex items-center justify-between gap-2"
                >
                  <div>
                    <span className="font-bold text-[var(--text-primary)] block">{sig.name}</span>
                    <span className="text-[10px] text-[var(--text-muted)]">
                      {sig.role}, {sig.organization}
                    </span>
                  </div>
                  <Check size={14} className="text-[#34D399] shrink-0" />
                </div>
              ))}
            </div>

            <div className="p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] flex flex-wrap items-center justify-between gap-2">
              <span className="text-[#34D399] font-semibold">
                {cert.credentialId ?? cert.verificationNote ?? `${cert.event} · ${cert.formattedDate}`}
              </span>
              {cert.credentialId && (
                <button
                  type="button"
                  onClick={handleCopyId}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                >
                  {copiedId ? <Check size={12} className="text-[#34D399]" /> : <Copy size={12} />}
                  {copiedId ? "Copied" : "Copy"}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
