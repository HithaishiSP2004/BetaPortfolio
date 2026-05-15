"use client";

import { useEffect } from "react";

import { registerGsap } from "@/lib/motion/gsap-register";

export function GsapBridge() {
  useEffect(() => {
    registerGsap();
  }, []);
  return null;
}
