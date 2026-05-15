"use client";

import { AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";

import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectModal } from "@/components/projects/project-modal";
import {
  PROJECT_FILTERS,
  PROJECTS,
} from "@/data/projects";
import type { ProjectCategory } from "@/types/project";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

export function ProjectsShowcase() {
  const reduced = usePrefersReducedMotion();
  const [filter, setFilter] = useState<"all" | ProjectCategory>("all");

  const visible = useMemo(() => {
    if (filter === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-28 border-t border-border-subtle/50 px-4 py-20 md:scroll-mt-32 md:px-6 md:py-28"
    >
      <ProjectModal />
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan">
            Project theater
          </p>
          <h2
            id="projects-heading"
            className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight md:text-4xl"
          >
            Mission dossiers — security engineering, ML systems, and product-grade
            web.
          </h2>
          <p className="mt-4 max-w-2xl text-text-muted">
            Filter the grid, open any tile for architecture, highlights, and outbound
            links. Built for recruiters who want depth, not buzzwords.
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
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                    active
                      ? "border-accent/60 bg-accent/15 text-accent"
                      : "border-border-subtle/70 bg-surface-elevated/40 text-text-muted hover:border-accent/30 hover:text-text-primary"
                  )}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <ProjectCard
                key={p.id}
                project={p}
                reducedMotion={reduced}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
