"use client";

import {
  Cpu,
  Fingerprint,
  Shield,
  Terminal,
  Zap,
} from "lucide-react";

import { ScrollReveal } from "@/components/animations/scroll-reveal";

const tiles = [
  {
    id: "status",
    span: "md:col-span-2 md:row-span-2",
    icon: Shield,
    title: "Operational posture",
    body: "SOC-minded MCA Cybersecurity track — threat detection, SIEM, ethical hacking, and shipping usable software.",
    accent: "from-accent/25 to-transparent",
  },
  {
    id: "stack",
    span: "md:col-span-2",
    icon: Cpu,
    title: "Core stack",
    body: "Python · TypeScript · React · Cloud (AWS · Azure) · Security tooling pipeline.",
    accent: "from-cyan/20 to-transparent",
  },
  {
    id: "signal",
    span: "",
    icon: Zap,
    title: "Velocity",
    body: "Hackathon builds, AI dashboards, PWA transport — fast iteration with production discipline.",
    accent: "from-violet/20 to-transparent",
  },
  {
    id: "identity",
    span: "",
    icon: Fingerprint,
    title: "Identity",
    body: "Founder · NextIn Studios — AI that fights back.",
    accent: "from-accent/15 to-transparent",
  },
  {
    id: "console",
    span: "md:col-span-2",
    icon: Terminal,
    title: "Live console",
    body: `root@nextin:~$ status --brief
→ internships: 5+  projects: 8+  platforms: Linux · Azure · AWS
→ clearance: open to SOC · security engineering · SWE`,
    accent: "from-bg-raised to-transparent",
  },
] as const;

export function BentoGrid() {
  return (
    <section
      id="overview"
      aria-labelledby="overview-heading"
      className="scroll-mt-28 border-t border-border-subtle/50 px-4 py-20 md:scroll-mt-32 md:px-6 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            Command deck
          </p>
          <h2
            id="overview-heading"
            className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-text-primary md:text-4xl"
          >
            Modular intelligence surface — projects, ops, and story in one grid.
          </h2>
          <p className="mt-4 max-w-2xl text-text-muted">
            Bento architecture scales: swap tiles for GitHub heatmaps, threat
            feeds, or case studies without restructuring the page.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid auto-rows-fr gap-3 sm:grid-cols-2 md:grid-cols-4 md:gap-4">
          {tiles.map((tile, i) => {
            const Icon = tile.icon;
            return (
              <ScrollReveal
                key={tile.id}
                delay={i * 0.06}
                className={`group relative min-h-[140px] overflow-hidden rounded-2xl border border-border-subtle/80 bg-surface-elevated/40 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-md md:min-h-[160px] ${tile.span}`}
              >
                <div
                  aria-hidden
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br opacity-90 ${tile.accent}`}
                />
                <div className="relative flex h-full flex-col">
                  <div className="mb-3 flex items-center gap-2 text-accent">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                    <span className="text-sm font-semibold text-text-primary">
                      {tile.title}
                    </span>
                  </div>
                  {tile.id === "console" ? (
                    <pre className="font-mono text-[11px] leading-relaxed text-text-muted sm:text-xs">
                      {tile.body}
                    </pre>
                  ) : (
                    <p className="text-sm leading-relaxed text-text-muted">
                      {tile.body}
                    </p>
                  )}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent/10 blur-2xl opacity-70 transition-opacity group-hover:opacity-100"
                  />
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
