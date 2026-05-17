"use client";

import Image from "next/image";
import { m, useReducedMotion } from "framer-motion";

import { useHeroPointerStore } from "@/store/hero-pointer";

export function HeroProfile() {
  const reduced = useReducedMotion();
  const nx = useHeroPointerStore((s) => s.nx);
  const ny = useHeroPointerStore((s) => s.ny);

  const tiltX = reduced ? 0 : ny * -6;
  const tiltY = reduced ? 0 : nx * 6;
  const shiftX = reduced ? 0 : nx * 10;
  const shiftY = reduced ? 0 : ny * 8;

  return (
    <m.div
      className="relative mx-auto w-full max-w-[280px] xl:max-w-none"
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      style={{
        transform: `perspective(900px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translate(${shiftX}px, ${shiftY}px)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -inset-8 rounded-full bg-gradient-to-tr from-accent/30 via-cyan/20 to-violet/25 blur-3xl transition-opacity duration-300 md:-inset-12"
        style={{
          opacity: 0.55 + Math.min(Math.abs(nx) + Math.abs(ny), 1) * 0.35,
          transform: `translate(${nx * 12}px, ${ny * 12}px)`,
        }}
      />
      <div className="relative aspect-square w-full max-w-[260px] overflow-hidden rounded-3xl border border-border-subtle bg-bg-raised shadow-[0_0_0_1px_rgba(8,247,163,0.15),0_24px_80px_rgba(0,0,0,0.45)] ring-1 ring-accent/10 md:max-w-[320px] xl:max-w-[360px] 2xl:max-w-[400px]">
        <Image
          src="/profile.jpg"
          alt="Hithaishi S P"
          fill
          priority
          sizes="(max-width: 768px) 260px, (max-width: 1280px) 320px, 400px"
          className="object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-base/55 via-transparent to-transparent" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-3xl border border-accent/20"
          style={{
            boxShadow: `inset 0 0 40px rgba(8,247,163,${0.08 + Math.abs(nx) * 0.12})`,
          }}
        />
      </div>
    </m.div>
  );
}
