import { motion } from "framer-motion";
import {
  GraduationCap,
  Award,
  Languages as LanguagesIcon,
  Briefcase,
  BadgeCheck,
  Crown,
  Quote,
} from "lucide-react";
import { profile } from "@/data/profile";
import { about } from "@/data/about";
import { GlassCard, GlassPill } from "@/components/primitives";
import { Portrait } from "@/components/Portrait";
import { View, Stagger, staggerItem } from "@/components/View";
import type { ReactNode } from "react";

export function About({ direction }: { direction: number }) {
  return (
    <View direction={direction} className="pt-24 pb-16">
      {/* Hero */}
      <div className="flex flex-col items-center text-center">
        <Portrait size={104} interactive={false} />
        <h1
          className="mt-4 font-semibold"
          style={{ fontSize: 30, lineHeight: 1.06, letterSpacing: "-0.025em" }}
        >
          {profile.name}
        </h1>
        <p
          className="mt-2"
          style={{ fontSize: 13, letterSpacing: "0.04em", color: "var(--text-secondary)" }}
        >
          {profile.tagline}
        </p>
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          <GlassPill>Lagos · California</GlassPill>
          <GlassPill>African Union · GIZ</GlassPill>
        </div>
      </div>

      <Stagger className="mt-8 flex flex-col gap-3.5">
        <Section title="My Story">
          <div className="flex flex-col gap-3">
            {about.story.map((p, i) => (
              <p key={i} className="text-pretty" style={bodyStyle}>
                {p}
              </p>
            ))}
          </div>
        </Section>

        <Section title="What I Do">
          <p className="text-pretty" style={bodyStyle}>
            {about.whatIDo}
          </p>
        </Section>

        <Section title="What I Believe" icon={<Quote size={15} />}>
          <div className="grid grid-cols-2 gap-2.5">
            {about.beliefs.map((b) => (
              <div
                key={b.title}
                className="glass rounded-[16px] p-3.5"
                style={{ background: "var(--glass)" }}
              >
                <div className="font-semibold" style={{ fontSize: 14.5 }}>
                  {b.title}
                </div>
                <p className="mt-1" style={{ fontSize: 12.5, lineHeight: 1.45, color: "var(--text-muted)" }}>
                  {b.detail}
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Experience" icon={<Briefcase size={15} />}>
          <Timeline
            items={about.experience.map((e) => ({
              title: e.role,
              org: e.org,
              detail: e.detail,
            }))}
          />
        </Section>

        <Section title="Leadership" icon={<Crown size={15} />}>
          <Timeline
            items={about.leadership.map((l) => ({
              title: l.title,
              org: l.org,
              detail: l.detail,
            }))}
          />
        </Section>

        <Section title="Education" icon={<GraduationCap size={15} />}>
          <Timeline
            items={about.education.map((e) => ({ title: e.title, org: e.detail }))}
          />
        </Section>

        <Section title="Certifications & Training" icon={<BadgeCheck size={15} />}>
          <ul className="flex flex-col gap-2">
            {about.certifications.map((c) => (
              <li key={c} className="flex items-start gap-2.5" style={bodyStyle}>
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ background: "rgba(168,130,255,0.85)" }}
                />
                {c}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Languages" icon={<LanguagesIcon size={15} />}>
          <div className="flex flex-wrap gap-2">
            {about.languages.map((l) => (
              <span
                key={l.name}
                className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1.5"
                style={{ fontSize: 13 }}
              >
                {l.name}
                {l.level && (
                  <span style={{ fontSize: 11, color: "var(--text-muted)" }}>· {l.level}</span>
                )}
              </span>
            ))}
          </div>
        </Section>

        <Section title="Recognition" icon={<Award size={15} />}>
          {about.recognition.map((r) => (
            <div key={r.title} className="flex items-center gap-3">
              <span
                className="grid h-11 w-11 shrink-0 place-items-center rounded-[13px]"
                style={{
                  background: "linear-gradient(160deg, rgba(244,196,108,0.30), rgba(244,196,108,0.10))",
                  border: "1px solid rgba(244,196,108,0.30)",
                }}
              >
                <Award size={20} color="rgb(244,196,108)" strokeWidth={1.9} />
              </span>
              <div>
                <div className="font-semibold" style={{ fontSize: 15 }}>
                  {r.title} — {r.org}
                </div>
                <div style={{ fontSize: 12.5, color: "var(--text-muted)" }}>{r.detail}</div>
              </div>
            </div>
          ))}
        </Section>
      </Stagger>
    </View>
  );
}

const bodyStyle = { fontSize: 14.5, lineHeight: 1.6, color: "var(--text-secondary)" } as const;

function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <motion.div variants={staggerItem}>
      <GlassCard radius="var(--r-lg)" className="p-5">
        <div className="mb-3.5 flex items-center gap-2">
          {icon && <span style={{ color: "var(--text-muted)" }}>{icon}</span>}
          <h2
            className="font-semibold uppercase"
            style={{ fontSize: 11.5, letterSpacing: "0.14em", color: "var(--text-muted)" }}
          >
            {title}
          </h2>
        </div>
        {children}
      </GlassCard>
    </motion.div>
  );
}

function Timeline({
  items,
}: {
  items: { title: string; org: string; detail?: string }[];
}) {
  return (
    <div className="flex flex-col gap-4">
      {items.map((it, i) => (
        <div key={i} className="relative pl-5">
          <span
            className="absolute left-0 top-1.5 h-2 w-2 rounded-full"
            style={{ background: "rgba(168,130,255,0.9)", boxShadow: "0 0 0 4px rgba(168,130,255,0.14)" }}
          />
          {i < items.length - 1 && (
            <span
              className="absolute left-[3.5px] top-4 bottom-[-14px] w-px"
              style={{ background: "var(--glass-border)" }}
            />
          )}
          <div className="font-semibold" style={{ fontSize: 15 }}>
            {it.title}
          </div>
          <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>{it.org}</div>
          {it.detail && (
            <p className="mt-1" style={{ fontSize: 13, lineHeight: 1.5, color: "var(--text-muted)" }}>
              {it.detail}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
