"use client";

import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { EducationCard } from "@/components/education/education-card";
import { EducationModal } from "@/components/education/education-modal";
import { SectionContainer } from "@/components/layout/section-container";
import { EDUCATION_NODES } from "@/data/education";

export function EducationSection() {
  const primary = EDUCATION_NODES.find((n) => n.id === "mca-cyber");
  const rest = EDUCATION_NODES.filter((n) => n.id !== "mca-cyber");

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-28 border-t border-border-subtle/50 py-20 md:scroll-mt-32 md:py-28"
    >
      <EducationModal />
      <SectionContainer wide>
        <ScrollReveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-violet">
            Academic intelligence
          </p>
          <h2
            id="education-heading"
            className="text-fluid-h2 mt-3 max-w-3xl font-semibold tracking-tight"
          >
            Education system — degrees, certifications, and field achievements.
          </h2>
          <p className="mt-4 max-w-2xl text-text-muted">
            Expand any node for domain telemetry, or open a full dossier in the
            intelligence panel. MCA Cybersecurity at Chanakya University is the
            active primary track.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.08} className="mt-10">
          {primary ? (
            <EducationCard node={primary} />
          ) : null}
        </ScrollReveal>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {rest.map((node, i) => (
            <ScrollReveal key={node.id} delay={0.1 + i * 0.05}>
              <EducationCard node={node} />
            </ScrollReveal>
          ))}
        </div>
      </SectionContainer>
    </section>
  );
}
