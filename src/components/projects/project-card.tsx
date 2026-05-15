"use client";

import { m } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import { useCallback, useRef, useState } from "react";

import type { Project } from "@/types/project";
import { useProjectModal } from "@/store/project-modal";
import { cn } from "@/lib/utils";

const accentRing: Record<Project["accent"], string> = {
  accent:
    "shadow-[0_0_0_1px_rgba(8,247,163,0.35),0_20px_60px_rgba(0,0,0,0.45)] hover:shadow-[0_0_0_1px_rgba(8,247,163,0.55),0_28px_80px_rgba(8,247,163,0.12)]",
  cyan: "shadow-[0_0_0_1px_rgba(34,211,238,0.35),0_20px_60px_rgba(0,0,0,0.45)] hover:shadow-[0_0_0_1px_rgba(34,211,238,0.55),0_28px_80px_rgba(34,211,238,0.1)]",
  violet:
    "shadow-[0_0_0_1px_rgba(167,139,250,0.35),0_20px_60px_rgba(0,0,0,0.45)] hover:shadow-[0_0_0_1px_rgba(167,139,250,0.55),0_28px_80px_rgba(167,139,250,0.1)]",
  rose: "shadow-[0_0_0_1px_rgba(251,113,133,0.35),0_20px_60px_rgba(0,0,0,0.45)] hover:shadow-[0_0_0_1px_rgba(251,113,133,0.55),0_28px_80px_rgba(251,113,133,0.1)]",
};

const accentGlow: Record<Project["accent"], string> = {
  accent: "from-accent/25",
  cyan: "from-cyan/25",
  violet: "from-violet/25",
  rose: "from-rose-400/20",
};

type Props = {
  project: Project;
  reducedMotion: boolean;
};

export function ProjectCard({ project, reducedMotion }: Props) {
  const open = useProjectModal((s) => s.open);
  const ref = useRef<HTMLButtonElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const onMove = useCallback(
    (e: React.PointerEvent) => {
      if (reducedMotion || !ref.current) return;
      const r = ref.current.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -7;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 7;
      setTilt({ rx, ry });
    },
    [reducedMotion]
  );

  const reset = useCallback(() => setTilt({ rx: 0, ry: 0 }), []);

  return (
    <m.button
      ref={ref}
      type="button"
      layout
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16, transition: { duration: 0.25 } }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reducedMotion ? undefined : { scale: 1.015 }}
      whileTap={{ scale: 0.99 }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
      onClick={() => open(project.id)}
      className={cn(
        "group relative w-full overflow-hidden rounded-2xl border border-border-subtle/80 bg-surface-elevated/50 p-6 text-left backdrop-blur-md transition-shadow duration-300",
        accentRing[project.accent]
      )}
      style={
        reducedMotion
          ? undefined
          : {
              transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }
      }
    >
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br to-transparent opacity-70 blur-3xl transition-opacity group-hover:opacity-100",
          accentGlow[project.accent]
        )}
      />
      <div className="relative flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle/80 bg-bg-overlay/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-text-muted">
            <Layers className="h-3 w-3 text-accent" aria-hidden />
            {project.type}
          </span>
          <span className="rounded-full border border-border-subtle/60 px-2 py-0.5 font-mono text-[10px] text-text-muted">
            {project.period}
          </span>
        </div>
        <div>
          <h3 className="text-lg font-semibold leading-snug tracking-tight text-text-primary md:text-xl">
            {project.title}
          </h3>
          <p className="mt-1 font-mono text-xs text-accent/90">{project.stack}</p>
        </div>
        <p className="line-clamp-3 text-sm leading-relaxed text-text-muted">
          {project.excerpt}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded-md border border-border-subtle/50 bg-bg-base/40 px-2 py-0.5 text-[11px] text-text-muted"
            >
              {t}
            </span>
          ))}
        </div>
        <span className="inline-flex items-center gap-1 text-sm font-medium text-accent">
          Open dossier
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </m.button>
  );
}
