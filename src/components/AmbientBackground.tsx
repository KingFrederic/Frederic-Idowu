import { motion } from "framer-motion";
import { rgb } from "@/lib/accents";

/**
 * A dark spatial room with slowly drifting, blurred radial lights.
 * The accent tints one light so the atmosphere subtly shifts per service —
 * never enough to overpower content.
 */
export function AmbientBackground({ accent }: { accent: string }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ background: "radial-gradient(120% 120% at 50% -10%, var(--bg-2), var(--bg) 60%)" }}
    >
      {/* Accent light (top) — shifts with the active service */}
      <motion.div
        className="absolute rounded-full"
        style={{
          top: "-18%",
          left: "50%",
          width: "min(120vw, 720px)",
          height: "min(120vw, 720px)",
          x: "-50%",
          filter: "blur(90px)",
          background: `radial-gradient(circle at center, ${rgb(accent, 0.28)}, transparent 66%)`,
          animation: "drift-a 26s ease-in-out infinite",
        }}
        animate={{ background: `radial-gradient(circle at center, ${rgb(accent, 0.28)}, transparent 66%)` }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      />
      {/* Deep indigo pool (bottom-left) */}
      <div
        className="absolute rounded-full"
        style={{
          bottom: "-24%",
          left: "-16%",
          width: "min(110vw, 620px)",
          height: "min(110vw, 620px)",
          filter: "blur(100px)",
          background: `radial-gradient(circle at center, rgba(70, 84, 180, 0.22), transparent 64%)`,
          animation: "drift-b 32s ease-in-out infinite",
        }}
      />
      {/* Warm ember (bottom-right) — very subtle */}
      <div
        className="absolute rounded-full"
        style={{
          bottom: "-10%",
          right: "-18%",
          width: "min(90vw, 520px)",
          height: "min(90vw, 520px)",
          filter: "blur(110px)",
          background: `radial-gradient(circle at center, rgba(210, 140, 70, 0.12), transparent 62%)`,
          animation: "drift-c 38s ease-in-out infinite",
        }}
      />
      {/* Fine grain to kill banding */}
      <div
        className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}
