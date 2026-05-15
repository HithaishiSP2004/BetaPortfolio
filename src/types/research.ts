export type BlogPost = {
  id: string;
  title: string;
  date: string;
  href: string;
  excerpt?: string;
  draft?: boolean;
};

export type ResearchPaper = {
  id: string;
  title: string;
  venue: string;
  year: string;
  href?: string;
  draft?: boolean;
};

export type SpeakingItem = {
  id: string;
  title: string;
  venue: string;
  date: string;
};

export type ResearchFilter = "all" | "blogs" | "papers" | "speaking";
