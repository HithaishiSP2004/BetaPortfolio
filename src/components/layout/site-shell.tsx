"use client";

import type { ReactNode } from "react";

import ClientChrome from "@/components/layout/client-chrome";
import { GlobalBackground } from "@/components/layout/global-background";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNavigation } from "@/components/layout/site-navigation";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-dvh overflow-x-hidden bg-bg-base text-text-primary selection:bg-accent/30 selection:text-text-primary">
      <GlobalBackground />
      <ClientChrome />
      <SiteNavigation />
      <div
        aria-hidden
        className="grain-overlay pointer-events-none fixed inset-0 z-[2] opacity-[0.04] mix-blend-mode-overlay motion-reduce:hidden"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-surface-elevated focus:px-4 focus:py-2 focus:text-sm focus:text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
      >
        Skip to main content
      </a>
      <div className="relative z-10 pb-24 md:pb-0">{children}</div>
      <SiteFooter />
    </div>
  );
}
