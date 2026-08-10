import { profile } from "@/data/profile";
import { socials } from "@/data/socials";

/** Build a vCard 3.0 string from configured profile data (no fabrication). */
export function buildVCard(): string {
  const lines: string[] = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:Idowu;Frédéric;Oluwasola;;`,
    `FN:${profile.name}`,
    `TITLE:${profile.role}`,
  ];

  if (profile.contact.email) lines.push(`EMAIL;TYPE=INTERNET:${profile.contact.email}`);
  if (profile.contact.phone) lines.push(`TEL;TYPE=CELL:${profile.contact.phone}`);
  if (profile.contact.website) lines.push(`URL:${profile.contact.website}`);
  lines.push(`ADR;TYPE=WORK:;;;Lagos;;;Nigeria`);

  for (const s of socials) {
    if (s.url) lines.push(`URL;TYPE=${s.name.toUpperCase()}:${s.url}`);
  }

  lines.push("END:VCARD");
  return lines.join("\r\n");
}

/** Trigger a .vcf download in the browser. */
export function downloadVCard() {
  const blob = new Blob([buildVCard()], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Frederic-Idowu.vcf";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
