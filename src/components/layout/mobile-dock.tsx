"use client";

import Link from "next/link";

import { IconWiggle } from "@/components/ui/icon-wiggle";
import { NAV_SECTIONS } from "@/config/nav";
import { useCursorInteraction } from "@/store/cursor-interaction";
import { cn } from "@/lib/utils";

export function MobileDock({ activeId }: { activeId: string }) {
  const setMode = useCursorInteraction((s) => s.setMode);

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-[200] border-t border-border-subtle/80 bg-bg-overlay/95 px-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-xl md:hidden"
      aria-label="Mobile section navigation"
    >
      <ul className="mx-auto flex max-w-md items-stretch justify-between gap-1">
        {NAV_SECTIONS.map((item) => {
          const Icon = item.icon;
          const active = activeId === item.id;
          return (
            <li key={item.id} className="min-w-0 flex-1">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                onPointerEnter={() => setMode(active ? "primary" : "hover")}
                onPointerLeave={() => setMode("default")}
                className={cn(
                  "group flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-0.5 rounded-xl py-2 text-[10px] font-medium uppercase tracking-wide outline-none transition-transform active:scale-95 focus-visible:ring-2 focus-visible:ring-accent/45 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base",
                  active
                    ? "text-accent"
                    : "text-text-muted active:bg-surface-elevated/60"
                )}
              >
                <IconWiggle
                  icon={Icon}
                  className={cn(
                    "h-5 w-5",
                    active && "drop-shadow-[0_0_10px_rgba(8,247,163,0.55)]"
                  )}
                  strokeWidth={active ? 2.25 : 1.75}
                />
                <span className="truncate">{item.shortLabel}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
