"use client";

import Link from "next/link";
import { ArrowUpRight, Rocket, Shield, Sparkles } from "lucide-react";

import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { SectionContainer } from "@/components/layout/section-container";
import { IconWiggle } from "@/components/ui/icon-wiggle";
import { MagneticLink } from "@/components/ui/magnetic";
import { NextinBrand } from "@/components/ui/nextin-brand";
import { NEXTIN_STUDIOS } from "@/data/nextin-studios";

const pillarIcons = [Shield, Sparkles, Rocket] as const;

export function NextInStudiosSection() {
  const mailHref = `mailto:${NEXTIN_STUDIOS.contact.email}?subject=${NEXTIN_STUDIOS.contact.subject}`;

  return (
    <section
      id="studio"
      aria-labelledby="studio-heading"
      className="scroll-mt-28 border-t border-border-subtle/50 py-20 md:scroll-mt-32 md:py-28"
    >
      <SectionContainer wide>
        <ScrollReveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan">
            Dream startup · building now
          </p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <h2
              id="studio-heading"
              className="text-fluid-h2 max-w-3xl font-semibold tracking-tight"
            >
              <NextinBrand showGlyph size="lg" /> — {NEXTIN_STUDIOS.tagline}
            </h2>
            <p className="font-mono text-xs text-text-muted">
              Building since {NEXTIN_STUDIOS.buildingSince} ·{" "}
              {NEXTIN_STUDIOS.location}
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.04} className="mt-6">
          <p className="max-w-3xl rounded-2xl border border-cyan/25 bg-cyan/5 px-4 py-3 font-mono text-xs leading-relaxed text-text-muted">
            <span className="text-cyan">Note · </span>
            {NEXTIN_STUDIOS.legalNote}
          </p>
        </ScrollReveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <ScrollReveal className="lg:col-span-5" delay={0.05}>
            <div className="rounded-3xl border border-border-subtle/80 bg-surface-elevated/40 p-6 backdrop-blur-md md:p-8">
              <p className="text-sm leading-relaxed text-text-muted">
                {NEXTIN_STUDIOS.mission}
              </p>
              <ul className="mt-6 space-y-3">
                {NEXTIN_STUDIOS.about.map((para, i) => (
                  <li
                    key={i}
                    className="text-sm leading-relaxed text-text-muted before:mr-2 before:text-accent before:content-['›']"
                  >
                    {para.replace(/\*\*(.*?)\*\*/g, "$1")}
                  </li>
                ))}
              </ul>
              <MagneticLink
                href={mailHref}
                external
                cursorTone="primary"
                strength={0.24}
                className="mt-8 items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-5 py-2.5 text-sm font-semibold text-accent transition-colors hover:bg-accent/15"
              >
                <IconWiggle icon={Sparkles} className="h-4 w-4" />
                {NEXTIN_STUDIOS.contact.label}
                <ArrowUpRight className="h-4 w-4 opacity-70" aria-hidden />
              </MagneticLink>
            </div>
          </ScrollReveal>

          <div className="space-y-4 lg:col-span-7">
            <ScrollReveal delay={0.08}>
              <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                Studio pillars
              </p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-3">
                {NEXTIN_STUDIOS.pillars.map((pillar, i) => {
                  const Icon = pillarIcons[i] ?? Sparkles;
                  return (
                    <li
                      key={pillar}
                      className="flex items-start gap-2 rounded-2xl border border-border-subtle/70 bg-bg-overlay/50 px-3 py-3 text-xs text-text-muted"
                    >
                      <Icon
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden
                      />
                      {pillar}
                    </li>
                  );
                })}
              </ul>
            </ScrollReveal>

            <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
              Apps built under this name
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {NEXTIN_STUDIOS.ventures.map((v, i) => (
                <ScrollReveal key={v.id} delay={0.1 + i * 0.04}>
                  <Link
                    href={v.href}
                    className="group flex h-full flex-col rounded-2xl border border-border-subtle/80 bg-surface-elevated/35 p-4 transition-colors hover:border-accent/35 hover:bg-surface-elevated/55"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-medium text-text-primary">
                        {v.title}
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                    </div>
                    <span className="mt-1 font-mono text-[10px] uppercase tracking-wider text-cyan">
                      {v.status}
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-text-muted">
                      {v.description}
                    </p>
                  </Link>
                </ScrollReveal>
              ))}
</div>
</div>
</div>
      </SectionContainer>
    </section>
  );
}

