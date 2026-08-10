import type { LucideIcon } from "lucide-react";
import {
  Linkedin,
  Instagram,
  Facebook,
  Youtube,
  Music2,
  BookOpen,
  FileText,
  AudioLines,
  Twitter,
} from "lucide-react";

const env = import.meta.env;

export type Social = {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  /** Brand-ish accent, as an "r, g, b" string. */
  accent: string;
  /** Full URL. `null` renders a tasteful "coming soon" disabled state. */
  url: string | null;
  handle?: string;
};

/**
 * Social ecosystem. URLs are configurable via environment variables so
 * Frederic can go live without a rebuild. Nothing is invented — any handle
 * left unconfigured shows a disabled placeholder rather than a broken link.
 */
export const socials: Social[] = [
  {
    id: "linkedin",
    name: "LinkedIn",
    description: "Thought leadership, career, AI, business and ideas.",
    icon: Linkedin,
    accent: "96, 174, 255",
    url:
      (env.VITE_LINKEDIN as string | undefined) ??
      "https://linkedin.com/in/fredericidowu",
  },
  {
    id: "instagram",
    name: "Instagram",
    description: "Visual storytelling, creativity and personal brand.",
    icon: Instagram,
    accent: "244, 132, 214",
    url: (env.VITE_INSTAGRAM as string | undefined) ?? null,
  },
  {
    id: "x",
    name: "X",
    description: "Ideas, opinions and conversations.",
    icon: Twitter,
    accent: "220, 226, 240",
    url: (env.VITE_X as string | undefined) ?? null,
  },
  {
    id: "facebook",
    name: "Facebook",
    description: "Updates, community and connection.",
    icon: Facebook,
    accent: "96, 174, 255",
    url: (env.VITE_FACEBOOK as string | undefined) ?? null,
  },
  {
    id: "youtube",
    name: "YouTube",
    description: "Video, education and thought leadership.",
    icon: Youtube,
    accent: "255, 118, 118",
    url: (env.VITE_YOUTUBE as string | undefined) ?? null,
  },
  {
    id: "tiktok",
    name: "TikTok",
    description: "Short-form ideas and insights.",
    icon: Music2,
    accent: "120, 224, 214",
    url: (env.VITE_TIKTOK as string | undefined) ?? null,
  },
  {
    id: "substack",
    name: "Substack",
    description: "Long-form writing and thinking.",
    icon: BookOpen,
    accent: "255, 168, 92",
    url: (env.VITE_SUBSTACK as string | undefined) ?? null,
  },
  {
    id: "medium",
    name: "Medium",
    description: "Essays and professional insights.",
    icon: FileText,
    accent: "200, 208, 222",
    url: (env.VITE_MEDIUM as string | undefined) ?? null,
  },
  {
    id: "spotify",
    name: "Spotify",
    description: "Audio and selected listening.",
    icon: AudioLines,
    accent: "90, 212, 150",
    url: (env.VITE_SPOTIFY as string | undefined) ?? null,
  },
];
