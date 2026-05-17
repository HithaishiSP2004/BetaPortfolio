"use client";

import { m } from "framer-motion";
import { ArrowUpRight, Layers, Radio } from "lucide-react";
import { useCallback, useRef, useState } from "react";

import type { Project } from "@/types/project";
import { useProjectModal } from "@/store/project-modal";
import { useCursorInteraction } from "@/store/cursor-interaction";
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
  accent: "from-accent/30 via-accent/5",
  cyan: "from-cyan/30 via-cyan/5",
  violet: "from-violet/30 via-violet/5",
  rose: "from-rose-400/25 via-rose-400/5",
};

const previewMesh: Record<Project["accent"], string> = {
  accent:
    "bg-[linear-gradient(135deg,rgba(8,247,163,0.2)_0%,transparent_45%),repeating-linear-gradient(90deg,rgba(8,247,163,0.06)_0px,rgba(8,247,163,0.06)_1px,transparent_1px,transparent_24px)]",
  cyan: "bg-[linear-gradient(135deg,rgba(34,211,238,0.2)_0%,transparent_45%),repeating-linear-gradient(0deg,rgba(34,211,238,0.05)_0px,rgba(34,211,238,0.05)_1px,transparent_1px,transparent_20px)]",
  violet:
    "bg-[linear-gradient(135deg,rgba(167,139,250,0.22)_0%,transparent_50%),radial-gradient(circle_at_70%_30%,rgba(167,139,250,0.15),transparent_55%)]",
  rose: "bg-[linear-gradient(160deg,rgba(251,113,133,0.18)_0%,transparent_50%)]",
};

const STATUS_LABEL: Record<Project["category"], string> = {
  security: "Lab · active",
  web: "Deployed",
  design: "Stealth",
};

type Props = {
  project: Project;
  reducedMotion: boolean;
  layout?: "theater" | "stack";
  className?: string;
};

export function ProjectCard({
  project,
  reducedMotion,
  layout = "theater",
  className,
}: Props) {
  const open = useProjectModal((s) => s.open);
  const setCursorMode = useCursorInteraction((s) => s.setMode);
  const ref = useRef<HTMLButtonElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, scale: 1 });
  const [hovered, setHovered] = useState(false);

  const onMove = useCallback(
    (e: React.PointerEvent) => {
      if (reducedMotion || !ref.current) return;
      const r = ref.current.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      const dist = Math.sqrt(px * px + py * py);
      const prox = Math.max(0, 1 - dist * 1.4);
      setTilt({
        rx: py * -9,
        ry: px * 9,
        scale: 1 + prox * 0.025,
      });
    },
    [reducedMotion]
  );

  const reset = useCallback(() => {
    setTilt({ rx: 0, ry: 0, scale: 1 });
    setHovered(false);
    setCursorMode("default");
  }, [setCursorMode]);

  const isStack = layout === "stack";

  return (
    <m.button
      ref={ref}
      type="button"
      data-project-theater-card
      layout
      initial={reducedMotion ? false : { opacity: 0, y: 28 }}
      animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16, transition: { duration: 0.25 } }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      onPointerEnter={() => {
        setHovered(true);
        setCursorMode("hover");
      }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
      onClick={() => open(project.id)}
      className={cn(
        "project-theater-card group relative w-full overflow-hidden rounded-3xl border border-border-subtle/80 bg-surface-elevated/50 text-left backdrop-blur-md transition-shadow duration-300",
        isStack ? "min-w-[min(88vw,380px)] shrink-0 snap-center p-5" : "p-0",
        accentRing[project.accent],
        className
      )}
      style={
        reducedMotion
          ? undefined
          : {
              transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.scale})`,
            }
      }
    >
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gradient-to-br to-transparent opacity-60 blur-3xl transition-opacity duration-500 group-hover:opacity-100",
          accentGlow[project.accent]
        )}
      />

      <div
        className={cn(
          "relative overflow-hidden",
          isStack ? "mb-4 h-36 rounded-2xl" : "h-40 md:h-44"
        )}
      >
        <m.div
          className={cn(
            "absolute inset-0 transition-transform duration-700 ease-out motion-reduce:transition-none",
            previewMesh[project.accent],
            hovered && !reducedMotion && "scale-110"
          )}
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-bg-raised via-bg-raised/20 to-transparent"
          aria-hidden
        />
        <div
          className="absolute inset-0 opacity-30 mix-blend-overlay motion-reduce:hidden"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.12), transparent 40%)",
          }}
          aria-hidden
        />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span
              className={cn(
                "absolute inline-flex h-full w-full rounded-full opacity-40 motion-reduce:hidden",
                project.category === "design"
                  ? "animate-pulse bg-violet"
                  : "animate-ping bg-accent"
              )}
            />
            <span
              className={cn(
                "relative inline-flex h-2 w-2 rounded-full",
                project.category === "security" && "bg-accent",
                project.category === "web" && "bg-cyan",
                project.category === "design" && "bg-violet"
              )}
            />
          </span>
          <span className="rounded-full border border-border-subtle/60 bg-bg-overlay/80 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-text-muted backdrop-blur-sm">
            {STATUS_LABEL[project.category]}
          </span>
        </div>
        <div className="absolute bottom-3 left-4 right-4 flex gap-1 opacity-60">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-1 flex-1 rounded-full bg-border-subtle/80"
              aria-hidden
            />
          ))}
        </div>
      </div>

      <div className={cn("relative flex flex-col gap-3", !isStack && "p-6 md:p-7")}>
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
          <h3 className="text-lg font-semibold leading-snug tracking-tight text-text-primary md:text-xl lg:text-2xl">
            {project.title}
          </h3>
          <p className="mt-1 font-mono text-xs text-accent/90">{project.stack}</p>
        </div>
        <p
          className={cn(
            "text-sm leading-relaxed text-text-muted",
            isStack ? "line-clamp-4" : "line-clamp-3 md:line-clamp-none md:max-w-2xl"
          )}
        >
          {project.excerpt}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 5).map((t, i) => (
            <m.span
              key={t}
              initial={false}
              animate={
                hovered && !reducedMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0.85, y: 0 }
              }
              transition={{ delay: i * 0.04, duration: 0.2 }}
              className="rounded-md border border-border-subtle/50 bg-bg-base/40 px-2 py-0.5 text-[11px] text-text-muted transition-colors group-hover:border-accent/25 group-hover:text-text-primary"
            >
              {t}
            </m.span>
          ))}
        </div>
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent">
          <Radio className="h-3.5 w-3.5 opacity-70" aria-hidden />
          Open dossier
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </m.button>
  );
}
