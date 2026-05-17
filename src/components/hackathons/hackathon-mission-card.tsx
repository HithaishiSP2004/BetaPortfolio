"use client";

import { m } from "framer-motion";
import { Crosshair, Trophy } from "lucide-react";
import { useCallback, useRef, useState } from "react";

import { useHackathonModal } from "@/store/hackathon-modal";
import { useCursorInteraction } from "@/store/cursor-interaction";
import type { Hackathon } from "@/types/hackathon";
import { cn } from "@/lib/utils";

const accent: Record<Hackathon["accent"], string> = {
  accent:
    "shadow-[0_0_0_1px_rgba(8,247,163,0.35),0_16px_48px_rgba(0,0,0,0.4)]",
  cyan: "shadow-[0_0_0_1px_rgba(34,211,238,0.35),0_16px_48px_rgba(0,0,0,0.4)]",
  violet:
    "shadow-[0_0_0_1px_rgba(167,139,250,0.4),0_16px_48px_rgba(0,0,0,0.4)]",
};

const glow: Record<Hackathon["accent"], string> = {
  accent: "from-accent/20",
  cyan: "from-cyan/20",
  violet: "from-violet/25",
};

type Props = { hack: Hackathon; reducedMotion: boolean };

export function HackathonMissionCard({ hack, reducedMotion }: Props) {
  const open = useHackathonModal((s) => s.open);
  const setCursorMode = useCursorInteraction((s) => s.setMode);
  const ref = useRef<HTMLButtonElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const onMove = useCallback(
    (e: React.PointerEvent) => {
      if (reducedMotion || !ref.current) return;
      const r = ref.current.getBoundingClientRect();
      setTilt({
        rx: ((e.clientY - r.top) / r.height - 0.5) * -6,
        ry: ((e.clientX - r.left) / r.width - 0.5) * 6,
      });
    },
    [reducedMotion]
  );

  const reset = () => {
    setTilt({ rx: 0, ry: 0 });
    setCursorMode("default");
  };

  return (
    <m.button
      ref={ref}
      type="button"
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reducedMotion ? undefined : { scale: 1.012 }}
      whileTap={{ scale: 0.99 }}
      onPointerEnter={() => setCursorMode("hover")}
      onPointerMove={onMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
      onClick={() => open(hack.id)}
      className={cn(
        "group relative min-w-[280px] max-w-md shrink-0 snap-center overflow-hidden rounded-2xl border border-border-subtle/80 bg-surface-elevated/55 p-6 text-left backdrop-blur-md md:min-w-0 md:w-full md:max-w-none",
        accent[hack.accent]
      )}
      style={
        reducedMotion
          ? undefined
          : {
              transform: `perspective(960px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }
      }
    >
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute -left-12 top-0 h-40 w-40 rounded-full bg-gradient-to-br to-transparent opacity-80 blur-3xl",
          glow[hack.accent]
        )}
      />
      <div className="relative flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-violet/30 bg-violet/10 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-violet">
            <Trophy className="h-3.5 w-3.5" aria-hidden />
            {hack.badge}
          </span>
          <Crosshair className="h-4 w-4 text-text-muted opacity-60" aria-hidden />
        </div>
        <div>
          <h3 className="text-lg font-semibold leading-snug text-text-primary md:text-xl">
            {hack.title}
          </h3>
          <p className="mt-1 text-sm font-medium text-accent">{hack.subtitle}</p>
        </div>
        <p className="line-clamp-2 text-sm text-text-muted">{hack.tagline}</p>
        <div className="grid grid-cols-3 gap-2 border-t border-border-subtle/50 pt-4">
          {hack.meta.map((m) => (
            <div key={m.label} className="text-center">
              <div className="font-mono text-[10px] uppercase tracking-wide text-text-muted">
                {m.label}
              </div>
              <div className="mt-0.5 text-xs font-semibold text-text-primary">
                {m.value}
              </div>
            </div>
          ))}
        </div>
        <span className="text-sm font-medium text-violet">Open mission file →</span>
      </div>
    </m.button>
  );
}
