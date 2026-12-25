import type { Variants } from 'framer-motion';

/** Smooth, restrained settling curve for calm editorial motion */
export const EASE_SETTLE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const VIEWPORT_ONCE = {
  once: true,
  amount: 'some' as const,
};

export const heroItemVariant: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: (index: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: 0.05 * index,
      ease: EASE_SETTLE,
    },
  }),
};

export const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: EASE_SETTLE,
    },
  },
};

export const staggerContainerVariant: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

export const modalBackdropVariant: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2, ease: EASE_SETTLE } },
  exit: { opacity: 0, transition: { duration: 0.16, ease: EASE_SETTLE } },
};

export const modalPanelVariant: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.24, ease: EASE_SETTLE },
  },
  exit: {
    opacity: 0,
    y: 10,
    scale: 0.985,
    transition: { duration: 0.16, ease: EASE_SETTLE },
  },
};
