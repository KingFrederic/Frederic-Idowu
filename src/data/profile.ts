/**
 * Central profile configuration — the single source of truth for identity.
 *
 * Private contact details are configurable via environment variables so the
 * card can go live without a rebuild. Anything set to `null` renders as a
 * tasteful disabled / "coming soon" state instead of a broken link.
 */

const env = import.meta.env;

export const profile = {
  name: "Frédéric Idowu Oluwasola",
  firstName: "Frédéric",
  tagline: "Diplomatic Bilingual Communication Specialist",
  role: "Diplomatic Bilingual Communication Specialist",
  description:
    "Where anglophone ambition meets the francophone market — translated, hosted and presided over. Trusted by the African Union, GIZ and federal governments across 12+ nations.",
  location: "Lagos · California · Pan-African",
  availability: "Available — Engagements & Mandates",
  portrait: "/portrait.jpg",

  /** Direct contact — supplied values only, else null. */
  contact: {
    email: (env.VITE_EMAIL as string | undefined) ?? "fredericidowu@gmail.com",
    phone: (env.VITE_PHONE as string | undefined) ?? "+234 706 227 3466",
    // Not provided — leave null until supplied. Renders as disabled.
    whatsapp: (env.VITE_WHATSAPP as string | undefined) ?? null,
    website:
      (env.VITE_WEBSITE as string | undefined) ?? "https://fredericidowu.com",
  },
} as const;

export type Profile = typeof profile;
