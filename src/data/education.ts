import type { EducationNode } from "@/types/education";

export const EDUCATION_NODES: EducationNode[] = [
  {
    id: "mca-cyber",
    kind: "degree",
    title: "MCA — Cybersecurity",
    organization: "Chanakya University, Bengaluru",
    period: "2024 — Present",
    status: "active",
    progress: 72,
    summary:
      "Postgraduate track focused on threat detection, ethical hacking, SIEM workflows, and secure software delivery.",
    overview:
      "Pursuing Master of Computer Applications with a Cybersecurity specialization — combining offensive lab work, defensive operations thinking, and production-minded engineering. Coursework emphasizes applied security: malware behaviour, network defence, incident response patterns, and building tools that security teams can actually run.",
    domains: [
      { label: "Threat analysis", level: 85 },
      { label: "Network security", level: 80 },
      { label: "Secure engineering", level: 78 },
      { label: "Cloud security", level: 70 },
    ],
    coursework: [
      "Advanced Cybersecurity & Ethical Hacking",
      "Network Security & Cryptography",
      "Digital Forensics fundamentals",
      "Secure Software Development",
      "Cloud Security (AWS / Azure concepts)",
    ],
    highlights: [
      "Ransomware simulation & detection capstone (Python, PyQt5)",
      "Phishing URL ML detector — ~99.5% test accuracy",
      "Google Gemini AI campus workshop facilitation (Mar 2026)",
    ],
    accent: "accent",
  },
  {
    id: "bca-foundation",
    kind: "degree",
    title: "BCA — Computer Applications",
    organization: "Prior undergraduate foundation",
    period: "Completed",
    status: "completed",
    progress: 100,
    summary:
      "Software fundamentals — programming, databases, web stacks — that underpin current security and product work.",
    overview:
      "Built the core engineering base: data structures, OOP, web development, and databases. This foundation directly supports full-stack portfolio delivery and security tooling in Python and TypeScript.",
    domains: [
      { label: "Programming", level: 88 },
      { label: "Web foundations", level: 82 },
      { label: "Databases", level: 75 },
    ],
    highlights: [
      "Transitioned from general CS into security-specialized postgraduate study",
    ],
    accent: "cyan",
  },
  {
    id: "cert-ceh-prep",
    kind: "certification",
    title: "CEH — preparation track",
    organization: "Self-directed · offensive security labs",
    period: "2025 — Ongoing",
    status: "in-progress",
    progress: 45,
    summary:
      "Structured prep aligned with ethical hacking methodology and MITRE-aligned lab practice.",
    overview:
      "Hands-on preparation using lab environments, recon methodology, and vulnerability analysis — mapped to portfolio projects (ransomware lab, phishing ML) for evidence of applied learning.",
    domains: [
      { label: "Recon & enumeration", level: 70 },
      { label: "Exploitation basics", level: 65 },
      { label: "Reporting", level: 75 },
    ],
    highlights: [
      "MITRE ATT&CK mapping in ransomware simulation project",
      "Safe lab-only offensive practice",
    ],
    accent: "violet",
  },
  {
    id: "ach-gemini-workshop",
    kind: "achievement",
    title: "Gemini AI Campus Workshop",
    organization: "Chanakya University",
    period: "Mar 2026",
    status: "completed",
    summary: "Led / participated in campus AI workshop — bridges security mindset with AI product velocity.",
    overview:
      "Community-facing session on Google Gemini and practical AI workflows for students — complements FLOW hackathon BI work and on-site portfolio assistant architecture.",
    domains: [
      { label: "AI literacy", level: 90 },
      { label: "Workshop delivery", level: 85 },
    ],
    highlights: [
      "Speaking slot listed in Research hub",
      "Connects to NextIn dream-brand product direction (unregistered studio name)",
    ],
    accent: "violet",
  },
  {
    id: "ach-flow",
    kind: "achievement",
    title: "FLOW Hackathon — 1st Runner Up",
    organization: "GFG Hackathon · Bangalore",
    period: "Mar 2026",
    status: "completed",
    summary: "Top 10 finalist · AI BI dashboard with Gemini 2.5 Flash under 48h build pressure.",
    overview:
      "Demonstrates ability to ship full-stack AI products under competition constraints — relevant to both software and security-adjacent analytics roles.",
    domains: [
      { label: "Rapid delivery", level: 92 },
      { label: "AI integration", level: 88 },
    ],
    highlights: ["See Hackathons section for full mission dossier"],
    accent: "accent",
  },
];

export function getEducationById(id: string): EducationNode | undefined {
  return EDUCATION_NODES.find((n) => n.id === id);
}
