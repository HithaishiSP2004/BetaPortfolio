/** Offline Q&A when Gemini is not configured or the network fails. */

const CANS: { keys: string[]; reply: string }[] = [
  {
    keys: ["project", "build", "github", "ransomware", "phishing", "mandya", "flow"],
    reply:
      "Featured builds include the ransomware simulation & detection lab (Python/PyQt5), phishing URL ML + Streamlit, Mandya Mobility PWA (React/TS/Leaflet), the FLOW AI BI hackathon dashboard (Next.js + Gemini), and the Flow dating app in stealth design. Open **Projects** or **Hackathons** on this site for dossiers and links.",
  },
  {
    keys: ["hackathon", "gfg", "flow bi", "48"],
    reply:
      "FLOW — AI BI Dashboard was built for a GeeksforGeeks hackathon (~48h): natural language to charts, CSV profiling, hallucination guard, voice I/O, multi-tab analysis. Repo: github.com/HithaishiSP2004/Flow_AI_BI — details are in **Hackathons**.",
  },
  {
    keys: ["contact", "email", "hire", "intern", "linkedin"],
    reply:
      "Reach out at **sphithaishi2004@gmail.com**, LinkedIn **hithaishi-s-p-192a0a244**, or GitHub **HithaishiSP2004**. Open the **Signal** section for quick actions.",
  },
  {
    keys: ["study", "degree", "university", "mca", "cyber"],
    reply:
      "Hithaishi is an MCA student specialising in **Cybersecurity** at **Chanakya University** (Bangalore area), with hands-on work in ethical hacking, SIEM, threat detection, cloud (AWS/Azure), and full-stack delivery.",
  },
];

const DEFAULT =
  "I'm running in **offline mode** (no Gemini API key on this deployment). Add `GEMINI_API_KEY` to `.env.local` and restart `npm run dev` for live answers. Meanwhile, browse **Projects**, **Hackathons**, and **Research** on this page, or use the contact block for direct outreach.";

export function getFallbackAssistantReply(userText: string): string {
  const q = userText.toLowerCase();
  for (const row of CANS) {
    if (row.keys.some((k) => q.includes(k))) return row.reply;
  }
  return DEFAULT;
}
