import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Spatial "push-in / pull-out" transition, applied once at the App level to the
 * whole route. Forward reads as pressing deeper into the object; back reads as
 * receding. Same glass language across every view = one object gaining
 * dimensions.
 */
export const viewVariants: Variants = {
  initial: (dir: number) => ({
    opacity: 0,
    scale: dir >= 0 ? 0.965 : 1.028,
    y: dir >= 0 ? 16 : -6,
    filter: "blur(8px)",
  }),
  enter: {
    opacity: 1,
    scale: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (dir: number) => ({
    opacity: 0,
    scale: dir >= 0 ? 1.03 : 0.972,
    y: dir >= 0 ? -8 : 12,
    filter: "blur(6px)",
    transition: { duration: 0.32, ease: [0.4, 0, 0.2, 1] },
  }),
};

/** The centered, safe-area-aware column every secondary view lives inside. */
export function View({
  children,
  className = "",
}: {
  children: ReactNode;
  direction?: number;
  className?: string;
}) {
  return (
    <div
      className={`relative mx-auto w-full ${className}`}
      style={{
        maxWidth: 480,
        paddingLeft: "max(18px, env(safe-area-inset-left))",
        paddingRight: "max(18px, env(safe-area-inset-right))",
      }}
    >
      {children}
    </div>
  );
}

/** Small header used by every secondary view. */
export function ViewHeader({
  eyebrow,
  title,
  accent,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
}) {
  return (
    <header className="pt-1">
      <div
        className="mb-2 font-semibold uppercase"
        style={{
          fontSize: 11.5,
          letterSpacing: "0.16em",
          color: accent ? `rgb(${accent})` : "var(--text-muted)",
        }}
      >
        {eyebrow}
      </div>
      <h1
        className="text-balance font-semibold"
        style={{ fontSize: 30, lineHeight: 1.08, letterSpacing: "-0.02em" }}
      >
        {title}
      </h1>
    </header>
  );
}

/** Staggered reveal for lists of cards/sections within a view. */
export function Stagger({
  children,
  className = "",
  delay = 0.1,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.06, delayChildren: delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};
