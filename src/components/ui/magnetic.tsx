"use client";

import Link from "next/link";
import { m } from "framer-motion";
import type { MouseEventHandler, ReactNode } from "react";

import { useMagneticPointer } from "@/hooks/use-magnetic-pointer";
import {
  useCursorInteraction,
  type CursorMode,
} from "@/store/cursor-interaction";
import { cn } from "@/lib/utils";

type CursorTone = "hover" | "primary" | "ghost";

type MagneticBase = {
  children: ReactNode;
  className?: string;
  strength?: number;
  cursorTone?: CursorTone;
};

function useMagneticHandlers(
  strength: number,
  cursorTone: CursorTone
) {
  const { ref, offset, onMove, reset, reduced } = useMagneticPointer(strength);
  const setMode = useCursorInteraction((s) => s.setMode);

  const resolvedTone: CursorMode =
    cursorTone === "ghost" ? "hover" : cursorTone;

  return {
    ref,
    offset,
    reduced,
    onMove,
    onPointerLeave: () => {
      reset();
      setMode("default");
    },
    onPointerEnter: () => setMode(resolvedTone),
    onPointerDown: () => setMode("press"),
    onPointerUp: () => setMode(resolvedTone),
  };
}

type MagneticButtonProps = MagneticBase & {
  type?: "button" | "submit" | "reset";
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
  role?: string;
  "aria-selected"?: boolean;
};

export function MagneticButton({
  className,
  children,
  strength = 0.3,
  cursorTone = "hover",
  type = "button",
  onClick,
  disabled,
  role,
  "aria-selected": ariaSelected,
}: MagneticButtonProps) {
  const h = useMagneticHandlers(strength, cursorTone);

  return (
    <m.button
      ref={h.ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      disabled={disabled}
      role={role}
      aria-selected={ariaSelected}
      style={h.reduced ? undefined : { x: h.offset.x, y: h.offset.y }}
      onPointerMove={h.onMove}
      onPointerLeave={h.onPointerLeave}
      onPointerEnter={h.onPointerEnter}
      onPointerDown={h.onPointerDown}
      onPointerUp={h.onPointerUp}
      className={cn("group", className)}
    >
      {children}
    </m.button>
  );
}

export function MagneticLink({
  className,
  children,
  href,
  strength = 0.28,
  cursorTone = "hover",
  external,
}: MagneticBase & { href: string; external?: boolean }) {
  const h = useMagneticHandlers(strength, cursorTone);

  if (external) {
    return (
      <m.a
        ref={h.ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        style={h.reduced ? undefined : { x: h.offset.x, y: h.offset.y }}
        onPointerMove={h.onMove}
        onPointerLeave={h.onPointerLeave}
        onPointerEnter={h.onPointerEnter}
        onPointerDown={h.onPointerDown}
        onPointerUp={h.onPointerUp}
        className={cn("group inline-flex", className)}
      >
        {children}
      </m.a>
    );
  }

  return (
    <m.div
      ref={h.ref as React.RefObject<HTMLDivElement>}
      className="inline-block"
      style={h.reduced ? undefined : { x: h.offset.x, y: h.offset.y }}
      onPointerMove={h.onMove}
      onPointerLeave={h.onPointerLeave}
      onPointerEnter={h.onPointerEnter}
      onPointerDown={h.onPointerDown}
      onPointerUp={h.onPointerUp}
    >
      <Link href={href} className={cn("group inline-flex", className)}>
        {children}
      </Link>
    </m.div>
  );
}

type MagneticAnchorProps = MagneticBase & {
  href: string;
  download?: string;
  target?: string;
  rel?: string;
};

export function MagneticAnchor({
  className,
  children,
  strength = 0.28,
  cursorTone = "hover",
  href,
  download,
  target,
  rel,
}: MagneticAnchorProps) {
  const h = useMagneticHandlers(strength, cursorTone);

  return (
    <m.a
      ref={h.ref as React.RefObject<HTMLAnchorElement>}
      href={href}
      download={download}
      target={target}
      rel={rel}
      style={h.reduced ? undefined : { x: h.offset.x, y: h.offset.y }}
      onPointerMove={h.onMove}
      onPointerLeave={h.onPointerLeave}
      onPointerEnter={h.onPointerEnter}
      onPointerDown={h.onPointerDown}
      onPointerUp={h.onPointerUp}
      className={cn("group inline-flex", className)}
    >
      {children}
    </m.a>
  );
}
