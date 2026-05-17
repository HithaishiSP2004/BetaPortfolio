"use client";

import { m } from "framer-motion";
import { NavMagneticLink } from "@/components/layout/nav-magnetic-link";
import { NAV_SECTIONS } from "@/config/nav";
import { cn } from "@/lib/utils";

export function FloatingNav({ activeId }: { activeId: string }) {
  return (
    <header
      className="pointer-events-none fixed left-0 right-0 top-0 z-[200] hidden justify-center px-4 pt-5 md:flex"
      aria-label="Primary"
    >
      <nav
        className="pointer-events-auto flex items-center gap-1 rounded-full border border-border-subtle/90 bg-bg-overlay/80 px-2 py-1.5 shadow-[0_8px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl"
        aria-label="Section navigation"
      >
        {NAV_SECTIONS.map((item) => {
          const active = activeId === item.id;
          return (
            <NavMagneticLink
              key={item.id}
              href={item.href}
              active={active}
              className={cn(
                "relative block rounded-full px-4 py-2 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base",
                active
                  ? "text-accent"
                  : "text-text-muted hover:text-text-primary"
              )}
            >
              {active ? (
                <m.span
                  layoutId="nav-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-accent/12 ring-1 ring-accent/35 shadow-[0_0_20px_rgba(8,247,163,0.15)]"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              ) : null}
              {item.label}
            </NavMagneticLink>
          );
        })}
      </nav>
    </header>
  );
}
