import type { ResearchFilter, ResearchPaper, SpeakingItem } from "@/types/research";

export const RESEARCH_PAPERS: ResearchPaper[] = [
  {
    id: "phishing-ml",
    title: "ML-Based Phishing URL Detection: A Comparative Analysis",
    venue: "Chanakya University Journal",
    year: "2025",
    draft: true,
  },
];

export const SPEAKING: SpeakingItem[] = [
  {
    id: "gemini-workshop",
    title: "Google Gemini AI Campus Workshop",
    venue: "Chanakya University",
    date: "Mar 2026",
  },
  {
    id: "cyber-101",
    title: "Cybersecurity 101 for Beginners",
    venue: "GFG Campus Event",
    date: "Feb 2026",
  },
];

export const RESEARCH_FILTERS: {
  id: ResearchFilter;
  label: string;
}[] = [
  { id: "all", label: "All channels" },
  { id: "blogs", label: "Medium" },
  { id: "papers", label: "Papers" },
  { id: "speaking", label: "Speaking" },
];
