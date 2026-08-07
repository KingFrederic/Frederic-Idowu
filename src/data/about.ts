/**
 * About content — sourced strictly from provided facts. Nothing fabricated.
 */

export const about = {
  story: [
    "Frederic Idowu works where language, technology and creativity meet. A final-year French student at the University of Lagos, he has spent years turning ideas into clear, compelling communication — for brands, organizations and the communities around them.",
    "His work spans AI, content, design, social media, translation and brand strategy. He moves comfortably between English and French, between strategy and craft, and between the people who have a message and the audiences who need to hear it.",
    "As a freelancer and consultant, he has partnered with clients across continents — earning Top Rated Plus status on Upwork and more than $13K in the process. But the throughline isn't the platform. It's a simple belief: good communication changes what's possible.",
  ],
  whatIDo:
    "I help brands, organizations and people communicate clearly, create boldly and turn ideas into impact — across AI, content, design, social media, translation and brand strategy.",
  beliefs: [
    {
      title: "Clarity",
      detail: "The clearest idea wins. I cut noise until the message is obvious.",
    },
    {
      title: "Creativity",
      detail: "Bold ideas earn attention. Safe ones are forgotten.",
    },
    {
      title: "Communication",
      detail: "Everything is a conversation — with an audience, in a language they feel.",
    },
    {
      title: "Impact",
      detail: "The point isn't output. It's outcomes people can measure.",
    },
  ],
  experience: [
    {
      role: "Freelancer & Consultant",
      org: "Independent — Upwork",
      detail:
        "Content, design, social media, community management, translation, brand development and AI for clients worldwide.",
    },
    {
      role: "President",
      org: "ELISSA — University of Lagos",
      detail:
        "Led the European Languages and Integration Studies Students Association across events, community and student advocacy.",
    },
  ],
  education: [
    {
      title: "University of Lagos",
      detail: "B.A. French — final year",
    },
  ],
  certifications: [
    "DELF / DALF B2 — French proficiency",
    "ALX Foundation",
    "Access Bank / Udacity Tech Program",
    "Data Analytics",
  ],
  languages: [
    { name: "French", level: "Professional" },
    { name: "English", level: "Fluent" },
    { name: "Spanish", level: null },
    { name: "Yoruba", level: "Native" },
    { name: "Dioula", level: null },
  ] as { name: string; level: string | null }[],
  recognition: [
    {
      title: "Top Rated Plus",
      org: "Upwork",
      detail: "Top 3% of talent · $13K+ earned",
    },
  ],
  leadership: [
    {
      title: "ELISSA President",
      org: "University of Lagos",
      detail: "European Languages and Integration Studies Students Association",
    },
  ],
} as const;
