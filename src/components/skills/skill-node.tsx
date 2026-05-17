"use client";

import { m } from "framer-motion";

import type { Skill } from "@/types/skill";
import { SKILL_CATEGORY_LABELS } from "@/types/skill";
import { cn } from "@/lib/utils";

const CATEGORY_RING: Record<Skill["category"], string> = {
  cybersecurity: "ring-accent/50 hover:border-accent/60",
  ai: "ring-violet/40 hover:border-violet/50",
  cloud: "ring-cyan/40 hover:border-cyan/50",
  frontend: "ring-cyan/35 hover:border-cyan/45",
  backend: "ring-accent/35 hover:border-accent/45",
  devops: "ring-violet/35 hover:border-violet/45",
  tools: "ring-text-muted/30",
  os: "ring-text-muted/30",
  siem: "ring-accent/40",
  automation: "ring-cyan/35",
  "prompt-engineering": "ring-violet/45",
};

type SkillNodeProps = {
  skill: Skill;
  active: boolean;
  offsetX: number;
  offsetY: number;
  onSelect: (id: string | null) => void;
  layout?: "orbit" | "card";
};

export function SkillNode({
  skill,
  active,
  offsetX,
  offsetY,
  onSelect,
  layout = "orbit",
}: SkillNodeProps) {
  const isOrbit = layout === "orbit";

  return (
    <m.button
      type="button"
      layout={isOrbit}
      onClick={() => onSelect(active ? null : skill.id)}
      className={cn(
        "group relative text-left transition-[box-shadow,border-color] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50",
        isOrbit
          ? "absolute z-10 min-w-[120px] max-w-[160px] rounded-2xl border border-border-subtle/80 bg-bg-overlay/90 px-3 py-2.5 shadow-lg backdrop-blur-md"
          : "min-w-[200px] shrink-0 snap-center rounded-2xl border border-border-subtle/80 bg-surface-elevated/50 p-4",
        CATEGORY_RING[skill.category],
        active && "z-20 border-accent/50 ring-2 ring-accent/30"
      )}
      style={
        isOrbit
          ? {
              left: `${skill.x}%`,
              top: `${skill.y}%`,
              transform: `translate(-50%, -50%) translate(${offsetX}px, ${offsetY}px)`,
            }
          : undefined
      }
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.98 }}
      aria-expanded={active}
      aria-label={`${skill.name}, ${skill.level}% proficiency`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-text-primary sm:text-sm">
          {skill.name}
        </span>
        <span className="font-mono text-[10px] text-accent">{skill.level}%</span>
      </div>
      <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-border-subtle/60">
        <m.div
          className="h-full rounded-full bg-accent"
          initial={{ width: 0 }}
          animate={{ width: `${skill.level}%` }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
      <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-text-muted/80">
        {SKILL_CATEGORY_LABELS[skill.category]}
      </p>
      <m.div
        className={cn(
          "overflow-hidden text-[11px] leading-relaxed text-text-muted",
          active ? "mt-2 max-h-24 opacity-100" : "max-h-0 opacity-0"
        )}
        transition={{ duration: 0.25 }}
      >
        <div className="flex flex-wrap gap-1 pt-1">
          {skill.tools.map((t) => (
            <span
              key={t}
              className="rounded-md border border-border-subtle/60 bg-bg-base/50 px-1.5 py-0.5"
            >
              {t}
            </span>
          ))}
        </div>
      </m.div>
      {!active ? (
        <span
          className="pointer-events-none absolute -inset-1 rounded-2xl opacity-0 blur-md transition-opacity group-hover:opacity-100 motion-reduce:hidden"
          style={{
            background:
              "radial-gradient(circle, rgba(8,247,163,0.12), transparent 70%)",
          }}
          aria-hidden
        />
      ) : null}
    </m.button>
  );
}
