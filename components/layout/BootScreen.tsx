"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal } from "lucide-react";
import { useReducedMotionSafe } from "@/lib/hooks";

const BOOT_STORAGE_KEY = "ak_workstation_boot_seen";

export function BootScreen() {
  const reducedMotion = useReducedMotionSafe();
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    try {
      if (sessionStorage.getItem(BOOT_STORAGE_KEY) === "1") return;
      sessionStorage.setItem(BOOT_STORAGE_KEY, "1");
    } catch {
      return;
    }

    const t0 = window.setTimeout(() => setVisible(true), 0);
    const t1 = window.setTimeout(() => setStep(1), 220);
    const t2 = window.setTimeout(() => setStep(2), 520);
    const t3 = window.setTimeout(() => setVisible(false), 1050);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVisible(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(t0);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => setVisible(false)}
          role="dialog"
          aria-label="Portfolio initialization"
          className="fixed inset-0 z-[100] bg-[#0A0E14] flex items-center justify-center p-4 cursor-pointer"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#1C2433] bg-[#0F1520] p-5 shadow-2xl font-mono text-xs space-y-2.5">
            <div className="flex items-center justify-between border-b border-[#1C2433] pb-2 text-[#7B8AA1]">
              <span className="flex items-center gap-1.5 text-[#22D3EE]">
                <Terminal size={13} />
                ak-workstation ~ boot
              </span>
              <span className="text-[10px]">click / Esc to skip</span>
            </div>

            <div className="text-[#B4C0D3]">
              <span className="text-[#22D3EE]">&gt;_</span> Initializing portfolio...
              {step >= 1 && <span className="text-[#34D399] ml-2">✓ data loaded</span>}
            </div>

            {step >= 1 && (
              <div className="text-[#B4C0D3]">
                <span className="text-[#22D3EE]">&gt;_</span> Mounting EDA &amp; BI modules...
                {step >= 2 && <span className="text-[#34D399] ml-2">✓ ready</span>}
              </div>
            )}

            <div className="h-1 w-full rounded-full bg-[#1C2433] overflow-hidden mt-2">
              <motion.div
                initial={{ width: "15%" }}
                animate={{ width: step >= 2 ? "100%" : step >= 1 ? "65%" : "25%" }}
                transition={{ duration: 0.25 }}
                className="h-full bg-gradient-to-r from-[#22D3EE] to-[#34D399]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
