"use client";

import { FirebaseAnalytics } from "@/components/providers/firebase-analytics";
import { GsapBridge } from "@/components/providers/gsap-bridge";
import { MotionRoot } from "@/components/providers/motion-root";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { ThemeSync } from "@/components/providers/theme-sync";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionRoot>
      <GsapBridge />
      <ThemeSync />
      <FirebaseAnalytics />
      <SmoothScroll>{children}</SmoothScroll>
    </MotionRoot>
  );
}
