import type { Transition, Variants } from "framer-motion";

export const DURATION = {
  fast: 0.15,
  normal: 0.25,
  slow: 0.4,
  emphasis: 0.7,
} as const;

export const EASING = {
  easeOutExpo: [0.16, 1, 0.3, 1] as const,
  easeInOut: [0.4, 0, 0.2, 1] as const,
};

export const SPRING = {
  snappy: { type: "spring", stiffness: 420, damping: 32 } satisfies Transition,
  gentle: { type: "spring", stiffness: 260, damping: 28 } satisfies Transition,
  cursorDot: { stiffness: 900, damping: 45, mass: 0.25 },
  cursorRing: { stiffness: 320, damping: 28, mass: 0.5 },
} as const;

export const STAGGER = {
  tight: 0.04,
  normal: 0.07,
  relaxed: 0.12,
} as const;

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: STAGGER.normal,
      delayChildren: 0.04,
    },
  },
};

export const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION.slow,
      ease: EASING.easeOutExpo,
    },
  },
};

export const fadeOnlyItem: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: DURATION.normal },
  },
};
