import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ImageOff } from "lucide-react";
import { projectById } from "@/data/projects";
import { serviceById } from "@/data/services";
import { accentRGB } from "@/lib/accents";
import { useRouter } from "@/lib/router";
import { GlassCard, GlassButton } from "@/components/primitives";
import { View, Stagger, staggerItem } from "@/components/View";
import { NotFound } from "@/views/NotFound";

export function Project({ id, direction }: { id: string; direction: number }) {
  const { navigate } = useRouter();
  const project = projectById(id);
  if (!project) return <NotFound direction={direction} />;

  const service = serviceById(project.category);
  const accent = service ? accentRGB[service.accent] : "168, 130, 255";

  return (
    <View direction={direction} className="pt-24 pb-16">
      <div
        className="font-semibold uppercase"
        style={{ fontSize: 11.5, letterSpacing: "0.16em", color: `rgb(${accent})` }}
      >
        {service?.title ?? "Project"}
      </div>
      <h1
        className="mt-1.5 text-balance font-semibold"
        style={{ fontSize: 30, lineHeight: 1.08, letterSpacing: "-0.025em" }}
      >
        {project.title}
      </h1>
      <p className="mt-3" style={{ fontSize: 15, lineHeight: 1.55, color: "var(--text-secondary)" }}>
        {project.summary}
      </p>

      {/* Hero visual */}
      <div
        className="mt-5 overflow-hidden rounded-[22px]"
        style={{ aspectRatio: "16 / 10", background: `linear-gradient(160deg, rgba(${accent},0.18), var(--glass))`, border: "1px solid var(--glass-border)" }}
      >
        {project.heroImage ? (
          <img src={project.heroImage} alt={project.title} loading="lazy" decoding="async" className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full w-full place-items-center" style={{ color: "var(--text-faint)" }}>
            <ImageOff size={26} strokeWidth={1.6} />
          </div>
        )}
      </div>

      <Stagger className="mt-6 flex flex-col gap-3.5">
        {project.challenge && <Block accent={accent} title="The Challenge" body={project.challenge} />}
        {project.solution && <Block accent={accent} title="The Approach" body={project.solution} />}
        {project.outcome && <Block accent={accent} title="The Result" body={project.outcome} />}

        {project.tools && project.tools.length > 0 && (
          <motion.div variants={staggerItem}>
            <GlassCard radius="var(--r-lg)" className="p-5">
              <div className="mb-3 font-semibold uppercase" style={{ fontSize: 11.5, letterSpacing: "0.14em", color: `rgb(${accent})` }}>
                Tools / Skills
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tools.map((t) => (
                  <span key={t} className="glass rounded-full px-3 py-1.5" style={{ fontSize: 13 }}>
                    {t}
                  </span>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        )}

        <motion.div variants={staggerItem} className="flex flex-col gap-2.5">
          {project.externalUrl && (
            <GlassButton
              onClick={() => window.open(project.externalUrl, "_blank", "noreferrer")}
              accent={accent}
              className="w-full"
              style={{ height: 52 }}
            >
              View live project <ArrowUpRight size={17} strokeWidth={2} />
            </GlassButton>
          )}
          {service && (
            <GlassButton
              onClick={() => navigate({ name: "service", id: service.id })}
              className="w-full"
              style={{ height: 52 }}
            >
              Back to {service.shortTitle} <ArrowRight size={16} strokeWidth={2} />
            </GlassButton>
          )}
        </motion.div>
      </Stagger>
    </View>
  );
}

function Block({ accent, title, body }: { accent: string; title: string; body: string }) {
  return (
    <motion.div variants={staggerItem}>
      <GlassCard radius="var(--r-lg)" className="p-5">
        <div className="mb-2.5 font-semibold uppercase" style={{ fontSize: 11.5, letterSpacing: "0.14em", color: `rgb(${accent})` }}>
          {title}
        </div>
        <p className="text-pretty" style={{ fontSize: 14.5, lineHeight: 1.6, color: "var(--text-secondary)" }}>
          {body}
        </p>
      </GlassCard>
    </motion.div>
  );
}
