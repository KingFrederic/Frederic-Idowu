import { profile } from "@/data/profile";

/** Native share where available, clipboard fallback otherwise. */
export async function shareCard(): Promise<"shared" | "copied" | "failed"> {
  const url = profile.contact.website ?? window.location.origin;
  const data = {
    title: profile.name,
    text: `${profile.name} — ${profile.tagline}`,
    url,
  };
  try {
    if (navigator.share) {
      await navigator.share(data);
      return "shared";
    }
  } catch {
    return "failed";
  }
  try {
    await navigator.clipboard.writeText(url);
    return "copied";
  } catch {
    return "failed";
  }
}
