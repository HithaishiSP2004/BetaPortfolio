"use client";

import { AnimatePresence } from "framer-motion";
import { useMemo, useRef, useState } from "react";

import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { MagneticButton } from "@/components/ui/magnetic";
import { SectionContainer } from "@/components/layout/section-container";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectModal } from "@/components/projects/project-modal";
import { PROJECT_FILTERS, PROJECTS } from "@/data/projects";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useProjectTheaterScroll } from "@/hooks/use-project-theater-scroll";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import type { ProjectCategory } from "@/types/project";
import { cn } from "@/lib/utils";

export function ProjectsShowcase() {
  const reduced = usePrefersReducedMotion();
  const isLg = useMediaQuery("(min-width: 1024px)");
  const stageRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<"all" | ProjectCategory>("all");

  const visible = useMemo(() => {
    if (filter === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  useProjectTheaterScroll(
    stageRef,
    "[data-project-theater-card]",
    isLg && !reduced,
    [visible, filter]
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-28 border-t border-border-subtle/50 py-20 md:scroll-mt-32 md:py-28"
    >
      <ProjectModal />
      <SectionContainer wide>
        <ScrollReveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan">
            Project theater
          </p>
          <h2
            id="projects-heading"
            className="text-fluid-h2 mt-3 max-w-3xl font-semibold tracking-tight"
          >
            Mission dossiers — scroll the operations floor or swipe the stack on
            mobile.
          </h2>
          <p className="mt-4 max-w-2xl text-text-muted">
            Depth-scrubbed entries on desktop; kinetic snap cards on smaller
            screens. Open any dossier for architecture, build log, and links.
          </p>
        </ScrollReveal>

        <ScrollReveal className="mt-10" delay={0.05}>
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects"
          >
            {PROJECT_FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <MagneticButton
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  strength={0.18}
                  cursorTone={active ? "primary" : "ghost"}
                  onClick={() => setFilter(f.id)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                    active
                      ? "border-accent/60 bg-accent/15 text-accent"
                      : "border-border-subtle/70 bg-surface-elevated/40 text-text-muted hover:border-accent/30 hover:text-text-primary"
                  )}
                >
                  {f.label}
                </MagneticButton>
              );
            })}
          </div>
        </ScrollReveal>

        <div
          ref={stageRef}
          className={cn(
            "mt-10",
            isLg && !reduced
              ? "mx-auto max-w-4xl space-y-10 [perspective:1400px] 2xl:max-w-5xl"
              : "-mx-[var(--section-pad-x)] flex gap-4 overflow-x-auto overscroll-x-contain px-[var(--section-pad-x)] pb-4 snap-x snap-mandatory lg:mx-0 lg:grid lg:max-w-none lg:grid-cols-2 lg:gap-6 lg:overflow-visible lg:pb-0 lg:snap-none"
          )}
        >
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <ProjectCard
                key={p.id}
                project={p}
                reducedMotion={reduced || !isLg}
                layout={isLg ? "theater" : "stack"}
              />
            ))}
          </AnimatePresence>
        </div>
      </SectionContainer>
    </section>
  );
}
