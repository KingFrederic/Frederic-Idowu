import { motion } from "framer-motion";
import { Mail, Globe, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { services } from "@/data/services";
import { useRouter } from "@/lib/router";
import { GlassCard, GlassPill, GlassButton, SectionLabel, pressSpring } from "@/components/primitives";
import { Portrait } from "@/components/Portrait";
import { ServiceRow } from "@/components/ServiceRow";
import { staggerItem } from "@/components/View";

export function Home() {
  const { navigate } = useRouter();

  return (
    <div
      className="mx-auto w-full"
      style={{
        maxWidth: 480,
        paddingLeft: "max(18px, env(safe-area-inset-left))",
        paddingRight: "max(18px, env(safe-area-inset-right))",
      }}
    >
      <motion.div
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.12 } } }}
      >
        <GlassCard strong className="relative overflow-hidden px-5 pt-6 pb-5">
          {/* moving sheen */}
          <span
            aria-hidden
            className="pointer-events-none absolute -inset-y-1/2 left-0 w-1/3"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.10), transparent)",
              animation: "sheen 9s ease-in-out 1.4s infinite",
            }}
          />

          {/* Status */}
          <motion.div variants={staggerItem} className="flex justify-center">
            <GlassPill live>{profile.availability}</GlassPill>
          </motion.div>

          {/* Portrait */}
          <motion.div variants={staggerItem} className="mt-5 flex justify-center">
            <Portrait size={134} onClick={() => navigate({ name: "about" })} />
          </motion.div>

          {/* Name + tagline */}
          <motion.div variants={staggerItem} className="mt-4 text-center">
            <motion.button
              onClick={() => navigate({ name: "about" })}
              whileTap={{ scale: 0.98 }}
              transition={pressSpring}
              className="rounded-xl px-2"
              aria-label="Open About Frederic"
            >
              <h1
                className="font-semibold"
                style={{ fontSize: 34, lineHeight: 1.05, letterSpacing: "-0.025em" }}
              >
                {profile.name}
              </h1>
            </motion.button>
            <p
              className="mt-2"
              style={{ fontSize: 13.5, letterSpacing: "0.04em", color: "var(--text-secondary)" }}
            >
              {profile.tagline}
            </p>
          </motion.div>

          {/* Positioning */}
          <motion.p
            variants={staggerItem}
            className="mx-auto mt-3.5 max-w-[19rem] text-pretty text-center"
            style={{ fontSize: 14.5, lineHeight: 1.5, color: "var(--text-secondary)" }}
          >
            {profile.description}
          </motion.p>

          {/* Services */}
          <motion.div variants={staggerItem} className="mt-6">
            <SectionLabel>What I do</SectionLabel>
            <div className="flex flex-col gap-2.5">
              {services.map((s) => (
                <ServiceRow
                  key={s.id}
                  service={s}
                  onClick={() => navigate({ name: "service", id: s.id })}
                />
              ))}
            </div>
          </motion.div>

          {/* Primary actions */}
          <motion.div variants={staggerItem} className="mt-5 grid grid-cols-2 gap-2.5">
            <GlassButton onClick={() => navigate({ name: "contact" })} variant="solid" style={{ height: 52 }}>
              <Mail size={17} strokeWidth={2} /> Contact
            </GlassButton>
            <GlassButton onClick={() => navigate({ name: "socials" })} variant="solid" style={{ height: 52 }}>
              <Globe size={17} strokeWidth={2} /> Socials
            </GlassButton>
          </motion.div>

          {/* Footer meta */}
          <motion.div
            variants={staggerItem}
            className="mt-5 flex items-center justify-center gap-1.5"
            style={{ fontSize: 12, color: "var(--text-muted)" }}
          >
            <MapPin size={13} /> {profile.location}
          </motion.div>
        </GlassCard>

        <motion.p
          variants={staggerItem}
          className="mt-4 mb-2 text-center"
          style={{ fontSize: 12, letterSpacing: "0.04em", color: "var(--text-faint)" }}
        >
          Tap anything — everything here has a story.
        </motion.p>
      </motion.div>
    </div>
  );
}
