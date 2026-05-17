import { BLOG_POSTS } from "@/data/blogs";
import { HACKATHONS } from "@/data/hackathons";
import { PROJECTS } from "@/data/projects";
import { RESEARCH_PAPERS, SPEAKING } from "@/data/research";
import type { TerminalEntry } from "@/types/terminal";

/** Data-driven terminal script — sourced from portfolio data, not hardcoded fluff. */
export function buildTerminalEntries(): TerminalEntry[] {
  const entries: TerminalEntry[] = [
    {
      type: "boot",
      command: "nextin-uplink --session hithaishi@portfolio",
      output: [
        "[kernel] Chanakya University · MCA Cybersecurity",
        "[auth]   Identity verified — Hithaishi S P",
        "[link]   Encrypted channel open · SOC + SWE tracks active",
      ],
      status: "ok",
    },
    {
      type: "status",
      command: "status --brief --human",
      output: [
        "ROLE     open → Cybersecurity · SOC · Software Engineering",
        "BASE     Karnataka, India",
        "STUDIO   NextIn Studios — dream brand (unregistered) · AI/security builds",
        "OPS      5+ internships · 8+ shipped projects · hackathon finalist",
      ],
      status: "info",
    },
    {
      type: "stack",
      command: "cat /etc/nextin/stack.conf",
      output: [
        "lang=Python,TypeScript,React,Next.js",
        "cloud=AWS,Azure",
        "security=SIEM,threat-detection,ethical-hacking,MITRE",
        "ai=Gemini,ML-pipelines,RAG-ready assistants",
      ],
      status: "ok",
    },
  ];

  for (const p of PROJECTS) {
    entries.push({
      type: "project",
      command: `deploy ${p.id} --profile ${p.category}`,
      output: [
        `▸ ${p.title}`,
        `  ${p.period} · ${p.stack}`,
        `  ${p.excerpt}`,
        ...(p.links[0]
          ? [`  → ${p.links[0].label}: ${p.links[0].href}`]
          : ["  → links: classified / stealth"]),
      ],
      status: p.category === "security" ? "ok" : "info",
    });
  }

  for (const h of HACKATHONS) {
    if (h.id === "reserve") {
      entries.push({
        type: "hackathon",
        command: "queue hackathon --next",
        output: [
          "▸ Next mission dossier — standby",
          "  Slot reserved in hackathons.ts for the next sprint.",
        ],
        status: "warn",
      });
      continue;
    }
    entries.push({
      type: "hackathon",
      command: `hackathon report --id ${h.id}`,
      output: [
        `▸ ${h.title} — ${h.subtitle}`,
        `  ${h.badge}`,
        `  ${h.tagline}`,
        `  stack: ${h.techStack}`,
        ...(h.links[0] ? [`  → ${h.links[0].href}`] : []),
      ],
      status: "ok",
    });
  }

  for (const paper of RESEARCH_PAPERS) {
    entries.push({
      type: "research",
      command: `research pull --id ${paper.id}`,
      output: [
        `▸ ${paper.title}`,
        `  ${paper.venue} · ${paper.year}${paper.draft ? " · [draft]" : ""}`,
      ],
      status: paper.draft ? "warn" : "ok",
    });
  }

  for (const talk of SPEAKING) {
    entries.push({
      type: "speaking",
      command: `events list --venue "${talk.venue}"`,
      output: [`▸ ${talk.title}`, `  ${talk.date} · ${talk.venue}`],
      status: "info",
    });
  }

  if (BLOG_POSTS.length > 0) {
    entries.push({
      type: "learning",
      command: "blog sync --medium",
      output: BLOG_POSTS.slice(0, 4).map((b) => `▸ ${b.title} (${b.date})`),
      status: "info",
    });
  }

  entries.push({
    type: "boot",
    command: "echo 'Ready — scroll projects or open Signal (#contact)'",
    output: [
      "hint: use nav · ask the AI assistant · download cybersecurity or SWE resume",
    ],
    status: "ok",
  });

  return entries;
}
