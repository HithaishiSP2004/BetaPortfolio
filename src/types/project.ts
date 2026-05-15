export type ProjectCategory = "security" | "web" | "design";

export type ProjectLink = {
  href: string;
  label: string;
  external?: boolean;
};

export type Project = {
  id: string;
  category: ProjectCategory;
  /** Visual accent for card + modal */
  accent: "accent" | "cyan" | "violet" | "rose";
  type: string;
  title: string;
  period: string;
  stack: string;
  excerpt: string;
  overview: string;
  highlights: string[];
  tags: string[];
  links: ProjectLink[];
};
