import type { ServiceId } from "./services";

/**
 * Portfolio data model. The UI generates case-study pages from this data with
 * no component changes. Services with no projects render a tasteful
 * "Selected work coming soon" state. Nothing here is fabricated — these are
 * real mandates; imagery is left undefined until real assets are supplied.
 */
export type Project = {
  id: string;
  title: string;
  category: ServiceId;
  client?: string;
  thumbnail?: string;
  heroImage?: string;
  summary: string;
  challenge?: string;
  solution?: string;
  outcome?: string;
  tools?: string[];
  year?: string;
  externalUrl?: string;
};

export const projects: Project[] = [
  {
    id: "tikera-africa",
    title: "Tikera Africa",
    category: "diplomatic-brand",
    client: "African Union · GIZ",
    year: "2025",
    summary:
      "Visual identity direction and bilingual asset governance for AU–GIZ programs across 12 African states.",
    challenge:
      "Sustain one credible, multilingual identity across programs running in 12 nations — without letting local execution fracture the brand.",
    solution:
      "Directed the visual system and governed bilingual assets to a shared standard: ~50 design assets per month held to continental consistency.",
    outcome:
      "A single, coherent brand language across borders and languages — institutional credibility that traveled from capital to capital.",
    tools: ["Brand Governance", "Bilingual Systems", "Pan-African"],
  },
  {
    id: "afroangle-expedition",
    title: "AfroAngle Expedition",
    category: "media-direction",
    client: "AfroAngle · California",
    year: "2025–present",
    summary:
      "Directing communications and media technology for a California-based African media platform.",
    challenge:
      "Document the centuries-long Ejigbo diaspora across five nations — as a single, coherent field story.",
    solution:
      "Led a five-nation field expedition across Nigeria, Benin, Togo, Ghana and Côte d'Ivoire, directing communications and media technology on the ground.",
    outcome:
      "A cross-border documentary body of work capturing a living diaspora — continental storytelling with reach into the US.",
    tools: ["Documentary", "Field Direction", "5 Nations"],
  },
  {
    id: "reimagining-hope",
    title: "Reimagining Hope Residency",
    category: "diplomatic-brand",
    client: "Fed. Ministry of Art, Culture & Creative Economy",
    year: "2024",
    summary:
      "Complete visual identity for Nigeria's first federally funded national art residency.",
    challenge:
      "Give a national flagship — a federal-first — an identity worthy of the mandate, end to end.",
    solution:
      "Built the identity from naming through venue branding, merchandise and brand governance for the Federal Ministry of Art, Culture & Creative Economy.",
    outcome:
      "A cohesive national brand for Nigeria's first federally funded art residency — cultural diplomacy made visible.",
    tools: ["National Brand", "Cultural Diplomacy", "Federal"],
  },
];

export const projectsByService = (id: ServiceId): Project[] =>
  projects.filter((p) => p.category === id);

export const projectById = (id: string): Project | undefined =>
  projects.find((p) => p.id === id);
