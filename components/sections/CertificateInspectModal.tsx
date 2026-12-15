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
import { Badge } from "@/components/ui/Badge";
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
      maxWidthClass="max-w-6xl"
    >
      {/* Top Bar */}
      <div className="p-4 border-b border-[var(--border)] bg-[var(--bg-0)] flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="p-2 rounded-xl border border-[var(--green)]/30 bg-[var(--green)]/10 text-[var(--green)]">
            <Award size={18} />
          </div>
          <div className="min-w-0">
            <h3
              id="cert-modal-title"
              className="font-mono text-sm sm:text-base font-bold text-[var(--text-0)] truncate"
            >
              {cert.title}
            </h3>
            <p className="font-mono text-[11px] text-[var(--text-2)] truncate">
              {cert.formattedDate} · {cert.shortOrg}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl border border-[var(--border)] bg-[var(--bg-1)]">
          <button
            type="button"
            onClick={() => setActiveTab("certificate")}
            className={`px-2.5 py-1 rounded-lg font-mono text-xs transition-colors ${
              activeTab === "certificate"
                ? "bg-[var(--green)]/15 text-[var(--green)] font-semibold"
                : "text-[var(--text-2)] hover:text-[var(--text-0)]"
            }`}
          >
            Inspect &amp; Story
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("story")}
            className={`px-2.5 py-1 rounded-lg font-mono text-xs transition-colors ${
              activeTab === "story"
                ? "bg-[var(--cyan)]/15 text-[var(--cyan)] font-semibold"
                : "text-[var(--text-2)] hover:text-[var(--text-0)]"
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
                  ? "bg-[var(--blue)]/15 text-[var(--blue)] font-semibold"
                  : "text-[var(--text-2)] hover:text-[var(--text-0)]"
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
                ? "bg-[var(--green)]/15 text-[var(--green)] font-semibold"
                : "text-[var(--text-2)] hover:text-[var(--text-0)]"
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
            className="p-2 rounded-lg border border-[var(--border)] bg-[var(--bg-1)] text-[var(--text-2)] hover:text-[var(--text-0)]"
          >
            <ChevronLeft size={15} />
          </button>
          <button
            type="button"
            onClick={() => switchIndex((selectedIndex + 1) % certificates.length)}
            aria-label="Next certificate"
            title="Next certificate (Right arrow)"
            className="p-2 rounded-lg border border-[var(--border)] bg-[var(--bg-1)] text-[var(--text-2)] hover:text-[var(--text-0)]"
          >
            <ChevronRight size={15} />
          </button>
          <a
            href={cert.imageAsset}
            download={cert.downloadFilename}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--green)]/40 bg-[var(--green)]/15 text-[var(--green)] font-mono text-xs font-semibold"
          >
            <Download size={13} />
            <span className="hidden sm:inline">Download</span>
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-lg border border-[var(--border)] bg-[var(--bg-1)] text-[var(--text-2)] hover:text-[var(--text-0)]"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 bg-[var(--bg-1)]">
        {activeTab === "certificate" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left Lightbox Zoom/Pan Viewport */}
            <div className="lg:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl border border-[var(--border)] bg-[var(--bg-0)] font-mono text-xs">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                    aria-label="Zoom out"
                    className="p-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-1)] hover:text-[var(--cyan)]"
                  >
                    <ZoomOut size={14} />
                  </button>
                  <span className="tabular-nums text-[var(--text-1)]">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
                    aria-label="Zoom in"
                    className="p-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-1)] hover:text-[var(--cyan)]"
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
                    className="p-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-1)] hover:text-[var(--green)]"
                  >
                    <RotateCcw size={14} />
                  </button>
                </div>
                <span className="text-[11px] text-[var(--text-2)]">
                  {zoom > 1 ? "Drag to pan · Esc closes" : "Zoom to pan · ←/→ switch"}
                </span>
              </div>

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
                className="w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[#050A10] flex items-center justify-center p-2 select-none"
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
                  className="max-h-[56vh] w-auto object-contain rounded-lg"
                />
              </div>

              {/* Credential Sub-bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)] font-mono text-xs">
                <div className="flex items-center gap-2 text-[var(--green)]">
                  <ShieldCheck size={16} />
                  <span>Verified Official Credential</span>
                  {cert.credentialId && (
                    <span className="text-[var(--text-1)] ml-1 select-all">
                      ID: {cert.credentialId}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {cert.credentialId && (
                    <button
                      type="button"
                      onClick={handleCopyId}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--border)] bg-[var(--bg-1)] text-xs text-[var(--text-1)] hover:text-[var(--green)]"
                    >
                      {copiedId ? <Check size={12} className="text-[var(--green)]" /> : <Copy size={12} />}
                      {copiedId ? "Copied" : "Copy ID"}
                    </button>
                  )}
                  {cert.externalLinks?.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--blue)]/40 bg-[var(--blue)]/15 text-[var(--cyan)] text-xs font-semibold"
                    >
                      <ExternalLink size={12} />
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Story Side Panel */}
            <div className="lg:col-span-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-0)]/90 p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2.5 font-mono text-xs">
                <span className="text-[var(--green)] font-bold">
                  {"// CREDENTIAL_STORY"}
                </span>
                <span className="text-[10px] text-[var(--text-2)]">{cert.rankBadge}</span>
              </div>

              <div className="space-y-2.5 text-xs text-[var(--text-1)] leading-relaxed">
                <p>{cert.narrativeStory.overview}</p>
                <p>
                  <strong className="text-[var(--text-0)]">Challenge:</strong>{" "}
                  {cert.narrativeStory.theChallenge}
                </p>
                <p>
                  <strong className="text-[var(--text-0)]">Solution:</strong>{" "}
                  {cert.narrativeStory.theSolution}
                </p>
                <p className="text-[var(--green)] font-medium">{cert.narrativeStory.theResult}</p>
              </div>

              <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
                {cert.snapshotMetrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-1)]"
                  >
                    <span className="text-[10px] text-[var(--text-2)] block">{m.label}</span>
                    <span className="font-bold text-[var(--text-0)] block mt-0.5 truncate">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>

              {cert.teammates.length > 0 && (
                <div className="pt-2 border-t border-[var(--border)] space-y-2">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--blue)]">
                    <Users size={13} />
                    <span>Collaborators</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <Badge category="data">{cert.recipientName}</Badge>
                    {cert.teammates.map((member) => (
                      <Badge key={member} category="web">
                        {member}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => setActiveTab("story")}
                className="w-full py-2 rounded-lg border border-[var(--border)] bg-[var(--bg-1)] hover:border-[var(--cyan)]/50 font-mono text-xs text-[var(--cyan)] transition-colors"
              >
                Open Full {cert.caseStudyTabLabel} →
              </button>
            </div>
          </div>
        )}

        {activeTab === "story" && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {cert.snapshotMetrics.map((m) => (
                <div
                  key={m.label}
                  className="p-3 rounded-xl border border-[var(--border)] bg-[var(--bg-0)] font-mono"
                >
                  <span className="text-[10px] text-[var(--text-2)] block">{m.label}</span>
                  <span className="text-base font-bold text-[var(--text-0)] block mt-0.5">
                    {m.value}
                  </span>
                  <span className="text-[10px] text-[var(--text-2)]">{m.sublabel}</span>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-0)] space-y-3 text-xs sm:text-sm text-[var(--text-1)] leading-relaxed">
              <h4 className="font-mono text-xs font-bold uppercase text-[var(--cyan)]">
                {cert.narrativeTitle ?? "Experience & Execution"}
              </h4>
              <p>{cert.narrativeStory.overview}</p>
              <p>
                <strong className="text-[var(--text-0)]">Challenge:</strong>{" "}
                {cert.narrativeStory.theChallenge}
              </p>
              <p>
                <strong className="text-[var(--text-0)]">Process:</strong>{" "}
                {cert.narrativeStory.theProcess}
              </p>
              <p>
                <strong className="text-[var(--text-0)]">Solution:</strong>{" "}
                {cert.narrativeStory.theSolution}
              </p>
              <p className="text-[var(--green)] font-medium">{cert.narrativeStory.theResult}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-0)] space-y-2">
                <h5 className="font-mono text-xs font-bold text-[var(--cyan)]">
                  {cert.highlightsSectionTitle}
                </h5>
                <ul className="space-y-1.5 text-xs text-[var(--text-1)]">
                  {cert.technicalDetails.featureEngineeringHighlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[var(--cyan)]">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-0)] space-y-2">
                <h5 className="font-mono text-xs font-bold text-[var(--green)]">
                  {cert.takeawaysSectionTitle}
                </h5>
                <ul className="space-y-1.5 text-xs text-[var(--text-1)]">
                  {cert.technicalDetails.keyTakeaways.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[var(--green)]">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {cert.teammates.length > 0 && (
              <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)] flex flex-wrap items-center gap-2 font-mono text-xs">
                <Users size={14} className="text-[var(--blue)]" />
                <span className="text-[var(--text-2)]">Collaborators:</span>
                <Badge category="data">{cert.recipientName}</Badge>
                {cert.teammates.map((member) => (
                  <Badge key={member} category="web">
                    {member}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "presentation" && cert.presentationPdf && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl border border-[var(--border)] bg-[var(--bg-0)] font-mono text-xs">
              <div className="flex items-center gap-2 text-[var(--blue)]">
                <FileText size={15} />
                <span>{cert.presentationPdf.label}</span>
                {cert.presentationPdf.pages && (
                  <Badge category="web">{cert.presentationPdf.pages} Slides</Badge>
                )}
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={cert.presentationPdf.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--border)] bg-[var(--bg-1)] text-[var(--text-0)]"
                >
                  <ExternalLink size={12} />
                  Open PDF
                </a>
                <a
                  href={cert.presentationPdf.url}
                  download={cert.presentationPdf.filename}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--blue)]/40 bg-[var(--blue)]/15 text-[var(--cyan)] font-semibold"
                >
                  <Download size={12} />
                  Download PDF
                </a>
              </div>
            </div>
            <iframe
              src={cert.presentationPdf.url}
              title={`${cert.title} Pitch Deck`}
              className="w-full h-[62vh] rounded-xl border border-[var(--border)] bg-[var(--bg-0)]"
            />
          </div>
        )}

        {activeTab === "verification" && (
          <div className="space-y-4 font-mono text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]">
                <span className="text-[10px] text-[var(--text-2)] block">Recipient</span>
                <span className="text-sm font-bold text-[var(--text-0)]">{cert.recipientName}</span>
                <span className="text-[11px] text-[var(--text-1)] block">
                  {cert.department}, {cert.yearOfStudy}
                </span>
              </div>
              <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)]">
                <span className="text-[10px] text-[var(--text-2)] block">Issuing Authority</span>
                <span className="text-sm font-bold text-[var(--text-0)]">{cert.issuingAuthority}</span>
                <span className="text-[11px] text-[var(--text-1)] block">
                  {cert.departmentOrganizer}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {cert.signatories.map((sig) => (
                <div
                  key={sig.name}
                  className="p-3 rounded-xl border border-[var(--border)] bg-[var(--bg-0)] flex items-center justify-between gap-2"
                >
                  <div>
                    <span className="font-bold text-[var(--text-0)] block">{sig.name}</span>
                    <span className="text-[10px] text-[var(--text-2)]">
                      {sig.role}, {sig.organization}
                    </span>
                  </div>
                  <Check size={14} className="text-[var(--green)] shrink-0" />
                </div>
              ))}
            </div>

            <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-0)] flex flex-wrap items-center justify-between gap-2">
              <span className="text-[var(--green)] font-semibold">
                {cert.credentialId ?? cert.verificationNote ?? `${cert.event} · ${cert.formattedDate}`}
              </span>
              {cert.credentialId && (
                <button
                  type="button"
                  onClick={handleCopyId}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--border)] bg-[var(--bg-1)]"
                >
                  {copiedId ? <Check size={12} className="text-[var(--green)]" /> : <Copy size={12} />}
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
