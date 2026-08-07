import type { AccentKey } from "@/data/services";

/** Accent RGB triplets, mirrored from CSS tokens for JS-driven styling. */
export const accentRGB: Record<AccentKey, string> = {
  ai: "168, 130, 255",
  content: "255, 168, 92",
  social: "90, 212, 150",
  design: "96, 174, 255",
  translation: "244, 132, 214",
  brand: "244, 196, 108",
};

export const rgb = (triplet: string, alpha = 1) =>
  `rgba(${triplet}, ${alpha})`;
