"use client";

import React, { useEffect, useState } from "react";
import { useReducedMotionSafe } from "@/lib/hooks";

interface TypewriterProps {
  phrases: string[];
  className?: string;
}

export function Typewriter({ phrases, className = "" }: TypewriterProps) {
  const reducedMotion = useReducedMotionSafe();
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(phrases[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion || phrases.length === 0) return;
    const activePhrase = phrases[phraseIdx];
    const delay = deleting ? 36 : charCount === activePhrase.length ? 1700 : 58;

    const timer = window.setTimeout(() => {
      if (!deleting) {
        if (charCount < activePhrase.length) {
          setCharCount((c) => c + 1);
        } else {
          setDeleting(true);
        }
      } else if (charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setDeleting(false);
        setPhraseIdx((i) => (i + 1) % phrases.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [phrases, phraseIdx, charCount, deleting, reducedMotion]);

  const text = reducedMotion ? phrases.join(" · ") : phrases[phraseIdx]?.slice(0, charCount) ?? "";

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span>{text}</span>
      {!reducedMotion && (
        <span
          aria-hidden="true"
          className="inline-block w-2 h-5 bg-[var(--green)] animate-pulse"
        />
      )}
    </span>
  );
}
