import type { BlogPost } from "@/types/research";

/** Source of truth until MDX pipeline (Phase 5 scaffold → Contentlayer later). */
export const BLOG_POSTS: BlogPost[] = [
  {
    id: "siem-intro",
    title: "Getting Started with SIEM Monitoring",
    date: "May 2026",
    href: "https://medium.com/@hithaishi",
    excerpt: "Baseline patterns for alert triage and log discipline.",
    draft: true,
  },
  {
    id: "ransomware-py",
    title: "Building Ransomware Detection with Python",
    date: "Apr 2026",
    href: "https://medium.com/@hithaishi",
    excerpt: "From simulation to filesystem signals and safe lab practice.",
    draft: true,
  },
];

export const MEDIUM_PROFILE = "https://medium.com/@hithaishi";
