import type { ServiceId } from "./services";

/**
 * Portfolio data model. Add real projects here as they're ready — the UI
 * generates case-study pages from this data with no component changes.
 * Left intentionally empty: no work is fabricated. Services with no projects
 * render a tasteful "Selected work coming soon" state.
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

export const projects: Project[] = [];

export const projectsByService = (id: ServiceId): Project[] =>
  projects.filter((p) => p.category === id);

export const projectById = (id: string): Project | undefined =>
  projects.find((p) => p.id === id);
