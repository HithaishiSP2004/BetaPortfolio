"use client";

import Link from "next/link";
import {
  ArrowUp,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Radio,
} from "lucide-react";

import { SectionContainer } from "@/components/layout/section-container";
import { IconWiggle } from "@/components/ui/icon-wiggle";
import { MagneticLink } from "@/components/ui/magnetic";
import { NextinBrand } from "@/components/ui/nextin-brand";
import { NAV_SECTIONS } from "@/config/nav";
import { HERO_STATUS } from "@/data/hero-status";
import { NEXTIN_STUDIOS } from "@/data/nextin-studios";
import {
  SITE_GITHUB,
  SITE_LINKEDIN,
  SITE_NAME,
} from "@/lib/site";

const FOOTER_NAV = [
  ...NAV_SECTIONS.filter((s) => s.id !== "hero"),
  { id: "studio", label: "NextIn Studios", href: "#studio" },
] as const;

export function SiteFooter() {
  const year = new Date().getFullYear();
  const mailHref = `mailto:${NEXTIN_STUDIOS.contact.email}?subject=${NEXTIN_STUDIOS.contact.subject}`;

  return (
    <footer
      className="relative z-10 border-t border-border-subtle/60 bg-bg-base/80 pb-[max(5.5rem,env(safe-area-inset-bottom))] pt-14 backdrop-blur-sm md:pb-10"
      aria-labelledby="footer-heading"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
      />
      <SectionContainer wide>
        <h2 id="footer-heading" className="sr-only">
          Site footer
        </h2>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
              {SITE_NAME}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-text-muted">
              MCA Cybersecurity · SOC-minded builder · AI dashboards and
              security tooling from Bengaluru.
            </p>
            <p className="mt-4 font-mono text-[11px] leading-relaxed text-text-muted/90">
              <span className="text-accent">▸</span> {HERO_STATUS.availability}
            </p>
            <p className="mt-2 font-mono text-[11px] text-text-muted">
              <span className="text-cyan">◎</span> {HERO_STATUS.currentMission}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <MagneticLink
                href={SITE_LINKEDIN}
                external
                cursorTone="ghost"
                strength={0.2}
                className="items-center gap-2 rounded-full border border-border-subtle/80 bg-surface-elevated/50 px-3 py-2 text-xs font-medium text-text-muted hover:text-accent"
              >
                <IconWiggle icon={Linkedin} className="h-3.5 w-3.5" />
                LinkedIn
              </MagneticLink>
              <MagneticLink
                href={SITE_GITHUB}
                external
                cursorTone="ghost"
                strength={0.2}
                className="items-center gap-2 rounded-full border border-border-subtle/80 bg-surface-elevated/50 px-3 py-2 text-xs font-medium text-text-muted hover:text-accent"
              >
                <IconWiggle icon={Github} className="h-3.5 w-3.5" />
                GitHub
              </MagneticLink>
              <MagneticLink
                href="mailto:sphithaishi2004@gmail.com"
                external
                cursorTone="ghost"
                strength={0.2}
                className="items-center gap-2 rounded-full border border-border-subtle/80 bg-surface-elevated/50 px-3 py-2 text-xs font-medium text-text-muted hover:text-accent"
              >
                <IconWiggle icon={Mail} className="h-3.5 w-3.5" />
                Email
              </MagneticLink>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
              Navigate
            </p>
            <ul className="mt-3 columns-2 gap-x-4 text-sm">
              {FOOTER_NAV.map((item) => (
                <li key={item.id} className="mb-2">
                  <Link
                    href={item.href}
                    className="text-text-muted transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="#hero"
              className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden />
              Back to top
            </Link>
          </div>

          <div className="lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-cyan">
              NextIn Studios
            </p>
            <NextinBrand showGlyph className="mt-2" size="md" />
            <p className="mt-1 font-mono text-xs text-text-muted">
              {NEXTIN_STUDIOS.tagline} · {NEXTIN_STUDIOS.glyph}
            </p>
            <p className="mt-2 rounded-lg border border-border-subtle/60 bg-bg-overlay/40 px-3 py-2 font-mono text-[10px] leading-relaxed text-text-muted">
              {NEXTIN_STUDIOS.legalNote}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-text-muted">
              {NEXTIN_STUDIOS.mission}
            </p>
            <ul className="mt-4 space-y-2">
              {NEXTIN_STUDIOS.pillars.map((p) => (
                <li
                  key={p}
                  className="flex gap-2 text-xs text-text-muted before:text-accent before:content-['·']"
                >
                  {p}
                </li>
              ))}
            </ul>
            <MagneticLink
              href={mailHref}
              external
              cursorTone="primary"
              strength={0.22}
              className="mt-5 items-center gap-2 text-sm font-medium text-accent"
            >
              <Radio className="h-4 w-4" aria-hidden />
              {NEXTIN_STUDIOS.contact.label}
            </MagneticLink>
            <Link
              href="#studio"
              className="mt-2 block text-xs text-text-muted underline-offset-4 hover:text-accent hover:underline"
            >
              Read full studio dossier →
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border-subtle/50 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-xs text-text-muted">
            © {year} {SITE_NAME}. All rights reserved.
          </p>
          <p className="font-mono text-[10px] text-text-muted/80">
            <span className="text-accent/80">∴</span> Apps under{" "}
            <NextinBrand size="sm" /> · dream brand · portfolio uplink ·
            Next.js 16
          </p>
          <p className="flex items-center gap-1.5 font-mono text-[10px] text-text-muted">
            <MapPin className="h-3 w-3 text-accent" aria-hidden />
            {HERO_STATUS.location}
          </p>
        </div>
      </SectionContainer>
    </footer>
  );
}
