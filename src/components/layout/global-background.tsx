"use client";

import { useEffect, useRef, type CSSProperties } from "react";

import { useBackgroundIntensity } from "@/hooks/use-background-intensity";
import { useMediaQuery } from "@/hooks/use-media-query";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  channel: 0 | 1 | 2;
};

const CHANNEL_RGBA: [string, string, string] = [
  "8, 247, 163",
  "34, 211, 238",
  "167, 139, 250",
];

function spawnParticle(w: number, h: number): Particle {
  return {
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    r: 0.6 + Math.random() * 1.8,
    channel: Math.floor(Math.random() * 3) as 0 | 1 | 2,
  };
}

function particleCount(intensity: number, coarse: boolean) {
  const base = coarse ? 28 : 52;
  return Math.round(base + intensity * (coarse ? 18 : 42));
}

export function GlobalBackground() {
  const reduced = usePrefersReducedMotion();
  const coarse = useMediaQuery("(pointer: coarse)", false);
  const intensity = useBackgroundIntensity();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const intensityRef = useRef(intensity);
  const mouseRef = useRef({ x: -9999, y: -9999, active: false });

  useEffect(() => {
    intensityRef.current = intensity;
  }, [intensity]);

  useEffect(() => {
    if (reduced) return;

    const onMove = (e: PointerEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY, active: true };
    };
    const onLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let raf = 0;
    let particles: Particle[] = [];
    let w = 0;
    let h = 0;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = particleCount(intensityRef.current, coarse);
      particles = Array.from({ length: n }, () => spawnParticle(w, h));
    };

    const onVisibility = () => {
      visible = document.visibilityState === "visible";
      if (visible && !raf) tick();
    };

    const tick = () => {
      raf = 0;
      if (!visible) return;

      const t = intensityRef.current;
      const { x: mx, y: my, active } = mouseRef.current;

      ctx.clearRect(0, 0, w, h);

      if (active) {
        const glow = ctx.createRadialGradient(mx, my, 0, mx, my, 140 + t * 80);
        glow.addColorStop(0, `rgba(8, 247, 163, ${0.07 * t})`);
        glow.addColorStop(0.45, `rgba(34, 211, 238, ${0.035 * t})`);
        glow.addColorStop(1, "rgba(2, 3, 8, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);
      }

      for (const p of particles) {
        if (active) {
          const dx = mx - p.x;
          const dy = my - p.y;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist < 260) {
            const pull = ((260 - dist) / 260) * 0.018 * t;
            p.vx += (dx / dist) * pull;
            p.vy += (dy / dist) * pull;
          }
        }

        p.x += p.vx * (0.85 + t * 0.35);
        p.y += p.vy * (0.85 + t * 0.35);
        p.vx *= 0.985;
        p.vy *= 0.985;

        if (p.x < -8) p.x = w + 8;
        if (p.x > w + 8) p.x = -8;
        if (p.y < -8) p.y = h + 8;
        if (p.y > h + 8) p.y = -8;

        const rgb = CHANNEL_RGBA[p.channel];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${(0.22 + t * 0.28) * (p.r / 2)})`;
        ctx.fill();
      }

      raf = window.requestAnimationFrame(tick);
    };

    resize();
    tick();

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [reduced, coarse]);

  const style = {
    "--bg-intensity": String(intensity),
  } as CSSProperties;

  if (reduced) {
    return (
      <div
        aria-hidden
        className="global-background global-background--static pointer-events-none fixed inset-0 z-0"
        style={style}
      >
        <div className="global-bg-nebula global-bg-nebula--a" />
        <div className="global-bg-nebula global-bg-nebula--b" />
      </div>
    );
  }

  return (
    <div
      aria-hidden
      className="global-background pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={style}
    >
      <div className="global-bg-nebula global-bg-nebula--a" />
      <div className="global-bg-nebula global-bg-nebula--b" />
      <div className="global-bg-nebula global-bg-nebula--c" />
      <div className="global-bg-fog" />
      <div className="global-bg-vignette" />
      <canvas ref={canvasRef} className="global-bg-canvas" />
    </div>
  );
}

