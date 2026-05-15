/**
 * PDFs must live under `web/public/` with these exact filenames (or update paths).
 * Download attribute uses friendly names in the browser save dialog.
 */
export const RESUMES = [
  {
    id: "cybersecurity",
    label: "Cybersecurity resume",
    href: "/resume-cybersecurity.pdf",
    downloadAs: "Hithaishi-SP-Resume-Cybersecurity.pdf",
  },
  {
    id: "software",
    label: "Software developer resume",
    href: "/resume-software-developer.pdf",
    downloadAs: "Hithaishi-SP-Resume-Software-Developer.pdf",
  },
] as const;
