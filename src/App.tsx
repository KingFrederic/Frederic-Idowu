import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { RouterProvider, useRouter, type Route } from "@/lib/router";
import { AmbientBackground } from "@/components/AmbientBackground";
import { TopBar } from "@/components/TopBar";
import { BottomSheet } from "@/components/BottomSheet";
import { MoreMenu } from "@/components/MoreMenu";
import { viewVariants } from "@/components/View";
import { accentRGB } from "@/lib/accents";
import { serviceById } from "@/data/services";

import { Home } from "@/views/Home";
import { About } from "@/views/About";
import { Service } from "@/views/Service";
import { Portfolio } from "@/views/Portfolio";
import { Project } from "@/views/Project";
import { Contact } from "@/views/Contact";
import { Socials } from "@/views/Socials";

const DEFAULT_ACCENT = "168, 130, 255";

function accentForRoute(route: Route): string {
  if (route.name === "service") {
    const s = serviceById(route.id);
    return s ? accentRGB[s.accent] : DEFAULT_ACCENT;
  }
  if (route.name === "socials") return "96, 174, 255";
  return DEFAULT_ACCENT;
}

function routeKey(route: Route): string {
  if (route.name === "service") return `service:${route.id}`;
  if (route.name === "project") return `project:${route.id}`;
  return route.name;
}

function renderRoute(route: Route, direction: number) {
  switch (route.name) {
    case "home":
      return <Home />;
    case "about":
      return <About direction={direction} />;
    case "services":
    case "portfolio":
      return <Portfolio direction={direction} />;
    case "service":
      return <Service id={route.id} direction={direction} />;
    case "project":
      return <Project id={route.id} direction={direction} />;
    case "contact":
      return <Contact direction={direction} />;
    case "socials":
      return <Socials direction={direction} />;
  }
}

function Shell() {
  const { route, direction } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const accent = accentForRoute(route);

  // Keep the browser theme-color / title in sync for deep links.
  useEffect(() => {
    const titles: Record<string, string> = {
      home: "Frederic Idowu — AI, Creative, Communication & Strategy",
      about: "About — Frederic Idowu",
      services: "Services — Frederic Idowu",
      portfolio: "Portfolio — Frederic Idowu",
      service: `${serviceById(route.name === "service" ? route.id : "")?.title ?? "Service"} — Frederic Idowu`,
      contact: "Contact — Frederic Idowu",
      socials: "Socials — Frederic Idowu",
      project: "Project — Frederic Idowu",
    };
    document.title = titles[route.name] ?? titles.home;
  }, [route]);

  return (
    <>
      <AmbientBackground accent={accent} />
      <TopBar onMenu={() => setMenuOpen(true)} />

      <div
        className="min-h-dvh w-full"
        style={{
          paddingTop: "calc(env(safe-area-inset-top) + 20px)",
          paddingBottom: "calc(env(safe-area-inset-bottom) + 20px)",
        }}
      >
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={routeKey(route)}
            custom={direction}
            variants={viewVariants}
            initial="initial"
            animate="enter"
            exit="exit"
            className={route.name === "home" ? "flex min-h-dvh items-center" : ""}
          >
            {renderRoute(route, direction)}
          </motion.div>
        </AnimatePresence>
      </div>

      <BottomSheet open={menuOpen} onClose={() => setMenuOpen(false)} label="Menu">
        <MoreMenu onClose={() => setMenuOpen(false)} />
      </BottomSheet>
    </>
  );
}

function Loader({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 900);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[60] grid place-items-center"
      style={{ background: "var(--bg)" }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="glass glass-hi grid h-16 w-16 place-items-center rounded-[20px]"
          style={{ background: "var(--glass-strong)" }}
        >
          <span className="font-semibold" style={{ fontSize: 28, letterSpacing: "-0.02em" }}>
            F
          </span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.4 }}
          className="mt-4"
          style={{ fontSize: 13, letterSpacing: "0.06em", color: "var(--text-muted)" }}
        >
          Frederic Idowu
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function App() {
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const [loading, setLoading] = useState(!prefersReduced);

  return (
    <RouterProvider>
      <AnimatePresence>{loading && <Loader key="loader" onDone={() => setLoading(false)} />}</AnimatePresence>
      <Shell />
    </RouterProvider>
  );
}
