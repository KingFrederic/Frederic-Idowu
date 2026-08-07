import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import type { Service } from "@/data/services";
import { accentRGB } from "@/lib/accents";
import { pressSpring } from "./primitives";

export function ServiceRow({
  service,
  onClick,
}: {
  service: Service;
  onClick: () => void;
}) {
  const accent = accentRGB[service.accent];
  const Icon = service.icon;
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.985 }}
      transition={pressSpring}
      className="group glass glass-hi flex w-full items-center gap-3.5 text-left"
      style={{ borderRadius: "var(--r-md)", padding: "14px", minHeight: 72 }}
    >
      <span
        className="grid shrink-0 place-items-center rounded-[13px]"
        style={{
          width: 44,
          height: 44,
          background: `linear-gradient(160deg, rgba(${accent},0.30), rgba(${accent},0.10))`,
          border: `1px solid rgba(${accent},0.30)`,
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.14)",
        }}
      >
        <Icon size={20} strokeWidth={1.9} color={`rgb(${accent})`} />
      </span>

      <span className="min-w-0 flex-1">
        <span
          className="line-clamp-2 font-semibold leading-tight"
          style={{ fontSize: 15, color: "var(--text)" }}
        >
          {service.title}
        </span>
        <span
          className="mt-1 line-clamp-1"
          style={{ fontSize: 12.5, color: "var(--text-muted)" }}
        >
          {service.descriptor}
        </span>
      </span>

      <ChevronRight
        size={19}
        className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
        style={{ color: "var(--text-faint)" }}
      />
    </motion.button>
  );
}
