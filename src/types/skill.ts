export type SkillCategory =
  | "cybersecurity"
  | "ai"
  | "cloud"
  | "frontend"
  | "backend"
  | "devops"
  | "tools"
  | "os"
  | "siem"
  | "automation"
  | "prompt-engineering";

export type Skill = {
  id: string;
  name: string;
  category: SkillCategory;
  /** 0–100 proficiency indicator */
  level: number;
  tools: string[];
  /** Constellation position (%), desktop only */
  x: number;
  y: number;
};

export const SKILL_CATEGORY_LABELS: Record<SkillCategory, string> = {
  cybersecurity: "Cybersecurity",
  ai: "AI & ML",
  cloud: "Cloud",
  frontend: "Frontend",
  backend: "Backend",
  devops: "DevOps",
  tools: "Tools",
  os: "OS",
  siem: "SIEM",
  automation: "Automation",
  "prompt-engineering": "Prompt engineering",
};
