import { motion } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import { socials } from "@/data/socials";
import { View, ViewHeader, Stagger, staggerItem } from "@/components/View";

export function Socials({ direction }: { direction: number }) {
  return (
    <View direction={direction} className="pt-24 pb-16">
      <ViewHeader eyebrow="Find me around the internet" title="Explore my digital world." accent="96, 174, 255" />
      <p className="mt-3 text-pretty" style={{ fontSize: 15, lineHeight: 1.55, color: "var(--text-secondary)" }}>
        A look at where I think out loud, create and share.
      </p>

      <Stagger className="mt-7 flex flex-col gap-2.5">
        {socials.map((s) => {
          const Icon = s.icon;
          const disabled = !s.url;
          const Comp: React.ElementType = disabled ? "div" : "a";
          return (
            <motion.div key={s.id} variants={staggerItem}>
              <Comp
                {...(s.url ? { href: s.url, target: "_blank", rel: "noreferrer" } : {})}
                className="group glass glass-hi flex items-center gap-3.5 rounded-[18px] p-4"
                style={{ minHeight: 74, opacity: disabled ? 0.5 : 1 }}
                aria-disabled={disabled || undefined}
              >
                <span
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-[15px]"
                  style={{
                    background: `linear-gradient(160deg, rgba(${s.accent},0.28), rgba(${s.accent},0.10))`,
                    border: `1px solid rgba(${s.accent},0.26)`,
                  }}
                >
                  <Icon size={22} strokeWidth={1.8} color={`rgb(${s.accent})`} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold" style={{ fontSize: 16 }}>
                    {s.name}
                  </span>
                  <span
                    className="mt-0.5 block truncate"
                    style={{ fontSize: 12.5, lineHeight: 1.4, color: "var(--text-muted)" }}
                  >
                    {s.description}
                  </span>
                </span>
                {disabled ? (
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-2 py-1"
                    style={{ fontSize: 10.5, color: "var(--text-faint)", background: "var(--glass)" }}
                  >
                    <Lock size={11} /> Soon
                  </span>
                ) : (
                  <ArrowUpRight
                    size={19}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: "var(--text-faint)" }}
                  />
                )}
              </Comp>
            </motion.div>
          );
        })}
      </Stagger>
    </View>
  );
}
