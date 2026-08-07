import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { services } from "@/data/services";
import { projectsByService } from "@/data/projects";
import { accentRGB } from "@/lib/accents";
import { useRouter } from "@/lib/router";
import { GlassCard } from "@/components/primitives";
import { View, ViewHeader, Stagger, staggerItem } from "@/components/View";

export function Portfolio({ direction }: { direction: number }) {
  const { navigate } = useRouter();
  return (
    <View direction={direction} className="pt-24 pb-16">
      <ViewHeader eyebrow="Selected work" title="Work, by discipline." />
      <p className="mt-3 text-pretty" style={{ fontSize: 15, lineHeight: 1.55, color: "var(--text-secondary)" }}>
        Projects are organized by the kind of work they are. Open a discipline to
        see the story behind it.
      </p>

      <Stagger className="mt-7 flex flex-col gap-2.5">
        {services.map((s) => {
          const accent = accentRGB[s.accent];
          const count = projectsByService(s.id).length;
          const Icon = s.icon;
          return (
            <motion.button
              key={s.id}
              variants={staggerItem}
              onClick={() => navigate({ name: "service", id: s.id })}
              className="text-left"
            >
              <GlassCard radius="var(--r-md)" className="flex items-center gap-3.5 p-4">
                <span
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-[15px]"
                  style={{
                    background: `linear-gradient(160deg, rgba(${accent},0.28), rgba(${accent},0.10))`,
                    border: `1px solid rgba(${accent},0.26)`,
                  }}
                >
                  <Icon size={21} strokeWidth={1.8} color={`rgb(${accent})`} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold" style={{ fontSize: 15.5 }}>
                    {s.title}
                  </span>
                  <span style={{ fontSize: 12.5, color: "var(--text-muted)" }}>
                    {count > 0 ? `${count} project${count > 1 ? "s" : ""}` : "Coming soon"}
                  </span>
                </span>
                <ChevronRight size={19} style={{ color: "var(--text-faint)" }} />
              </GlassCard>
            </motion.button>
          );
        })}
      </Stagger>
    </View>
  );
}
