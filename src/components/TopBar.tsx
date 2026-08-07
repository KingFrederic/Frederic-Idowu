import { motion } from "framer-motion";
import { ChevronLeft, MoreHorizontal } from "lucide-react";
import { useRouter } from "@/lib/router";
import { pressSpring } from "./primitives";

/**
 * Persistent minimal control. Back appears only inside secondary views;
 * the •••  menu is always available.
 */
export function TopBar({ onMenu }: { onMenu: () => void }) {
  const { isHome, back } = useRouter();

  const btn =
    "glass glass-hi grid place-items-center rounded-full";
  const btnStyle = { width: 44, height: 44 } as const;

  return (
    <div
      className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-4"
      style={{ paddingTop: "calc(env(safe-area-inset-top) + 12px)" }}
    >
      <motion.button
        onClick={back}
        whileTap={{ scale: 0.92 }}
        transition={pressSpring}
        aria-label="Go back"
        className={btn}
        style={{
          ...btnStyle,
          opacity: isHome ? 0 : 1,
          pointerEvents: isHome ? "none" : "auto",
          transition: "opacity 0.35s var(--ease-spatial)",
        }}
      >
        <ChevronLeft size={22} color="var(--text)" />
      </motion.button>

      <motion.button
        onClick={onMenu}
        whileTap={{ scale: 0.92 }}
        transition={pressSpring}
        aria-label="Open menu"
        className={btn}
        style={btnStyle}
      >
        <MoreHorizontal size={22} color="var(--text)" />
      </motion.button>
    </div>
  );
}
