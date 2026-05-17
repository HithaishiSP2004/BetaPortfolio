"use client";

import { AnimatePresence } from "framer-motion";

import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { SectionContainer } from "@/components/layout/section-container";
import { HackathonMissionCard } from "@/components/hackathons/hackathon-mission-card";
import { HackathonModal } from "@/components/hackathons/hackathon-modal";
import { HACKATHONS } from "@/data/hackathons";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

export function HackathonsSection() {
  const reduced = usePrefersReducedMotion();

  return (
    <section
      id="hackathons"
      aria-labelledby="hackathons-heading"
      className="scroll-mt-28 border-t border-border-subtle/50 py-20 md:scroll-mt-32 md:py-28"
    >
      <HackathonModal />
      <SectionContainer wide>
        <ScrollReveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-violet">
            Hackathon theater
          </p>
          <h2
            id="hackathons-heading"
            className="text-fluid-h2 mt-3 max-w-3xl font-semibold tracking-tight"
          >
            Compressed build cycles — mission cards, dossiers, and proof under
            clock pressure.
          </h2>
          <p className="mt-4 max-w-2xl text-text-muted">
            Separate from academic projects: competition context, tighter scope,
            and public demo pressure. Swipe on mobile, expand any mission for the
            full debrief.
          </p>
        </ScrollReveal>

        <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:snap-none md:grid-cols-2 md:overflow-visible">
          <AnimatePresence mode="popLayout">
            {HACKATHONS.map((hack) => (
              <HackathonMissionCard
                key={hack.id}
                hack={hack}
                reducedMotion={reduced}
              />
            ))}
          </AnimatePresence>
        </div>
      </SectionContainer>
    </section>
  );
}
