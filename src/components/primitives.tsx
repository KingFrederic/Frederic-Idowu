import { motion, type HTMLMotionProps } from "framer-motion";
import { forwardRef, type ReactNode } from "react";

/** Shared spring for tactile presses. */
export const pressSpring = { type: "spring" as const, stiffness: 520, damping: 30 };

/* ---------------------------------------------------------------- GlassCard */
export function GlassCard({
  children,
  className = "",
  radius = "var(--r-xl)",
  strong = false,
  style,
}: {
  children: ReactNode;
  className?: string;
  radius?: string;
  strong?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`glass glass-hi ${className}`}
      style={{
        borderRadius: radius,
        background: strong ? "var(--glass-strong)" : "var(--glass)",
        boxShadow: "var(--shadow-card)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------- GlassButton */
type GlassButtonProps = HTMLMotionProps<"button"> & {
  children: ReactNode;
  accent?: string; // "r, g, b"
  variant?: "solid" | "ghost";
};

export const GlassButton = forwardRef<HTMLButtonElement, GlassButtonProps>(
  ({ children, accent, variant = "ghost", className = "", style, ...rest }, ref) => {
    const tinted = accent
      ? {
          background: `linear-gradient(180deg, rgba(${accent}, 0.24), rgba(${accent}, 0.12))`,
          border: `1px solid rgba(${accent}, 0.36)`,
          boxShadow: `0 8px 24px -12px rgba(${accent}, 0.5)`,
        }
      : {};
    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.97 }}
        transition={pressSpring}
        className={`glass glass-hi inline-flex items-center justify-center gap-2 font-medium ${className}`}
        style={{
          borderRadius: "var(--r-sm)",
          minHeight: 48,
          padding: "0 18px",
          color: "var(--text)",
          fontSize: 15,
          background: variant === "solid" ? "var(--glass-hover)" : "var(--glass)",
          ...tinted,
          ...style,
        }}
        {...rest}
      >
        {children}
      </motion.button>
    );
  },
);
GlassButton.displayName = "GlassButton";

/* ---------------------------------------------------------------- GlassPill */
export function GlassPill({
  children,
  className = "",
  live = false,
}: {
  children: ReactNode;
  className?: string;
  live?: boolean;
}) {
  return (
    <span
      className={`glass inline-flex items-center gap-2 ${className}`}
      style={{
        borderRadius: "var(--r-pill)",
        padding: "7px 14px",
        fontSize: 12.5,
        letterSpacing: "0.02em",
        color: "var(--text-secondary)",
      }}
    >
      {live && (
        <span className="relative flex h-2 w-2">
          <span
            className="absolute inline-flex h-full w-full rounded-full opacity-70"
            style={{
              background: "rgb(var(--accent-live))",
              animation: "ping 2.4s cubic-bezier(0,0,0.2,1) infinite",
            }}
          />
          <span
            className="relative inline-flex h-2 w-2 rounded-full"
            style={{ background: "rgb(var(--accent-live))" }}
          />
        </span>
      )}
      {children}
    </span>
  );
}

/* ------------------------------------------------------------- SectionLabel */
export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div
      className="mb-3 font-semibold uppercase"
      style={{ fontSize: 11.5, letterSpacing: "0.16em", color: "var(--text-muted)" }}
    >
      {children}
    </div>
  );
}
