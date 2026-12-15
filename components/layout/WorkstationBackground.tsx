"use client";

import React from "react";
import { GridGlow } from "@/components/background/GridGlow";
import { NetworkCanvas } from "@/components/background/NetworkCanvas";

export function WorkstationBackground() {
  return (
    <>
      <GridGlow />
      <NetworkCanvas />
    </>
  );
}
