"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Info, AlertTriangle, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useReducedMotionSafe } from "@/lib/hooks";

export type ToastTone = "success" | "info" | "warning";

interface ToastItem {
  id: number;
  message: string;
  tone: ToastTone;
  timestamp: string;
}

interface ToastContextValue {
  pushToast: (message: string, tone?: ToastTone) => void;
}

const ToastContext = createContext<ToastContextValue>({
  pushToast: () => {},
});

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const reducedMotion = useReducedMotionSafe();

  const pushToast = useCallback((message: string, tone: ToastTone = "success") => {
    const id = Date.now() + Math.random();
    const now = new Date();
    const timestamp = `${String(now.getHours()).padStart(2, "0")}:${String(
      now.getMinutes()
    ).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;

    setToasts((prev) => [...prev.slice(-3), { id, message, tone, timestamp }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3200);
  }, []);

  const dismiss = (id: number) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <ToastContext.Provider value={{ pushToast }}>
      {children}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="fixed bottom-10 right-4 sm:right-6 z-[70] flex flex-col gap-2 max-w-sm pointer-events-none"
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.96 }}
              animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.18 }}
              className={cn(
                "pointer-events-auto flex items-center gap-2 px-3.5 py-2.5 rounded-xl border bg-[var(--bg-1)]/95 backdrop-blur-xl shadow-2xl font-mono text-xs",
                toast.tone === "success" && "border-[var(--green)]/45 text-[var(--green)]",
                toast.tone === "info" && "border-[var(--blue)]/45 text-[var(--blue)]",
                toast.tone === "warning" && "border-[var(--blue-deep)]/55 text-[var(--blue)]"
              )}
            >
              <span className="text-[10px] text-[var(--text-2)] tabular-nums shrink-0">
                [{toast.timestamp}]
              </span>
              {toast.tone === "success" && <Check size={13} className="shrink-0" />}
              {toast.tone === "info" && <Info size={13} className="shrink-0" />}
              {toast.tone === "warning" && <AlertTriangle size={13} className="shrink-0" />}
              <span className="text-[var(--text-0)] flex-1">{toast.message}</span>
              <button
                type="button"
                onClick={() => dismiss(toast.id)}
                aria-label="Dismiss notification"
                className="text-[var(--text-2)] hover:text-[var(--text-0)] p-0.5 rounded"
              >
                <X size={12} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
