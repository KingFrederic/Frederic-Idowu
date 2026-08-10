import { motion } from "framer-motion";
import { Mail, Phone, MessageCircle, Globe, UserPlus, Share2, ArrowUpRight, Check } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/profile";
import { useRouter } from "@/lib/router";
import { downloadVCard } from "@/lib/vcard";
import { shareCard } from "@/lib/share";
import { GlassCard, GlassButton } from "@/components/primitives";
import { View, ViewHeader, Stagger, staggerItem } from "@/components/View";
import type { LucideIcon } from "lucide-react";

export function Contact({ direction }: { direction: number }) {
  const { navigate } = useRouter();
  const c = profile.contact;
  const [copied, setCopied] = useState(false);

  const onShare = async () => {
    const r = await shareCard();
    if (r === "copied") {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    }
  };

  return (
    <View direction={direction} className="pt-24 pb-16">
      <ViewHeader eyebrow="Begin the mandate" title="Reach me directly." accent="244, 196, 108" />
      <p className="mt-3 text-pretty" style={{ fontSize: 15, lineHeight: 1.55, color: "var(--text-secondary)" }}>
        Have an engagement, a mandate or an idea? Let’s talk — in English or French.
      </p>

      <Stagger className="mt-7 flex flex-col gap-3">
        <ContactRow
          icon={Mail}
          label="Email"
          value={c.email ?? "Add your email"}
          href={c.email ? `mailto:${c.email}` : undefined}
          accent="244, 196, 108"
        />
        <ContactRow
          icon={Phone}
          label="Phone"
          value={c.phone ?? "Coming soon"}
          href={c.phone ? `tel:${c.phone}` : undefined}
          accent="96, 174, 255"
        />
        <ContactRow
          icon={MessageCircle}
          label="WhatsApp"
          value={c.whatsapp ?? "Coming soon"}
          href={c.whatsapp ? `https://wa.me/${c.whatsapp.replace(/[^\d]/g, "")}` : undefined}
          accent="90, 212, 150"
        />
        <ContactRow
          icon={Globe}
          label="Website"
          value={c.website?.replace(/^https?:\/\//, "") ?? "Coming soon"}
          href={c.website ?? undefined}
          accent="244, 196, 108"
        />

        <motion.div variants={staggerItem} className="mt-2 grid grid-cols-2 gap-2.5">
          <GlassButton onClick={downloadVCard} variant="solid" style={{ height: 54 }}>
            <UserPlus size={17} strokeWidth={2} /> Save Contact
          </GlassButton>
          <GlassButton onClick={onShare} variant="solid" style={{ height: 54 }}>
            {copied ? (
              <span className="inline-flex items-center gap-2" style={{ color: "rgb(var(--accent-live))" }}>
                <Check size={17} /> Copied
              </span>
            ) : (
              <>
                <Share2 size={17} strokeWidth={2} /> Share Card
              </>
            )}
          </GlassButton>
        </motion.div>

        <motion.button
          variants={staggerItem}
          onClick={() => navigate({ name: "socials" })}
          className="glass glass-hi mt-1 flex items-center justify-between rounded-[16px] px-4 py-3.5 text-left"
        >
          <span>
            <span className="block font-semibold" style={{ fontSize: 14.5 }}>
              Explore my digital world
            </span>
            <span style={{ fontSize: 12.5, color: "var(--text-muted)" }}>
              Find me across the internet
            </span>
          </span>
          <ArrowUpRight size={19} style={{ color: "var(--text-faint)" }} />
        </motion.button>
      </Stagger>
    </View>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
  accent,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
  accent: string;
}) {
  const disabled = !href;
  const Comp: React.ElementType = disabled ? "div" : "a";
  return (
    <motion.div variants={staggerItem}>
      <GlassCard radius="var(--r-md)" style={{ opacity: disabled ? 0.55 : 1 }}>
        <Comp
          {...(href ? { href, ...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {}) } : {})}
          className="flex items-center gap-3.5 p-4"
          style={{ minHeight: 64 }}
          aria-disabled={disabled || undefined}
        >
          <span
            className="grid h-11 w-11 shrink-0 place-items-center rounded-[13px]"
            style={{
              background: `linear-gradient(160deg, rgba(${accent},0.28), rgba(${accent},0.10))`,
              border: `1px solid rgba(${accent},0.28)`,
            }}
          >
            <Icon size={19} strokeWidth={1.9} color={`rgb(${accent})`} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block uppercase" style={{ fontSize: 11, letterSpacing: "0.12em", color: "var(--text-muted)" }}>
              {label}
            </span>
            <span className="block truncate font-medium" style={{ fontSize: 15, color: "var(--text)" }}>
              {value}
            </span>
          </span>
          {href && <ArrowUpRight size={18} style={{ color: "var(--text-faint)" }} />}
        </Comp>
      </GlassCard>
    </motion.div>
  );
}
