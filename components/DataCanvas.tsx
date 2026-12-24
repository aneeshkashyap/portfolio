"use client";

import React from "react";

/**
 * Clean matte background. This component intentionally renders no animated
 * particle network or cursor-reactive effects; the existing page composition
 * and all section interactions remain unchanged.
 */
export default function DataCanvas() {
  return (
    <div
      aria-hidden="true"
      className="portfolio-atmosphere fixed inset-0 pointer-events-none z-0"
    />
  );
}
