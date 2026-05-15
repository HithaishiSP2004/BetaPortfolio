"use client";

import { NAV_SECTION_IDS, NAV_SECTIONS } from "@/config/nav";
import { useActiveSection } from "@/hooks/use-active-section";
import { FloatingNav } from "@/components/layout/floating-nav";
import { MobileDock } from "@/components/layout/mobile-dock";

export function SiteNavigation() {
  const activeId = useActiveSection(NAV_SECTION_IDS);

  return (
    <>
      <FloatingNav activeId={activeId} />
      <MobileDock activeId={activeId} />
    </>
  );
}
