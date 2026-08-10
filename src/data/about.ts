/**
 * About content — sourced strictly from provided facts. Nothing fabricated.
 */

export const about = {
  story: [
    "Frédéric Idowu Oluwasola works where language, diplomacy and presence meet. A bilingual communication specialist operating between Lagos, California and the wider Pan-African stage, he helps institutions and leaders sound as credible in French as they are in English.",
    "His mandate spans French language mastery, translation and interpretation, professional event hosting, diplomatic brand systems and cross-cultural strategy. He moves fluently across five languages — English, French, Yoruba, Dioula and Pidgin — and across the cultural fault lines between anglophone ambition and the francophone market.",
    "He has been trusted by the African Union, GIZ and federal governments across 12+ nations — from continental brand governance to national flagship programs. The throughline is simple: in the rooms where a single sentence can move a continent, the voice people hear should match the level of the room.",
  ],
  whatIDo:
    "I help high-profile clients, Pan-African and diplomatic institutions, and English founders entering francophone Africa communicate at the highest register — through French preparation, translation and interpretation, professional event hosting, diplomatic brand systems and cross-cultural strategy.",
  beliefs: [
    {
      title: "Language",
      detail: "Fluency isn't words — it's trust, etiquette and instinct.",
    },
    {
      title: "Diplomacy",
      detail: "The right sentence, in the right tongue, moves a continent.",
    },
    {
      title: "Presence",
      detail: "How you hold a room is part of the message.",
    },
    {
      title: "Bridge-Building",
      detail: "Where most see borders, I build the crossing.",
    },
  ],
  experience: [
    {
      role: "Communications & Media Director",
      org: "AfroAngle — California",
      detail:
        "Directing communications and media technology for a California-based African media platform; led a five-nation field expedition documenting the Ejigbo diaspora.",
    },
    {
      role: "Bilingual Communication Specialist & Consultant",
      org: "Independent — Pan-African",
      detail:
        "French preparation, translation & interpretation, event hosting, diplomatic brand systems and cross-cultural strategy for institutions, ministries and executives.",
    },
    {
      role: "Brand & Communications Partner",
      org: "African Union · GIZ programs",
      detail:
        "Visual identity direction and bilingual asset governance across programs in 12+ African nations.",
    },
    {
      role: "President",
      org: "ELISSA — University of Lagos",
      detail:
        "Led the European Languages and Integration Studies Students Association across events, community and advocacy.",
    },
  ],
  education: [
    {
      title: "University of Lagos",
      detail: "B.A. French",
    },
  ],
  certifications: [
    "DELF / DALF — French proficiency",
    "TEF · TCF — French exam preparation & readiness",
    "ALX Foundation",
    "Access Bank / Udacity Tech Program",
    "Data Analytics",
  ],
  languages: [
    { name: "French", level: "Professional" },
    { name: "English", level: "Fluent" },
    { name: "Yoruba", level: "Native" },
    { name: "Dioula", level: null },
    { name: "Pidgin", level: "Fluent" },
  ] as { name: string; level: string | null }[],
  recognition: [
    {
      title: "Mandated & Trusted",
      org: "African Union · GIZ",
      detail: "Brand governance and bilingual systems across 12+ nations.",
    },
    {
      title: "National Flagship",
      org: "Fed. Ministry of Art, Culture & Creative Economy",
      detail: "Identity for Nigeria's first federally funded national art residency.",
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
