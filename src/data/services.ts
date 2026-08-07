import type { LucideIcon } from "lucide-react";
import {
  Sparkles,
  PenLine,
  Users,
  Clapperboard,
  Languages,
  Compass,
} from "lucide-react";

export type ServiceId =
  | "ai-prompt-engineering"
  | "content-writing"
  | "social-media"
  | "design-video"
  | "translation"
  | "brand-strategy";

export type AccentKey =
  | "ai"
  | "content"
  | "social"
  | "design"
  | "translation"
  | "brand";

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
    id: "ai-prompt-engineering",
    title: "AI Prompt Engineering",
    shortTitle: "AI",
    category: "Artificial Intelligence",
    descriptor: "Designing intelligent prompts, workflows and AI systems.",
    positioning:
      "I design prompts, systems and AI workflows that turn ideas into useful outcomes.",
    accent: "ai",
    icon: Sparkles,
    capabilities: [
      "Prompt Strategy & Architecture",
      "AI Workflow Design",
      "Custom GPTs & AI Assistants",
      "AI Content Systems",
      "AI Automation",
      "Training & Consultation",
    ],
    process: [
      { label: "Understand", detail: "Map the goal, context and constraints." },
      { label: "Design", detail: "Shape the prompt strategy and structure." },
      { label: "Build", detail: "Assemble the system, assistant or workflow." },
      { label: "Optimize", detail: "Test, refine and harden for real use." },
    ],
    cta: "Have an AI project in mind?",
  },
  {
    id: "content-writing",
    title: "Content Writing & Copywriting",
    shortTitle: "Content",
    category: "Words that move people",
    descriptor: "Creating content that informs, engages and moves people to action.",
    positioning:
      "I craft clear, compelling and conversion-focused content that informs, engages and drives action.",
    accent: "content",
    icon: PenLine,
    capabilities: [
      "Blog Posts & Articles",
      "Website Copy",
      "Landing Page Copy",
      "SEO Content",
      "Email Sequences",
      "Brand Storytelling",
      "LinkedIn Thought Leadership",
      "Social Content",
    ],
    process: [
      { label: "Understand", detail: "Learn the audience, voice and intent." },
      { label: "Outline", detail: "Structure the narrative and key messages." },
      { label: "Write", detail: "Draft with clarity, rhythm and purpose." },
      { label: "Refine", detail: "Edit for impact, flow and conversion." },
    ],
    cta: "Need words that work?",
  },
  {
    id: "social-media",
    title: "Social Media & Community Management",
    shortTitle: "Social",
    category: "Audience & community",
    descriptor: "Building audiences, communities and meaningful digital experiences.",
    positioning:
      "I help brands build communities, create meaningful content and turn attention into lasting audience relationships.",
    accent: "social",
    icon: Users,
    capabilities: [
      "Social Media Strategy",
      "Content Planning",
      "Content Creation",
      "Community Management",
      "Audience Growth",
      "Analytics",
      "Campaign Strategy",
    ],
    process: [
      { label: "Understand", detail: "Define the audience and the goal." },
      { label: "Plan", detail: "Build the strategy and content calendar." },
      { label: "Create", detail: "Produce and publish with consistency." },
      { label: "Grow", detail: "Engage, measure and compound the community." },
    ],
    cta: "Ready to grow your community?",
  },
  {
    id: "design-video",
    title: "Graphic Design & Video Editing",
    shortTitle: "Design",
    category: "Visual storytelling",
    descriptor: "Turning ideas into compelling visual stories.",
    positioning:
      "I turn ideas into compelling visual stories — from brand assets to short-form video that stops the scroll.",
    accent: "design",
    icon: Clapperboard,
    capabilities: [
      "Social Media Design",
      "Brand Assets",
      "Presentation Design",
      "LinkedIn Graphics",
      "Short-form Video",
      "Promotional Video",
      "Visual Storytelling",
    ],
    process: [
      { label: "Understand", detail: "Clarify the message and the medium." },
      { label: "Concept", detail: "Explore directions and visual language." },
      { label: "Produce", detail: "Design and edit to a polished finish." },
      { label: "Deliver", detail: "Ship assets sized for every platform." },
    ],
    cta: "Have a visual to bring to life?",
  },
  {
    id: "translation",
    title: "French ↔ English Translation",
    shortTitle: "Translation",
    category: "Across languages & cultures",
    descriptor: "Making communication clear across languages and cultures.",
    positioning:
      "Clear, natural and context-aware communication across French and English.",
    accent: "translation",
    icon: Languages,
    capabilities: [
      "Document Translation",
      "Localization",
      "Transcription",
      "Subtitling",
      "Content Translation",
      "Business Communication",
    ],
    process: [
      { label: "Understand", detail: "Read for meaning, tone and context." },
      { label: "Translate", detail: "Render it naturally in the target language." },
      { label: "Localize", detail: "Adapt for culture, nuance and audience." },
      { label: "Review", detail: "Proof for accuracy and fluency." },
    ],
    cta: "Need to be understood in both languages?",
  },
  {
    id: "brand-strategy",
    title: "Brand Development & Strategy",
    shortTitle: "Brand",
    category: "Meaning & positioning",
    descriptor:
      "Helping brands clarify who they are, what they stand for and why people should care.",
    positioning:
      "I help people and organizations clarify what they stand for, communicate it consistently and build brands people remember.",
    accent: "brand",
    icon: Compass,
    capabilities: [
      "Brand Strategy",
      "Positioning",
      "Messaging",
      "Brand Identity",
      "Content Strategy",
      "Audience Strategy",
      "Creative Direction",
    ],
    process: [
      { label: "Discover", detail: "Understand the people and the purpose." },
      { label: "Define", detail: "Clarify positioning and core messaging." },
      { label: "Design", detail: "Shape a consistent identity system." },
      { label: "Direct", detail: "Guide how the brand shows up everywhere." },
    ],
    cta: "Ready to clarify your brand?",
  },
];

export const serviceById = (id: string): Service | undefined =>
  services.find((s) => s.id === id);
