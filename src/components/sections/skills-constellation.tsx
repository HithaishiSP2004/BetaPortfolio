"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { Orbit } from "lucide-react";

import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { SectionContainer } from "@/components/layout/section-container";
import { SkillNode } from "@/components/skills/skill-node";
import { filterSkills, SKILLS, type SkillFilter } from "@/data/skills";
import { useMediaQuery } from "@/hooks/use-media-query";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { SKILL_CATEGORY_LABELS, type SkillCategory } from "@/types/skill";
import { cn } from "@/lib/utils";

const FILTER_CHIPS: { id: SkillFilter; label: string }[] = [
  { id: "all", label: "All vectors" },
  { id: "cybersecurity", label: "Cyber" },
  { id: "ai", label: "AI" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "cloud", label: "Cloud" },
  { id: "siem", label: "SIEM" },
  { id: "devops", label: "DevOps" },
];

function useMagneticOffsets(
  containerRef: React.RefObject<HTMLElement | null>,
  enabled: boolean
) {
  const [pointer, setPointer] = useState({ x: 0.5, y: 0.5 });

  const onMove = useCallback(
    (e: React.PointerEvent) => {
      if (!enabled || !containerRef.current) return;
      const r = containerRef.current.getBoundingClientRect();
      setPointer({
        x: (e.clientX - r.left) / r.width,
        y: (e.clientY - r.top) / r.height,
      });
    },
    [enabled, containerRef]
  );

  const reset = useCallback(() => {
    setPointer({ x: 0.5, y: 0.5 });
  }, []);

  const offsetFor = useCallback(
    (nx: number, ny: number) => {
      if (!enabled) return { x: 0, y: 0 };
      const dx = (pointer.x - nx / 100) * 18;
      const dy = (pointer.y - ny / 100) * 14;
      return { x: dx, y: dy };
    },
    [enabled, pointer]
  );

  return { onMove, reset, offsetFor };
}

function SkillsGridFallback({
  skills,
  activeId,
  onSelect,
}: {
  skills: typeof SKILLS;
  activeId: string | null;
  onSelect: (id: string | null) => void;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {skills.map((skill) => (
        <SkillNode
          key={skill.id}
          skill={skill}
          active={activeId === skill.id}
          offsetX={0}
          offsetY={0}
          onSelect={onSelect}
          layout="card"
        />
      ))}
    </div>
  );
}

function SkillsMobileStrip({
  skills,
  activeId,
  onSelect,
}: {
  skills: typeof SKILLS;
  activeId: string | null;
  onSelect: (id: string | null) => void;
}) {
  const groups = useMemo(() => {
    const map = new Map<SkillCategory, typeof SKILLS>();
    for (const s of skills) {
      const list = map.get(s.category) ?? [];
      list.push(s);
      map.set(s.category, list);
    }
    return Array.from(map.entries());
  }, [skills]);

  return (
    <div className="space-y-6">
      {groups.map(([cat, list]) => (
        <div key={cat}>
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-text-muted">
            {SKILL_CATEGORY_LABELS[cat]}
          </p>
          <div className="-mx-[var(--section-pad-x)] flex gap-3 overflow-x-auto overscroll-x-contain px-[var(--section-pad-x)] pb-2 snap-x snap-mandatory">
            {list.map((skill) => (
              <SkillNode
                key={skill.id}
                skill={skill}
                active={activeId === skill.id}
                offsetX={0}
                offsetY={0}
                onSelect={onSelect}
                layout="card"
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function SkillsConstellation() {
  const reduced = usePrefersReducedMotion();
  const orbitRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<SkillFilter>("all");
  const [activeId, setActiveId] = useState<string | null>(null);
  const isLg = useMediaQuery("(min-width: 1024px)");

  const skills = useMemo(() => filterSkills(filter), [filter]);

  const magnetic = useMagneticOffsets(orbitRef, isLg && !reduced);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-28 border-t border-border-subtle/50 py-20 md:scroll-mt-32 md:py-28"
    >
      <SectionContainer wide>
        <ScrollReveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan">
            Skill constellation
          </p>
          <h2
            id="skills-heading"
            className="text-fluid-h2 mt-3 max-w-3xl font-semibold tracking-tight"
          >
            Interactive capability map — hover nodes on desktop, swipe clusters on
            mobile.
          </h2>
          <p className="mt-4 max-w-2xl text-text-muted">
            Proficiency bars and tool tags are curated from real projects — not
            keyword stuffing. Tap a node to expand related tooling.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.06} className="mt-8">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter skills by category"
          >
            {FILTER_CHIPS.map((chip) => (
              <button
                key={chip.id}
                type="button"
                role="tab"
                aria-selected={filter === chip.id}
                onClick={() => {
                  setFilter(chip.id);
                  setActiveId(null);
                }}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                  filter === chip.id
                    ? "border-accent/50 bg-accent/15 text-accent"
                    : "border-border-subtle/80 text-text-muted hover:border-accent/30 hover:text-text-primary"
                )}
              >
                {chip.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-10">
          {reduced ? (
            <SkillsGridFallback
              skills={skills}
              activeId={activeId}
              onSelect={setActiveId}
            />
          ) : (
            <>
              <div className="hidden lg:block">
                <div
                  ref={orbitRef}
                  onPointerMove={magnetic.onMove}
                  onPointerLeave={magnetic.reset}
                  className="relative mx-auto min-h-[min(58vh,560px)] w-full max-w-5xl rounded-3xl border border-border-subtle/60 bg-bg-raised/30 shadow-[inset_0_0_80px_rgba(8,247,163,0.04)]"
                  role="img"
                  aria-label="Skill constellation diagram"
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rounded-3xl opacity-40"
                    style={{
                      background:
                        "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(8,247,163,0.08), transparent)",
                    }}
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/80 shadow-[0_0_24px_rgba(8,247,163,0.6)] motion-reduce:hidden"
                  />
                  <Orbit
                    className="pointer-events-none absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 text-accent/25 motion-reduce:hidden"
                    aria-hidden
                  />
                  {skills.map((skill) => {
                    const off = magnetic.offsetFor(skill.x, skill.y);
                    return (
                      <SkillNode
                        key={skill.id}
                        skill={skill}
                        active={activeId === skill.id}
                        offsetX={off.x}
                        offsetY={off.y}
                        onSelect={setActiveId}
                        layout="orbit"
                      />
                    );
                  })}
                </div>
              </div>

              <div className="lg:hidden">
                <SkillsMobileStrip
                  skills={skills}
                  activeId={activeId}
                  onSelect={setActiveId}
                />
              </div>
            </>
          )}
        </ScrollReveal>
      </SectionContainer>
    </section>
  );
}
