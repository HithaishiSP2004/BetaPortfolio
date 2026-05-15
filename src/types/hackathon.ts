export type HackathonLink = { href: string; label: string };

export type Hackathon = {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  /** Short line under title */
  tagline: string;
  meta: { label: string; value: string }[];
  techStack: string;
  excerpt: string;
  problem: string;
  team: string;
  overview: string;
  highlights: string[];
  tags: string[];
  links: HackathonLink[];
  /** Mission accent */
  accent: "violet" | "cyan" | "accent";
};
