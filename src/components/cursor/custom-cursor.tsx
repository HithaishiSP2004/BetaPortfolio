"use client";

import { useMotionValue, useSpring } from "framer-motion";
import { m } from "framer-motion";
import { useEffect, useState } from "react";

import { useMediaQuery } from "@/hooks/use-media-query";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

const TRAIL = 6;

export function CustomCursor() {
  const coarse = useMediaQuery("(pointer: coarse)", false);
  const reduced = usePrefersReducedMotion();
  const [trail, setTrail] = useState<{ x: number; y: number }[]>([]);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 520, damping: 36, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 520, damping: 36, mass: 0.35 });

  const active = !coarse && !reduced;

  useEffect(() => {
    document.documentElement.classList.toggle("hide-system-cursor", active);
    return () => document.documentElement.classList.remove("hide-system-cursor");
  }, [active]);

  useEffect(() => {
    if (!active) return;

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setTrail((prev) =>
        [{ x: e.clientX, y: e.clientY }, ...prev].slice(0, TRAIL)
      );
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [active, x, y]);

  if (!active) return null;

  return (
    <>
      {trail.map((pt, i) => (
        <div
          key={i}
          aria-hidden
          className="pointer-events-none fixed z-[600] h-2 w-2 rounded-full bg-accent/55 mix-blend-screen"
          style={{
            left: pt.x - 4,
            top: pt.y - 4,
            opacity: (TRAIL - i) / (TRAIL + 2),
            transform: `scale(${0.35 + (i / TRAIL) * 0.65})`,
          }}
        />
      ))}
      <m.div
        aria-hidden
        className="pointer-events-none fixed z-[601] h-8 w-8 rounded-full border border-accent/55 mix-blend-screen shadow-[0_0_24px_rgba(8,247,163,0.35)]"
        style={{
          position: "fixed",
          left: sx,
          top: sy,
          width: 32,
          height: 32,
          marginLeft: -16,
          marginTop: -16,
        }}
      />
      <m.div
        aria-hidden
        className="pointer-events-none fixed z-[602] h-1.5 w-1.5 rounded-full bg-accent"
        style={{
          position: "fixed",
          left: sx,
          top: sy,
          width: 6,
          height: 6,
          marginLeft: -3,
          marginTop: -3,
        }}
      />
    </>
  );
}
