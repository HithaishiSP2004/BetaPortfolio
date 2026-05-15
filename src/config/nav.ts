import {
  BookOpen,
  Briefcase,
  Home,
  LayoutGrid,
  Radio,
  Trophy,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  id: string;
  label: string;
  shortLabel: string;
  href: string;
  icon: LucideIcon;
};

/** Section ids must match DOM `id` on scroll targets */
export const NAV_SECTIONS: NavItem[] = [
  { id: "hero", label: "Home", shortLabel: "Home", href: "#hero", icon: Home },
  {
    id: "overview",
    label: "Command deck",
    shortLabel: "Deck",
    href: "#overview",
    icon: LayoutGrid,
  },
  {
    id: "projects",
    label: "Projects",
    shortLabel: "Work",
    href: "#projects",
    icon: Briefcase,
  },
  {
    id: "hackathons",
    label: "Hackathons",
    shortLabel: "Hack",
    href: "#hackathons",
    icon: Trophy,
  },
  {
    id: "research",
    label: "Research",
    shortLabel: "R&D",
    href: "#research",
    icon: BookOpen,
  },
  {
    id: "contact",
    label: "Signal",
    shortLabel: "Ping",
    href: "#contact",
    icon: Radio,
  },
];

export const NAV_SECTION_IDS = NAV_SECTIONS.map(
  (s) => s.id
) as readonly string[];
