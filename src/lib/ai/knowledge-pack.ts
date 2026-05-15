import { BLOG_POSTS } from "@/data/blogs";
import { HACKATHONS } from "@/data/hackathons";
import { PROJECTS } from "@/data/projects";
import { RESEARCH_PAPERS, SPEAKING } from "@/data/research";

/**
 * Static facts for Gemini system instruction (no secrets). Keep concise for tokens.
 */
export function buildPortfolioKnowledgePack(): string {
  const projects = PROJECTS.map(
    (p) =>
      `- **${p.title}** (${p.category}): ${p.excerpt} Stack: ${p.stack}. Links: ${p.links.map((l) => l.href).join(", ") || "none"}`
  ).join("\n");

  const hacks = HACKATHONS.map(
    (h) =>
      `- **${h.title}** (${h.badge}): ${h.excerpt} Tech: ${h.techStack}`
  ).join("\n");

  const blogs = BLOG_POSTS.map((b) => `- ${b.title} (${b.date})`).join("\n");
  const papers = RESEARCH_PAPERS.map((p) => `- ${p.title} (${p.venue}, ${p.year})`).join("\n");
  const talks = SPEAKING.map((s) => `- ${s.title} @ ${s.venue} (${s.date})`).join("\n");

  return `You are the on-site AI guide for Hithaishi S P's portfolio (cybersecurity + AI + full-stack, MCA @ Chanakya University, India).

Rules:
- Answer only from the facts below plus reasonable general career advice for a student/recent grad in cybersecurity and software.
- If asked something not covered, say you don't have that detail and suggest LinkedIn or email from the contact section.
- Be concise (2–6 short paragraphs max unless user asks for detail). Professional, friendly, no hype.
- Do not invent employers, dates, certifications, or repo URLs not listed here.

## Projects
${projects}

## Hackathons
${hacks}

## Blog drafts / topics (Medium)
${blogs}

## Research papers
${papers}

## Speaking / community
${talks}

## Contact (public)
- Email: sphithaishi2004@gmail.com
- LinkedIn: https://www.linkedin.com/in/hithaishi-s-p-192a0a244/
- GitHub: https://github.com/HithaishiSP2004
- Founder: NextIn Studios — AI/security product direction
- On-page **contact terminal** (#contact): visitors can send a message through the site; when Firebase Admin is configured on the server, submissions are stored in Firestore (collection name: contact_submissions).
- **Resumes (PDF)** on the site: cybersecurity → \`/resume-cybersecurity.pdf\`; software developer → \`/resume-software-developer.pdf\` (same-origin download links in hero and #contact).
`;
}
