import { motion } from "framer-motion";
import { ArrowRight, Check, ImageOff } from "lucide-react";
import { serviceById } from "@/data/services";
import { projectsByService } from "@/data/projects";
import { accentRGB } from "@/lib/accents";
import { useRouter } from "@/lib/router";
import { GlassCard, GlassButton } from "@/components/primitives";
import { View, Stagger, staggerItem } from "@/components/View";
import { NotFound } from "@/views/NotFound";

export function Service({ id, direction }: { id: string; direction: number }) {
  const { navigate } = useRouter();
  const service = serviceById(id);
  if (!service) return <NotFound direction={direction} />;

  const accent = accentRGB[service.accent];
  const Icon = service.icon;
  const work = projectsByService(service.id);

  return (
    <View direction={direction} className="pt-24 pb-16">
      {/* Hero */}
      <div>
        <span
          className="grid h-16 w-16 place-items-center rounded-[20px]"
          style={{
            background: `linear-gradient(160deg, rgba(${accent},0.34), rgba(${accent},0.12))`,
            border: `1px solid rgba(${accent},0.34)`,
            boxShadow: `0 12px 34px -14px rgba(${accent},0.6), inset 0 1px 0 rgba(255,255,255,0.16)`,
          }}
        >
          <Icon size={28} strokeWidth={1.8} color={`rgb(${accent})`} />
        </span>
        <div
          className="mt-4 font-semibold uppercase"
          style={{ fontSize: 11.5, letterSpacing: "0.16em", color: `rgb(${accent})` }}
        >
          {service.category}
        </div>
        <h1
          className="mt-1.5 text-balance font-semibold"
          style={{ fontSize: 32, lineHeight: 1.08, letterSpacing: "-0.025em" }}
        >
          {service.title}
        </h1>
        <p
          className="mt-3 text-pretty"
          style={{ fontSize: 15.5, lineHeight: 1.55, color: "var(--text-secondary)" }}
        >
          {service.positioning}
        </p>
      </div>

      <Stagger className="mt-8 flex flex-col gap-3.5">
        {/* Capabilities */}
        <motion.div variants={staggerItem}>
          <GlassCard radius="var(--r-lg)" className="p-5">
            <Label accent={accent}>What I do</Label>
            <div className="mt-3.5 flex flex-col gap-2.5">
              {service.capabilities.map((c) => (
                <div key={c} className="flex items-center gap-3">
                  <span
                    className="grid h-6 w-6 shrink-0 place-items-center rounded-full"
                    style={{ background: `rgba(${accent},0.16)`, border: `1px solid rgba(${accent},0.32)` }}
                  >
                    <Check size={13} color={`rgb(${accent})`} strokeWidth={2.4} />
                  </span>
                  <span style={{ fontSize: 14.5, color: "var(--text)" }}>{c}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Process */}
        <motion.div variants={staggerItem}>
          <GlassCard radius="var(--r-lg)" className="p-5">
            <Label accent={accent}>Process</Label>
            <div className="mt-4 flex flex-col gap-3">
              {service.process.map((step, i) => (
                <div key={step.label} className="flex items-start gap-3">
                  <span
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full font-semibold"
                    style={{
                      fontSize: 13,
                      background: `rgba(${accent},0.14)`,
                      border: `1px solid rgba(${accent},0.30)`,
                      color: `rgb(${accent})`,
                    }}
                  >
                    {i + 1}
                  </span>
                  <div className="pt-0.5">
                    <div className="font-semibold" style={{ fontSize: 15 }}>
                      {step.label}
                    </div>
                    <div style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.45 }}>
                      {step.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Selected work */}
        <motion.div variants={staggerItem}>
          <GlassCard radius="var(--r-lg)" className="p-5">
            <Label accent={accent}>Selected work</Label>
            {work.length === 0 ? (
              <div className="mt-3 flex items-center gap-3" style={{ color: "var(--text-muted)" }}>
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px]"
                  style={{ background: "var(--glass)", border: "1px solid var(--glass-border)" }}
                >
                  <ImageOff size={18} strokeWidth={1.7} />
                </span>
                <span style={{ fontSize: 14 }}>Selected work coming soon.</span>
              </div>
            ) : (
              <div className="mt-3 grid gap-3">
                {work.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => navigate({ name: "project", id: p.id })}
                    className="glass glass-hi rounded-[16px] p-4 text-left"
                  >
                    <div className="font-semibold" style={{ fontSize: 15 }}>
                      {p.title}
                    </div>
                    <div style={{ fontSize: 13, color: "var(--text-muted)" }}>{p.summary}</div>
                  </button>
                ))}
              </div>
            )}
          </GlassCard>
        </motion.div>

        {/* CTA */}
        <motion.div variants={staggerItem}>
          <GlassCard
            radius="var(--r-lg)"
            className="p-5 text-center"
            style={{ background: `linear-gradient(180deg, rgba(${accent},0.14), var(--glass))` }}
          >
            <p className="font-semibold" style={{ fontSize: 18, letterSpacing: "-0.01em" }}>
              {service.cta}
            </p>
            <GlassButton
              onClick={() => navigate({ name: "contact" })}
              accent={accent}
              className="mt-4 w-full"
              style={{ height: 52, fontSize: 15.5 }}
            >
              Let’s talk <ArrowRight size={17} strokeWidth={2} />
            </GlassButton>
          </GlassCard>
        </motion.div>
      </Stagger>
    </View>
  );
}

function Label({ children, accent }: { children: React.ReactNode; accent: string }) {
  return (
    <div
      className="font-semibold uppercase"
      style={{ fontSize: 11.5, letterSpacing: "0.14em", color: `rgb(${accent})` }}
    >
      {children}
    </div>
  );
}
