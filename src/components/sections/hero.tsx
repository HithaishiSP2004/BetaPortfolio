"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ChevronDown, FileDown, Github, Linkedin, Sparkles } from "lucide-react";

import { SectionContainer } from "@/components/layout/section-container";
import { HeroProfile } from "@/components/sections/hero-profile";
import { HeroWidgets } from "@/components/sections/hero-widgets";
import { IconWiggle } from "@/components/ui/icon-wiggle";
import { MagneticAnchor, MagneticLink } from "@/components/ui/magnetic";
import { NextinBrand } from "@/components/ui/nextin-brand";
import { useParticleBurst } from "@/components/ui/particle-burst";
import { RESUMES } from "@/config/resumes";
import { useHeroPointerStore } from "@/store/hero-pointer";

const HeroCanvas = dynamic(() => import("@/components/3d/hero-canvas"), {
  ssr: false,
  loading: () => null,
});

const ROLES = [
  "Cybersecurity Analyst",
  "Software Developer",
  "AI Builder",
  "Hackathon Builder",
] as const;

function useWebGLHero() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const run = () => {
      const wide = window.matchMedia("(min-width: 768px)").matches;
      const fine = window.matchMedia("(pointer: fine)").matches;
      setOk(wide && fine);
    };
    run();
    const mq1 = window.matchMedia("(min-width: 768px)");
    const mq2 = window.matchMedia("(pointer: fine)");
    mq1.addEventListener("change", run);
    mq2.addEventListener("change", run);
    return () => {
      mq1.removeEventListener("change", run);
      mq2.removeEventListener("change", run);
    };
  }, []);
  return ok;
}

export function Hero() {
  const wrapRef = useRef<HTMLElement>(null);
  const webgl = useWebGLHero();
  const [roleIdx, setRoleIdx] = useState(0);
  const { trigger: burst, BurstLayer } = useParticleBurst();

  useEffect(() => {
    const id = window.setInterval(
      () => setRoleIdx((i) => (i + 1) % ROLES.length),
      3200
    );
    return () => clearInterval(id);
  }, []);

  const onPointerMove = useCallback((e: React.PointerEvent<HTMLElement>) => {
    const el = wrapRef.current;
    if (!el) return;
    useHeroPointerStore
      .getState()
      .setFromRect(e.clientX, e.clientY, el.getBoundingClientRect());
  }, []);

  const onPointerLeave = useCallback(() => {
    useHeroPointerStore.getState().reset();
  }, []);

  return (
    <section
      ref={wrapRef}
      id="hero"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative flex min-h-dvh min-h-[100svh] flex-col justify-end overflow-hidden pb-20 pt-28 md:justify-center md:pb-24 md:pt-20"
    >
      <div
        className="pointer-events-none absolute inset-0 z-0"
        aria-hidden
        style={{ opacity: webgl ? 1 : 0 }}
      >
        {webgl ? <HeroCanvas /> : null}
      </div>

      <div
        aria-hidden
        className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_90%_60%_at_50%_0%,rgba(8,247,163,0.14),transparent_55%),radial-gradient(ellipse_70%_50%_at_100%_30%,rgba(34,211,238,0.08),transparent),radial-gradient(ellipse_60%_40%_at_0%_80%,rgba(167,139,250,0.06),transparent)]"
      />
      <div className="absolute inset-0 z-[2] bg-gradient-to-b from-bg-base/20 via-bg-base/55 to-bg-base md:via-bg-base/65" />

      <SectionContainer wide className="relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10 xl:gap-14 2xl:gap-16">
          <div className="lg:col-span-5 xl:col-span-4">
            <m.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-overlay px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-accent backdrop-blur-md sm:text-xs"
            >
              <IconWiggle icon={Sparkles} className="h-3.5 w-3.5" />
              Cyber operations hub
            </m.div>

            <m.h1
              className="text-fluid-hero mt-6 font-semibold tracking-tight text-text-primary"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="block text-text-muted">Hithaishi S P</span>
              <span className="mt-2 block bg-gradient-to-r from-text-primary via-accent to-cyan bg-clip-text text-transparent">
                <AnimatePresence mode="wait">
                  <m.span
                    key={ROLES[roleIdx]}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block"
                  >
                    {ROLES[roleIdx]}
                  </m.span>
                </AnimatePresence>
              </span>
            </m.h1>

            <m.p
              className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-text-muted sm:text-lg 2xl:max-w-2xl"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              MCA Cybersecurity student — ethical hacking, SIEM, threat detection — and
              full-stack curiosity for shipping real products with AI-assisted velocity.
            </m.p>
            <m.p
              className="mt-3 text-sm text-text-muted"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Dream startup · building apps under{" "}
              <Link
                href="#studio"
                className="font-medium text-accent underline-offset-4 hover:underline"
              >
                <NextinBrand size="sm" className="inline" />
              </Link>
              {" "}
              (not registered yet — my build brand)
            </m.p>

            <m.div
              className="mt-8 flex flex-wrap items-center gap-3"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <MagneticLink
                href="https://www.linkedin.com/in/hithaishi-s-p-192a0a244/"
                external
                cursorTone="ghost"
                className="items-center gap-2 rounded-full border border-border-subtle bg-surface-elevated px-5 py-2.5 text-sm font-medium text-text-primary shadow-[0_0_24px_rgba(8,247,163,0.08)] transition-colors hover:border-accent/40 hover:text-accent"
              >
                <IconWiggle icon={Linkedin} className="h-4 w-4" />
                LinkedIn
              </MagneticLink>
              <MagneticLink
                href="https://github.com/HithaishiSP2004"
                external
                cursorTone="ghost"
                className="items-center gap-2 rounded-full border border-border-subtle bg-surface-elevated px-5 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-accent/40 hover:text-accent"
              >
                <IconWiggle icon={Github} className="h-4 w-4" />
                GitHub
              </MagneticLink>
              <div className="relative inline-block" onClick={burst}>
                <MagneticLink
                  href="#projects"
                  cursorTone="primary"
                  className="items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-bg-base shadow-[0_0_32px_rgba(8,247,163,0.35)]"
                >
                  View projects
                </MagneticLink>
                <BurstLayer />
              </div>
            </m.div>

            <m.div
              className="mt-4 flex flex-wrap gap-2"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {RESUMES.map((r) => (
                <MagneticAnchor
                  key={r.id}
                  href={r.href}
                  download={r.downloadAs}
                  cursorTone="ghost"
                  strength={0.22}
                  className="items-center gap-2 rounded-full border border-border-subtle/90 bg-bg-overlay/70 px-4 py-2 text-xs font-medium text-text-muted backdrop-blur-md transition-colors hover:border-accent/35 hover:text-accent sm:text-sm"
                >
                  <IconWiggle icon={FileDown} className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                  {r.label}
                </MagneticAnchor>
              ))}
            </m.div>
          </div>

          <div className="flex justify-center lg:col-span-4 xl:col-span-4">
            <HeroProfile />
          </div>

          <div className="lg:col-span-12 xl:col-span-4">
            <HeroWidgets />
          </div>
        </div>
      </SectionContainer>

      <m.div
        className="pointer-events-none absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 md:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{
          opacity: { delay: 1, duration: 0.5 },
          y: { repeat: Infinity, duration: 2.2, ease: "easeInOut" },
        }}
        aria-hidden
      >
        <ChevronDown className="h-7 w-7 text-accent/70" />
      </m.div>
    </section>
  );
}
