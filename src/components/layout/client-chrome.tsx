"use client";

import { CinematicIntro } from "@/components/intro/cinematic-intro";
import { CustomCursor } from "@/components/cursor/custom-cursor";
import { PortfolioAssistant } from "@/components/ai/portfolio-assistant";

export default function ClientChrome() {
  return (
    <>
      <CinematicIntro />
      <CustomCursor />
      <PortfolioAssistant />
    </>
  );
}