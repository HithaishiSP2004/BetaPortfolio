export type EducationAccent = "accent" | "cyan" | "violet";

export type EducationKind = "degree" | "certification" | "achievement";

export type EducationNode = {
  id: string;
  kind: EducationKind;
  title: string;
  organization: string;
  period: string;
  status: "active" | "completed" | "in-progress";
  /** 0–100 for progress ring / bar (e.g. degree completion estimate) */
  progress?: number;
  summary: string;
  overview: string;
  domains: { label: string; level: number }[];
  coursework?: string[];
  highlights?: string[];
  accent: EducationAccent;
};
