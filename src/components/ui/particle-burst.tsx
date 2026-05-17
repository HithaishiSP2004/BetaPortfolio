"use client";

import { AnimatePresence, m } from "framer-motion";
import { useCallback, useId, useState } from "react";

import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

type Burst = {
  id: number;
  x: number;
  y: number;
};

const PARTICLE_COUNT = 7;

export function useParticleBurst() {
  const reduced = usePrefersReducedMotion();
  const [bursts, setBursts] = useState<Burst[]>([]);
  const uid = useId();

  const trigger = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (reduced) return;
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const id = Date.now();
      setBursts((prev) => [
        ...prev.slice(-2),
        { id, x: e.clientX - r.left, y: e.clientY - r.top },
      ]);
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 700);
    },
    [reduced]
  );

  const BurstLayer = useCallback(
    () => (
      <AnimatePresence>
        {bursts.map((burst) => (
          <div
            key={burst.id}
            className="pointer-events-none absolute inset-0 overflow-hidden"
            aria-hidden
          >
            {Array.from({ length: PARTICLE_COUNT }, (_, i) => {
              const angle = (i / PARTICLE_COUNT) * Math.PI * 2;
              const dist = 28 + (i % 3) * 10;
              return (
                <m.span
                  key={`${uid}-${burst.id}-${i}`}
                  className="absolute h-1 w-1 rounded-full bg-accent shadow-[0_0_8px_var(--glow)]"
                  style={{ left: burst.x, top: burst.y }}
                  initial={{ opacity: 0.9, scale: 1, x: 0, y: 0 }}
                  animate={{
                    opacity: 0,
                    scale: 0,
                    x: Math.cos(angle) * dist,
                    y: Math.sin(angle) * dist,
                  }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                />
              );
            })}
          </div>
        ))}
      </AnimatePresence>
    ),
    [bursts, uid]
  );

  return { trigger, BurstLayer, reduced };
}
