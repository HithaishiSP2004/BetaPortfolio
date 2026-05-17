"use client";

import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type Props = {
  icon: LucideIcon;
  className?: string;
  strokeWidth?: number;
};

/** Lucide icon that wiggles when parent `.group` is hovered (CSS-driven). */
export function IconWiggle({ icon: Icon, className, strokeWidth }: Props) {
  return (
    <Icon
      className={cn("icon-wiggle shrink-0", className)}
      strokeWidth={strokeWidth}
      aria-hidden
    />
  );
}
