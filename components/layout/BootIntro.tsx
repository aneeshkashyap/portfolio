"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal } from "lucide-react";
import { useReducedMotionSafe } from "@/lib/hooks";

const BOOT_STORAGE_KEY = "ak_terminal_boot_seen_v2";

export function BootIntro() {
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
    const t1 = window.setTimeout(() => setStep(1), 280);
    const t2 = window.setTimeout(() => setStep(2), 620);
    const t3 = window.setTimeout(() => setStep(3), 980);
    const t4 = window.setTimeout(() => setVisible(false), 1450);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVisible(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(t0);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.24, ease: "easeOut" }}
          onClick={() => setVisible(false)}
          role="dialog"
          aria-label="Portfolio terminal boot sequence"
          className="fixed inset-0 z-[100] bg-[#050A10] flex items-center justify-center p-4 cursor-pointer"
        >
          <div className="w-full max-w-md rounded-xl border border-[rgba(56,189,248,0.25)] bg-[#0A121C] p-5 shadow-2xl font-mono text-xs space-y-2.5">
            <div className="flex items-center justify-between border-b border-[rgba(56,189,248,0.14)] pb-2 text-[#5B7088]">
              <span className="flex items-center gap-1.5 text-[#10F5A0]">
                <Terminal size={13} />
                data-terminal ~ boot
              </span>
              <span className="text-[10px]">click / Esc to skip</span>
            </div>

            <div className="text-[#9FB3C8]">
              <span className="text-[#10F5A0]">&gt;</span> loading datasets...
              {step >= 1 && <span className="text-[#10F5A0] ml-2">✓</span>}
            </div>

            {step >= 1 && (
              <div className="text-[#9FB3C8]">
                <span className="text-[#22D3EE]">&gt;</span> cleaning records...
                {step >= 2 && <span className="text-[#10F5A0] ml-2">✓</span>}
              </div>
            )}

            {step >= 2 && (
              <div className="text-[#E6F1FF]">
                <span className="text-[#3B82F6]">&gt;</span> rendering dashboard...
                {step >= 3 && <span className="text-[#10F5A0] ml-2 font-bold">✓ ready</span>}
              </div>
            )}

            <div className="h-1 w-full rounded-full bg-[#101B29] overflow-hidden mt-2">
              <motion.div
                initial={{ width: "12%" }}
                animate={{
                  width: step >= 3 ? "100%" : step >= 2 ? "76%" : step >= 1 ? "45%" : "18%",
                }}
                transition={{ duration: 0.25 }}
                className="h-full bg-signature-gradient"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
