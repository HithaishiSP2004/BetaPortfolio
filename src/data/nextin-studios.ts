export type NextInVenture = {
  id: string;
  title: string;
  status: string;
  description: string;
  href: string;
};

export const NEXTIN_STUDIOS = {
  name: "NextIn Studios",
  tagline: "Next Innovations",
  glyph: "N≡xt·In",
  founder: "Hithaishi S P",
  /** When you started building under this name — not a company registration date */
  buildingSince: "2024",
  location: "Bengaluru, India",
  legalNote:
    "Dream startup name — not formally registered yet. Every app and lab on this site is built under the NextIn umbrella as I grow toward incorporation.",
  mission:
    "The name I’m building toward: a home for cybersecurity tools, AI products, and full-stack experiments — one brand on the repos and portfolios until the company is real on paper.",
  about: [
    "NextIn Studios is my dream startup name. I haven’t registered it as a company yet — it’s the banner I ship under while I study, intern, and hackathon-build.",
    "Anything tagged **NextIn Studio** here (ransomware lab, phishing ML, Mandya Mobility, Flow, FLOW BI, this portfolio) is an application I built under that name, not a separate employer or client.",
    "The wordplay is *next in* line — small telemetry, honest engineering, and products that could live in a SOC or on a founder’s laptop.",
  ],
  pillars: [
    "Ship real apps under one dream brand",
    "Cyber + AI craft (Gemini, Python, full-stack)",
    "Stealth products until they’re ready (Flow)",
  ],
  ventures: [
    {
      id: "flow-app",
      title: "Flow — dating app",
      status: "Stealth · Figma / UX",
      description:
        "A NextIn-branded product in design — new interaction model, philosophy-first connections; engineering after design lock.",
      href: "#projects",
    },
    {
      id: "flow-bi",
      title: "FLOW · AI BI dashboard",
      status: "Shipped · GFG Hackathon",
      description:
        "Built under NextIn branding — Gemini 2.5 Flash analytics in 48h, 1st runner up, Top 10 finalist.",
      href: "#hackathons",
    },
    {
      id: "security-labs",
      title: "Security lab suite",
      status: "Active · Python / ML",
      description:
        "Ransomware simulation + detection, phishing URL ML (~99.5% accuracy) — internship and portfolio proof.",
      href: "#projects",
    },
    {
      id: "portfolio-uplink",
      title: "Portfolio uplink",
      status: "Live · This site",
      description:
        "This cinematic site — live terminal, AI assistant, contact uplink — public HQ for the NextIn name.",
      href: "#overview",
    },
  ] satisfies NextInVenture[],
  contact: {
    label: "Collaborate on NextIn builds",
    email: "sphithaishi2004@gmail.com",
    subject: "NextIn%20Studios%20—%20collaboration",
  },
} as const;
