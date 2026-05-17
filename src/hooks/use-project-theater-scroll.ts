"use client";

import { useEffect } from "react";
import gsap from "gsap";

import { registerGsap } from "@/lib/motion/gsap-register";

/**
 * Scroll-scrub depth entrance for desktop project theater cards.
 */
export function useProjectTheaterScroll(
  containerRef: React.RefObject<HTMLElement | null>,
  cardSelector: string,
  enabled: boolean,
  deps: unknown[] = []
) {
  useEffect(() => {
    if (!enabled || !containerRef.current) return;
    registerGsap();

    const cards = containerRef.current.querySelectorAll(cardSelector);
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      cards.forEach((el) => {
        gsap.fromTo(
          el,
          {
            opacity: 0,
            y: 72,
            rotateX: 14,
            transformPerspective: 1200,
            transformOrigin: "center top",
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              end: "top 52%",
              scrub: 0.65,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- card list identity
  }, [containerRef, cardSelector, enabled, ...deps]);
}
