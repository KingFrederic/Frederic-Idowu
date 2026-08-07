import { motion } from "framer-motion";
import {
  Home,
  User,
  LayoutGrid,
  FolderOpen,
  Mail,
  Share2,
  Globe,
  UserPlus,
  Check,
} from "lucide-react";
import { useState } from "react";
import { useRouter, type Route } from "@/lib/router";
import { downloadVCard } from "@/lib/vcard";
import { shareCard } from "@/lib/share";
import { pressSpring } from "./primitives";

type Item = {
  label: string;
  icon: typeof Home;
  route?: Route;
  action?: () => void | Promise<void>;
};

export function MoreMenu({ onClose }: { onClose: () => void }) {
  const { navigate } = useRouter();
  const [shared, setShared] = useState<string | null>(null);

  const go = (route: Route) => {
    onClose();
    // let the sheet begin closing before navigating for a smoother handoff
    setTimeout(() => navigate(route), 60);
  };

  const nav: Item[] = [
    { label: "Home", icon: Home, route: { name: "home" } },
    { label: "About", icon: User, route: { name: "about" } },
    { label: "Services", icon: LayoutGrid, route: { name: "services" } },
    { label: "Portfolio", icon: FolderOpen, route: { name: "portfolio" } },
    { label: "Contact", icon: Mail, route: { name: "contact" } },
    { label: "Socials", icon: Globe, route: { name: "socials" } },
  ];

  const actions: Item[] = [
    {
      label: "Share Card",
      icon: Share2,
      action: async () => {
        const r = await shareCard();
        if (r === "copied") {
          setShared("Link copied");
          setTimeout(() => setShared(null), 1600);
        } else {
          onClose();
        }
      },
    },
    {
      label: "Save Contact",
      icon: UserPlus,
      action: () => {
        downloadVCard();
        onClose();
      },
    },
  ];

  return (
    <div className="pb-2">
      <div className="grid grid-cols-3 gap-2.5">
        {nav.map((it, i) => (
          <MenuTile key={it.label} item={it} index={i} onSelect={() => it.route && go(it.route)} />
        ))}
      </div>

      <div className="my-3 h-px" style={{ background: "var(--glass-border)" }} />

      <div className="grid grid-cols-2 gap-2.5">
        {actions.map((it, i) => (
          <MenuTile
            key={it.label}
            item={it}
            index={i + 6}
            wide
            badge={it.label === "Share Card" ? shared : null}
            onSelect={() => it.action?.()}
          />
        ))}
      </div>
    </div>
  );
}

function MenuTile({
  item,
  index,
  wide = false,
  badge = null,
  onSelect,
}: {
  item: Item;
  index: number;
  wide?: boolean;
  badge?: string | null;
  onSelect: () => void;
}) {
  const Icon = item.icon;
  return (
    <motion.button
      onClick={onSelect}
      whileTap={{ scale: 0.96 }}
      transition={pressSpring}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ transitionDelay: `${index * 24}ms`, minHeight: wide ? 56 : 78 }}
      className={`glass glass-hi flex ${
        wide ? "flex-row items-center gap-2.5 px-4" : "flex-col items-center justify-center gap-2"
      } rounded-[16px] py-3`}
    >
      <Icon size={20} strokeWidth={1.9} color="var(--text)" />
      <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>
        {badge ? (
          <span className="inline-flex items-center gap-1" style={{ color: "rgb(var(--accent-live))" }}>
            <Check size={14} /> {badge}
          </span>
        ) : (
          item.label
        )}
      </span>
    </motion.button>
  );
}
