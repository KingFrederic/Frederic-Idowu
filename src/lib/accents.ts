import type { AccentKey } from "@/data/services";

/** Accent RGB triplets, mirrored from CSS tokens for JS-driven styling. */
export const accentRGB: Record<AccentKey, string> = {
  french: "244, 196, 108", // gold — flagship
  events: "255, 168, 92", // warm orange — flagship
  brand: "244, 132, 214", // magenta/pink
  strategy: "96, 174, 255", // blue
  media: "168, 130, 255", // indigo/purple
  speaking: "90, 212, 150", // green
};

export const rgb = (triplet: string, alpha = 1) =>
  `rgba(${triplet}, ${alpha})`;
