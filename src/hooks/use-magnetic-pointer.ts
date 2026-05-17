"use client";

import { useCallback, useRef, useState } from "react";

import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

export function useMagneticPointer(strength = 0.3) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const onMove = useCallback(
    (e: React.PointerEvent) => {
      if (reduced || !ref.current) return;
      const r = ref.current.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      setOffset({
        x: (e.clientX - cx) * strength,
        y: (e.clientY - cy) * strength,
      });
    },
    [reduced, strength]
  );

  const reset = useCallback(() => setOffset({ x: 0, y: 0 }), []);

  return { ref, offset, onMove, reset, reduced };
}
