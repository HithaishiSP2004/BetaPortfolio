"use client";

import { m } from "framer-motion";
import { Crosshair, Radar, Target, Zap } from "lucide-react";

import { HERO_STATUS } from "@/data/hero-status";
import { cn } from "@/lib/utils";

function WidgetShell({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <m.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "rounded-2xl border border-border-subtle/80 bg-bg-overlay/60 p-4 backdrop-blur-md",
        className
      )}
    >
      {children}
    </m.div>
  );
}

export function HeroWidgets() {
  return (
    <div className="flex flex-col gap-3 sm:grid sm:grid-cols-2 sm:gap-3 xl:flex xl:flex-col">
      <WidgetShell delay={0.32} className="sm:col-span-2 xl:col-span-1">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted">
            <Radar className="h-3.5 w-3.5 text-cyan" aria-hidden />
            Live status
          </div>
          <span className="flex items-center gap-1.5 font-mono text-xs text-accent">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-40 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {HERO_STATUS.liveLabel}
          </span>
        </div>
        <p className="mt-2 text-sm text-text-primary">{HERO_STATUS.availability}</p>
        <p className="mt-1 font-mono text-[11px] text-text-muted">{HERO_STATUS.location}</p>
      </WidgetShell>

      <WidgetShell delay={0.38}>
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted">
          <Target className="h-3.5 w-3.5 text-violet" aria-hidden />
          Focus vectors
        </div>
        <ul className="mt-2 space-y-1.5">
          {HERO_STATUS.focusAreas.map((f) => (
            <li
              key={f}
              className="flex items-center gap-2 text-sm text-text-muted before:h-1 before:w-1 before:shrink-0 before:rounded-full before:bg-accent before:content-['']"
            >
              {f}
            </li>
          ))}
        </ul>
      </WidgetShell>

      <WidgetShell delay={0.44}>
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted">
          <Zap className="h-3.5 w-3.5 text-accent" aria-hidden />
          Telemetry
        </div>
        <dl className="mt-2 grid grid-cols-2 gap-2">
          {HERO_STATUS.metrics.map((metric) => (
            <div key={metric.id}>
              <dt className="font-mono text-[10px] uppercase text-text-muted/80">
                {metric.label}
              </dt>
              <dd className="text-sm font-semibold text-text-primary">{metric.value}</dd>
            </div>
          ))}
        </dl>
      </WidgetShell>

      <WidgetShell delay={0.5} className="sm:col-span-2 xl:col-span-1">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted">
          <Crosshair className="h-3.5 w-3.5 text-cyan" aria-hidden />
          Current mission
        </div>
        <p className="mt-2 text-sm leading-relaxed text-text-muted">
          {HERO_STATUS.currentMission}
        </p>
      </WidgetShell>
    </div>
  );
}
