"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ChevronDown, FileDown, Github, Linkedin, Sparkles } from "lucide-react";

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
    useHeroPointerStore.getState().setFromRect(e.clientX, e.clientY, el.getBoundingClientRect());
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
      className="relative flex min-h-dvh flex-col justify-end overflow-hidden pb-20 pt-28 md:justify-center md:pb-24 md:pt-20"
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

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 md:flex-row md:items-center md:gap-14 lg:gap-20">
        <div className="max-w-xl flex-1">
          <m.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-overlay px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-accent backdrop-blur-md sm:text-xs"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            Open to Cybersecurity · SOC · Software roles
          </m.div>

          <m.h1
            className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-text-primary sm:text-5xl lg:text-6xl"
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
            className="mt-6 max-w-lg text-pretty text-base leading-relaxed text-text-muted sm:text-lg"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            MCA Cybersecurity student — ethical hacking, SIEM, threat detection — and
            full-stack curiosity for shipping real products with AI-assisted velocity.
          </m.p>

          <m.div
            className="mt-8 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <m.a
              href="https://www.linkedin.com/in/hithaishi-s-p-192a0a244/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface-elevated px-5 py-2.5 text-sm font-medium text-text-primary shadow-[0_0_24px_rgba(8,247,163,0.08)] transition-colors hover:border-accent/40 hover:text-accent"
            >
              <Linkedin className="h-4 w-4" aria-hidden />
              LinkedIn
            </m.a>
            <m.a
              href="https://github.com/HithaishiSP2004"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface-elevated px-5 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-accent/40 hover:text-accent"
            >
              <Github className="h-4 w-4" aria-hidden />
              GitHub
            </m.a>
            <Link
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-bg-base shadow-[0_0_32px_rgba(8,247,163,0.35)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              View projects
            </Link>
          </m.div>

          <m.div
            className="mt-4 flex flex-wrap gap-2"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {RESUMES.map((r) => (
              <m.a
                key={r.id}
                href={r.href}
                download={r.downloadAs}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-full border border-border-subtle/90 bg-bg-overlay/70 px-4 py-2 text-xs font-medium text-text-muted backdrop-blur-md transition-colors hover:border-accent/35 hover:text-accent sm:text-sm"
              >
                <FileDown className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden />
                {r.label}
              </m.a>
            ))}
          </m.div>
        </div>

        <m.div
          className="relative mx-auto flex w-full max-w-[280px] flex-1 justify-center md:mx-0 md:max-w-none"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            aria-hidden
            className="absolute -inset-6 rounded-full bg-gradient-to-tr from-accent/25 via-cyan/15 to-violet/20 blur-3xl md:-inset-10"
          />
          <div className="relative aspect-square w-full max-w-[260px] overflow-hidden rounded-3xl border border-border-subtle bg-bg-raised shadow-[0_0_0_1px_rgba(8,247,163,0.12),0_24px_80px_rgba(0,0,0,0.45)] md:max-w-[300px]">
            <Image
              src="/profile.jpg"
              alt="Hithaishi S P"
              fill
              priority
              sizes="(max-width: 768px) 260px, 300px"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-base/50 via-transparent to-transparent" />
          </div>
        </m.div>
      </div>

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
