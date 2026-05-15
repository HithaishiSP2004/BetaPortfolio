"use client";

import Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

import { AnchorSmooth } from "@/components/providers/anchor-smooth";
import { LenisProvider } from "@/context/lenis-context";
import { registerGsap } from "@/lib/motion/gsap-register";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { useUiStore } from "@/store/ui-store";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const motionPref = useUiStore((s) => s.motion);
  const systemReduced = usePrefersReducedMotion();
  const rafRef = useRef<number>(0);
  const [lenis, setLenis] = useState<Lenis | null>(null);

  const disableLenis =
    motionPref === "reduced" || (motionPref === "full" && systemReduced);

  useEffect(() => {
    registerGsap();

    if (disableLenis) {
      setLenis(null);
      const onScroll = () => ScrollTrigger.update();
      window.addEventListener("scroll", onScroll, { passive: true });
      ScrollTrigger.refresh();
      return () => {
        window.removeEventListener("scroll", onScroll);
      };
    }

    const lenisInstance = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.85,
    });

    setLenis(lenisInstance);
    lenisInstance.on("scroll", ScrollTrigger.update);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    const raf = (time: number) => {
      lenisInstance.raf(time);
      rafRef.current = requestAnimationFrame(raf);
    };
    rafRef.current = requestAnimationFrame(raf);

    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(rafRef.current);
      lenisInstance.off("scroll", ScrollTrigger.update);
      lenisInstance.destroy();
      setLenis(null);
      ScrollTrigger.refresh();
    };
  }, [disableLenis]);

  return (
    <LenisProvider value={lenis}>
      <AnchorSmooth />
      {children}
    </LenisProvider>
  );
}
