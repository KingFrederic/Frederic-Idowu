/**
 * Central profile configuration — the single source of truth for identity.
 *
 * Private contact details are configurable. Anything set to `null` renders
 * as a tasteful disabled / "coming soon" state instead of a broken link.
 * Fill these in (or wire them to environment variables) to go live — nothing
 * here is fabricated.
 */

const env = import.meta.env;

export const profile = {
  name: "Frederic Idowu",
  firstName: "Frederic",
  tagline: "AI • Creative • Communication • Strategy",
  role: "AI, Creative, Communication & Strategy",
  description:
    "I help brands, organizations and people communicate clearly, create boldly and turn ideas into impact.",
  location: "Lagos, Nigeria",
  availability: "Open to Opportunities",
  portrait: "/portrait.jpg",

  /** Direct contact — supplied values only, else null. */
  contact: {
    email: (env.VITE_EMAIL as string | undefined) ?? "fredkonsult@gmail.com",
    // Not provided — leave null until supplied. Renders as disabled.
    phone: (env.VITE_PHONE as string | undefined) ?? null,
    whatsapp: (env.VITE_WHATSAPP as string | undefined) ?? null,
    website: (env.VITE_WEBSITE as string | undefined) ?? "https://frederic.id",
  },
} as const;

export type Profile = typeof profile;
