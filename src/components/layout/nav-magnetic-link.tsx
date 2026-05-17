"use client";

import Link from "next/link";
import { m } from "framer-motion";
import type { ReactNode } from "react";

import { useMagneticPointer } from "@/hooks/use-magnetic-pointer";
import { useCursorInteraction } from "@/store/cursor-interaction";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  active: boolean;
  className?: string;
  children: ReactNode;
};

export function NavMagneticLink({ href, active, className, children }: Props) {
  const { ref, offset, onMove, reset, reduced } = useMagneticPointer(0.2);
  const setMode = useCursorInteraction((s) => s.setMode);

  return (
    <m.div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="relative"
      style={reduced ? undefined : { x: offset.x, y: offset.y }}
      onPointerMove={onMove}
      onPointerLeave={() => {
        reset();
        setMode("default");
      }}
      onPointerEnter={() => setMode("hover")}
    >
      <Link
        href={href}
        aria-current={active ? "page" : undefined}
        className={cn(className, "group")}
      >
        {children}
      </Link>
    </m.div>
  );
}
