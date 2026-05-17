import type { Hackathon } from "@/types/hackathon";

export const HACKATHONS: Hackathon[] = [
  {
    id: "flow",
    badge: "GFG Hackathon · Mar 2026",
    title: "FLOW — AI Business Intelligence Dashboard",
    subtitle: "1st Runner Up · Top 10 Finalist",
    tagline: "Plain English → live charts, with hallucination guard and voice I/O.",
    meta: [
      { label: "Window", value: "48 hours" },
      { label: "Arena", value: "Bangalore" },
      { label: "Model", value: "Gemini 2.5 Flash" },
    ],
    techStack: "Next.js · React · TypeScript · Gemini AI · Chart.js · Zustand · Vercel",
    excerpt:
      "Conversational AI BI: dynamic CSV profiling, multi-tab analysis, and cross-checked AI outputs against real data.",
    problem:
      "Analysts and students need instant insight from messy CSVs without writing SQL or memorizing chart types under hackathon time pressure.",
    team: "Solo build under my NextIn Studios dream brand (unregistered) — full-stack + prompt + UX end-to-end.",
    overview:
      "Built a conversational AI-powered BI dashboard that converts plain English questions into interactive data visualizations instantly, aimed at a GeeksforGeeks hackathon audience that values speed and clarity.",
    highlights: [
      "Natural language to chart with Google Gemini 2.5 Flash",
      "Dynamic CSV profiling — column types, ranges, chart recommendations",
      "Hallucination guard: numbers validated against source CSV before render",
      "Voice input & output for hands-free querying",
      "Multi-tab analysis with shared context for follow-up questions",
    ],
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Gemini AI",
      "Chart.js",
      "Zustand",
      "Vercel",
      "Hackathon",
      "NextIn",
    ],
    links: [
      {
        href: "https://github.com/HithaishiSP2004/Flow_AI_BI",
        label: "GitHub repository",
      },
    ],
    accent: "violet",
  },
  {
    id: "reserve",
    badge: "Upcoming slot",
    title: "Next mission dossier",
    subtitle: "Reserved for your next sprint build",
    tagline: "Drop a new entry in `src/data/hackathons.ts` when the next event ships.",
    meta: [
      { label: "Status", value: "Standby" },
      { label: "Format", value: "24–48h" },
      { label: "Stack", value: "TBD" },
    ],
    techStack: "To be defined per competition brief",
    excerpt:
      "Placeholder card keeps the grid rhythm and documents how to extend the hackathon archive.",
    problem: "—",
    team: "—",
    overview:
      "This slot mirrors the legacy portfolio placeholder: wire real hackathon metadata here when you compete again.",
    highlights: [
      "Duplicate the FLOW object pattern in `hackathons.ts`",
      "Add assets under `public/hackathons/` when you have screenshots",
      "Optional: link demo video or Devpost in `links`",
    ],
    tags: ["Template", "NextIn"],
    links: [],
    accent: "cyan",
  },
];

export function getHackathonById(id: string) {
  return HACKATHONS.find((h) => h.id === id);
}
