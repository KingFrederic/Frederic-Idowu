import type { LucideIcon } from "lucide-react";
import {
  Languages,
  Mic,
  Palette,
  Globe,
  Clapperboard,
  Presentation,
} from "lucide-react";

export type ServiceId =
  | "french-language"
  | "event-hosting"
  | "diplomatic-brand"
  | "comms-strategy"
  | "media-direction"
  | "speaking";

export type AccentKey =
  | "french"
  | "events"
  | "brand"
  | "strategy"
  | "media"
  | "speaking";

export type ProcessStep = { label: string; detail: string };

export type Service = {
  id: ServiceId;
  title: string;
  shortTitle: string;
  category: string;
  /** One-line descriptor for the homepage row. */
  descriptor: string;
  /** Strong positioning statement for the service page hero. */
  positioning: string;
  accent: AccentKey;
  icon: LucideIcon;
  capabilities: string[];
  process: ProcessStep[];
  cta: string;
};

export const services: Service[] = [
  {
    id: "french-language",
    title: "French Language Mastery",
    shortTitle: "French",
    category: "Flagship · Phare",
    descriptor:
      "High-intensity French, elite tutorials, translation & interpretation.",
    positioning:
      "From immigration-track fluency to boardroom French for public figures — plus conference-grade translation and interpretation across English and French.",
    accent: "french",
    icon: Languages,
    capabilities: [
      "High-Intensity French Preparation (TEF · TCF · DELF)",
      "Immigration, Travel & Relocation Tracks",
      "Special High-Profile French Tutorials",
      "Executive & Public-Figure Coaching",
      "Conference & Ministerial Interpreting",
      "Contractual & Live-Event Translation",
    ],
    process: [
      { label: "Assess", detail: "Map your level, target and deadline." },
      { label: "Immerse", detail: "Build a bespoke, high-intensity plan." },
      { label: "Drill", detail: "Practice under real exam and room conditions." },
      { label: "Certify", detail: "Walk in ready — for the exam or the room." },
    ],
    cta: "Ready to command French?",
  },
  {
    id: "event-hosting",
    title: "Professional Event Hosting",
    shortTitle: "Hosting",
    category: "Flagship · Phare",
    descriptor:
      "Bilingual MC, moderation and run-of-show for high-level events.",
    positioning:
      "Diplomatic galas, continental forums and ministerial roundtables — hosted, moderated and directed in flawless English and French.",
    accent: "events",
    icon: Mic,
    capabilities: [
      "Bilingual Master of Ceremonies",
      "Diplomatic Galas, Summits & Salons",
      "Panel & Plenary Moderation",
      "Ministerial & Investor Convenings",
      "Run-of-Show Direction",
      "Protocol, Cue & Talent Management (EN/FR)",
    ],
    process: [
      { label: "Brief", detail: "Understand the room, protocol and objective." },
      { label: "Script", detail: "Craft the run-of-show and bilingual flow." },
      { label: "Rehearse", detail: "Align talent, cues and timing." },
      { label: "Preside", detail: "Hold the room with presence and precision." },
    ],
    cta: "Have an event to preside over?",
  },
  {
    id: "diplomatic-brand",
    title: "Diplomatic Brand & Visual Systems",
    shortTitle: "Brand",
    category: "Institutional Identity",
    descriptor: "Identity governance for institutions, ministries and programs.",
    positioning:
      "Brand systems and visual governance where institutional credibility is the entire product — built for ministries, unions and pan-African programs.",
    accent: "brand",
    icon: Palette,
    capabilities: [
      "Institutional Brand Systems",
      "Bilingual Asset Governance",
      "Visual Identity & Guidelines",
      "Ministerial & Program Branding",
      "Multilingual Design Standards",
      "Continental Consistency at Scale",
    ],
    process: [
      { label: "Discover", detail: "Understand the mandate and its stakeholders." },
      { label: "Define", detail: "Set the identity and governance rules." },
      { label: "System", detail: "Build assets, standards and templates." },
      { label: "Govern", detail: "Keep the brand consistent across nations." },
    ],
    cta: "Ready to govern your identity?",
  },
  {
    id: "comms-strategy",
    title: "Cross-Cultural Comms Strategy",
    shortTitle: "Strategy",
    category: "Market Entry",
    descriptor: "Anglophone-to-francophone market entry and messaging.",
    positioning:
      "For English founders and organizations crossing into francophone Africa — I translate more than language: instinct, etiquette and trust.",
    accent: "strategy",
    icon: Globe,
    capabilities: [
      "Anglophone → Francophone Market Entry",
      "Cross-Cultural Messaging",
      "Localization Strategy",
      "Stakeholder & Government Relations",
      "Etiquette & Protocol Advisory",
      "Go-to-Market Communications",
    ],
    process: [
      { label: "Map", detail: "Read the market, culture and stakeholders." },
      { label: "Position", detail: "Shape the message for francophone ears." },
      { label: "Localize", detail: "Adapt tone, etiquette and channels." },
      { label: "Launch", detail: "Enter with credibility and trust." },
    ],
    cta: "Entering francophone Africa?",
  },
  {
    id: "media-direction",
    title: "Media & Documentary Direction",
    shortTitle: "Media",
    category: "Storytelling",
    descriptor: "Field expeditions and continental storytelling.",
    positioning:
      "Directing communications and documentary media — from cross-border field expeditions to continental storytelling that carries weight.",
    accent: "media",
    icon: Clapperboard,
    capabilities: [
      "Documentary Direction",
      "Field Expedition Leadership",
      "Communications & Media Technology",
      "Continental Storytelling",
      "Cross-Border Production",
      "Narrative & Editorial Strategy",
    ],
    process: [
      { label: "Frame", detail: "Define the story and its stakes." },
      { label: "Plan", detail: "Scout, schedule and assemble the crew." },
      { label: "Capture", detail: "Direct the shoot across borders." },
      { label: "Craft", detail: "Edit into a film that moves people." },
    ],
    cta: "Have a story to tell?",
  },
  {
    id: "speaking",
    title: "Keynote & Speaking",
    shortTitle: "Speaking",
    category: "Stage & Forum",
    descriptor: "Continental summits and high-level forums.",
    positioning:
      "Keynotes and talks for continental summits and high-level forums — on language, diplomacy and building bridges across Africa's borders.",
    accent: "speaking",
    icon: Presentation,
    capabilities: [
      "Keynote Addresses",
      "Continental Summits & Forums",
      "Panels & Fireside Conversations",
      "Bilingual Delivery (EN/FR)",
      "Language, Diplomacy & Pan-African Bridge-Building",
    ],
    process: [
      { label: "Align", detail: "Understand the audience and the theme." },
      { label: "Shape", detail: "Build the narrative and key ideas." },
      { label: "Rehearse", detail: "Refine delivery and timing." },
      { label: "Deliver", detail: "Take the stage — in English or French." },
    ],
    cta: "Looking for a speaker?",
  },
];

export const serviceById = (id: string): Service | undefined =>
  services.find((s) => s.id === id);
