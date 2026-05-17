import type { Project, ProjectCategory } from "@/types/project";

export const PROJECTS: Project[] = [
  {
    id: "ransomware",
    category: "security",
    accent: "accent",
    type: "Final Year Project",
    title: "Ransomware Simulation & Detection System",
    period: "Apr 2025 – May 2025",
    stack: "Python · PyQt5 · Security Automation",
    excerpt:
      "Dual-purpose lab: simulate attack patterns and detect abnormal encryption in real time with alerts and recovery workflows.",
    overview:
      "Built a dual-purpose Python application that both simulates ransomware attack behaviour and detects it in real time. The goal was to study actual ransomware attack vectors in a safe, controlled environment and develop a reliable detection engine.",
    highlights: [
      "Simulated ransomware behaviour including file encryption patterns, directory traversal, and process injection techniques",
      "Built a Python-based detection engine using file system monitoring to identify abnormal encryption activity",
      "Implemented alert triggering with automated backup and file recovery workflows on detection",
      "Used PyQt5 to build a GUI dashboard for monitoring system state and viewing alerts",
      "Studied MITRE ATT&CK techniques related to ransomware to ensure realistic simulation",
    ],
    tags: [
      "Python",
      "PyQt5",
      "Ransomware",
      "Incident Response",
      "Threat Detection",
      "MITRE ATT&CK",
      "NextIn Studio",
    ],
    links: [
      {
        href: "https://github.com/HithaishiSP2004/Ransomware_detection",
        label: "GitHub repository",
        external: true,
      },
    ],
  },
  {
    id: "phishing",
    category: "security",
    accent: "cyan",
    type: "Mini Project",
    title: "Phishing Website Detection using URL Features",
    period: "Dec 2024 – Feb 2025",
    stack: "Python · Scikit-learn · Streamlit",
    excerpt:
      "ML pipeline on lexical URL features with ~99.5% test accuracy, deployed as an interactive Streamlit app.",
    overview:
      "Built a phishing URL detection system using machine learning and lexical feature engineering, then deployed it as a real-time Streamlit app for instant risk assessment.",
    highlights: [
      "Extracted and engineered lexical URL features such as length, digit count, special characters, HTTPS usage, subdomain depth, and entropy",
      "Trained and evaluated a Random Forest classifier using Scikit-learn on a balanced phishing vs legitimate URL dataset",
      "Achieved approximately 99.5% accuracy on the test dataset during offline evaluation",
      "Implemented explainable detection logic to highlight why a URL is flagged",
      "Deployed the model as a real-time Streamlit web application with instant risk level output",
    ],
    tags: [
      "Python",
      "Machine Learning",
      "Scikit-learn",
      "Streamlit",
      "Phishing Detection",
      "NextIn Studio",
    ],
    links: [
      {
        href: "https://phishing-detection-by-url.streamlit.app/",
        label: "Launch Streamlit app",
        external: true,
      },
    ],
  },
  {
    id: "mandya",
    category: "web",
    accent: "violet",
    type: "Team Project · MCA 1st Semester",
    title: "Mandya Mobility – Smart Rural Transport",
    period: "Nov 2025 – Dec 2025",
    stack: "React · TypeScript · Vite · Leaflet · PWA",
    excerpt:
      "Rural bus mobility PWA: route search, timetables, live map — offline-first and tuned for low-end devices.",
    overview:
      "A team-built smart transportation web app designed to improve rural bus mobility in Mandya district. Focused on real usability for rural commuters with offline support and mobile-first design.",
    highlights: [
      "Built bus route search, timetable viewing, and live map tracking using Leaflet.js on an interactive map",
      "Developed as a Progressive Web App (PWA) with offline support and app-like fullscreen experience",
      "Mobile-first, responsive design optimised for low-end devices used in rural areas",
      "Implemented using React, TypeScript and Vite for a fast, maintainable codebase",
      "Collaborated on design, components, and deployment on Vercel",
    ],
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "Leaflet.js",
      "PWA",
      "Team Project",
      "NextIn Studio",
    ],
    links: [
      {
        href: "https://mandya-mobility.vercel.app/",
        label: "Live deployment",
        external: true,
      },
    ],
  },
  {
    id: "flowDating",
    category: "design",
    accent: "rose",
    type: "NextIn · Mobile App · Stealth",
    title: "Flow — Dating App",
    period: "2025 — In design",
    stack: "Figma · UI/UX · NextIn Studio",
    excerpt:
      "NextIn-original product in stealth: new interaction model and philosophy-first dating experience.",
    overview:
      "Flow is a dating app I'm designing under my NextIn Studios dream brand (not a registered company yet) — a new kind of connection experience. Currently in design phase and intentionally kept in stealth mode.",
    highlights: [
      "Full concept protected during design phase",
      "UI/UX exploration in Figma with a unique interaction model",
      "Philosophy: connections should feel natural, not transactional",
      "Planned engineering kickoff after design lock",
    ],
    tags: ["Figma", "UI/UX", "Mobile", "Stealth", "NextIn Studio"],
    links: [],
  },
];

export const PROJECT_FILTERS: {
  id: "all" | ProjectCategory;
  label: string;
}[] = [
  { id: "all", label: "All systems" },
  { id: "security", label: "Security & ML" },
  { id: "web", label: "Web & PWA" },
  { id: "design", label: "Product & UX" },
];

export function getProjectById(id: string): Project | undefined {
  return PROJECTS.find((p) => p.id === id);
}
