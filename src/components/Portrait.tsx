import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { pressSpring } from "./primitives";

/**
 * The portrait, integrated into the glass rather than pasted on. It's a button:
 * tapping it opens About. A soft ambient ring gives it depth.
 */
export function Portrait({
  size = 132,
  onClick,
  eager = true,
  interactive = true,
}: {
  size?: number;
  onClick?: () => void;
  eager?: boolean;
  interactive?: boolean;
}) {
  const inner = (
    <>
      {/* ambient glow */}
      <span
        aria-hidden
        className="absolute rounded-full"
        style={{
          inset: -14,
          background:
            "radial-gradient(circle at 50% 30%, rgba(168,130,255,0.35), transparent 70%)",
          filter: "blur(14px)",
        }}
      />
      {/* glass frame */}
      <span
        aria-hidden
        className="absolute inset-0 rounded-full"
        style={{
          padding: 3,
          background:
            "linear-gradient(160deg, rgba(255,255,255,0.5), rgba(255,255,255,0.06) 45%, rgba(255,255,255,0.14))",
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
      <img
        src={profile.portrait}
        alt={`${profile.name} — portrait`}
        width={size}
        height={size}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        // @ts-expect-error fetchpriority is valid HTML but not yet typed
        fetchpriority={eager ? "high" : undefined}
        className="relative h-full w-full rounded-full object-cover"
        style={{ objectPosition: "50% 22%" }}
        draggable={false}
      />
    </>
  );

  if (!interactive) {
    return (
      <div className="relative" style={{ width: size, height: size }}>
        {inner}
      </div>
    );
  }

  return (
    <motion.button
      layoutId="fi-portrait"
      onClick={onClick}
      whileTap={{ scale: 0.96 }}
      transition={pressSpring}
      aria-label="Open About Frederic"
      className="relative block rounded-full"
      style={{ width: size, height: size }}
    >
      {inner}
    </motion.button>
  );
}
