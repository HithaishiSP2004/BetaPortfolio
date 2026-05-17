"use client";

import { useMemo } from "react";

import { NAV_SECTION_IDS } from "@/config/nav";
import { useActiveSection } from "@/hooks/use-active-section";

/** 0–1 visual weight for global ambient layer per scroll section */
const SECTION_INTENSITY: Record<string, number> = {
  hero: 1,
  overview: 0.9,
  skills: 0.84,
  projects: 0.76,
  hackathons: 0.78,
  education: 0.74,
  research: 0.72,
  contact: 0.62,
};

export function useBackgroundIntensity() {
  const activeId = useActiveSection(NAV_SECTION_IDS);

  return useMemo(
    () => SECTION_INTENSITY[activeId] ?? 0.75,
    [activeId]
  );
}
